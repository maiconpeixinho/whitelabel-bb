import { type FormEvent, useEffect, useRef, useState } from "react";
import type { LegalDocument, SiteConfig } from "../../sites/schema.ts";
import { EquipmentIllustration } from "./EquipmentIllustration.tsx";

interface UtmAttribution {
	utm_source: string | null;
	utm_medium: string | null;
	utm_campaign: string | null;
	utm_term: string | null;
	utm_content: string | null;
	referrer: string | null;
}

const EMPTY_ATTRIBUTION: UtmAttribution = {
	utm_source: null,
	utm_medium: null,
	utm_campaign: null,
	utm_term: null,
	utm_content: null,
	referrer: null,
};

const UTM_STORAGE_KEY = "smoke_test_utm_v1";

function captureAttribution(): UtmAttribution {
	if (typeof window === "undefined") {
		return EMPTY_ATTRIBUTION;
	}
	const params = new URLSearchParams(window.location.search);
	const fromUrl: UtmAttribution = {
		utm_source: params.get("utm_source"),
		utm_medium: params.get("utm_medium"),
		utm_campaign: params.get("utm_campaign"),
		utm_term: params.get("utm_term"),
		utm_content: params.get("utm_content"),
		referrer: document.referrer || null,
	};

	const hasUrlUtms = Boolean(
		fromUrl.utm_source ||
		fromUrl.utm_medium ||
		fromUrl.utm_campaign ||
		fromUrl.utm_term ||
		fromUrl.utm_content,
	);

	try {
		if (hasUrlUtms) {
			sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(fromUrl));
			return fromUrl;
		}
		const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
		if (stored) {
			const parsed = JSON.parse(stored) as UtmAttribution;
			return {
				...parsed,
				referrer: parsed.referrer ?? fromUrl.referrer,
			};
		}
	} catch {
		// sessionStorage may be unavailable in strict privacy contexts
	}

	return fromUrl;
}

function trackFirstPartyEvent(
	eventType: "page_view" | "cta_click" | "signup_completed",
	attribution: UtmAttribution,
): void {
	if (typeof window === "undefined") {
		return;
	}
	const payload = JSON.stringify({
		event_type: eventType,
		utm_source: attribution.utm_source,
		utm_campaign: attribution.utm_campaign,
		referrer: attribution.referrer,
	});

	if (navigator.sendBeacon) {
		const blob = new Blob([payload], { type: "application/json" });
		if (navigator.sendBeacon("/api/event", blob)) {
			return;
		}
	}

	void fetch("/api/event", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: payload,
		keepalive: true,
	}).catch(() => undefined);
}

function loadOptionalThirdPartyAnalytics(site: SiteConfig): void {
	if (typeof window === "undefined") {
		return;
	}
	const clarityId = site.analytics?.clarityId ?? "";
	const posthogKey = site.analytics?.posthogKey ?? "";
	const posthogHost = site.analytics?.posthogHost || "https://us.i.posthog.com";

	if (clarityId) {
		const script = document.createElement("script");
		script.async = true;
		script.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`;
		document.head.appendChild(script);
	}

	if (posthogKey) {
		const script = document.createElement("script");
		script.async = true;
		script.src = `${posthogHost.replace(/\/$/, "")}/static/array.js`;
		script.addEventListener("load", () => {
			const posthog = (
				window as unknown as {
					posthog?: { init: (key: string, opts: Record<string, string>) => void };
				}
			).posthog;
			posthog?.init(posthogKey, { api_host: posthogHost });
		});
		document.head.appendChild(script);
	}
}

interface SignupWidgetProps {
	site: SiteConfig;
	instanceId: "hero" | "footer";
	ctaLabel: string;
	attributionRef: { current: UtmAttribution };
}

function SignupWidget({ site, instanceId, ctaLabel, attributionRef }: SignupWidgetProps) {
	const [email, setEmail] = useState("");
	const [website, setWebsite] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [leadId, setLeadId] = useState<string | null>(null);
	const [confirmed, setConfirmed] = useState(false);
	const [selectedChips, setSelectedChips] = useState<Array<string>>([]);
	const [intentNote, setIntentNote] = useState("");
	const [savingFollowUp, setSavingFollowUp] = useState(false);
	const [followUpStatus, setFollowUpStatus] = useState<string | null>(null);

	const emailInputRef = useRef<HTMLInputElement>(null);

	async function persistFollowUp(chips: Array<string>, note: string): Promise<void> {
		if (!leadId || leadId === "ignored") {
			return;
		}
		const trimmedNote = note.trim();
		if (chips.length === 0 && !trimmedNote) {
			return;
		}

		setSavingFollowUp(true);
		try {
			const response = await fetch(`/api/signup/${encodeURIComponent(leadId)}`, {
				method: "PATCH",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					equipment_interest: chips,
					intent_note: trimmedNote || undefined,
				}),
			});
			if (response.ok) {
				setFollowUpStatus(site.signupFollowUp.savedMessage);
			}
		} catch {
			setFollowUpStatus("Could not save optional note right now—your email is already saved.");
		} finally {
			setSavingFollowUp(false);
		}
	}

	async function handleSignupSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError(null);

		const trimmed = email.trim();
		if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
			setError("Please enter a valid work or personal email address.");
			emailInputRef.current?.focus();
			return;
		}

		setSubmitting(true);
		try {
			const response = await fetch("/api/signup", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					email: trimmed,
					website,
					...attributionRef.current,
				}),
			});

			const data = (await response.json()) as {
				ok?: boolean;
				leadId?: string;
				error?: string;
			};

			if (!response.ok || !data.ok) {
				setError(data.error ?? "Unable to save your email. Please try again.");
				return;
			}

			setLeadId(data.leadId ?? null);
			setConfirmed(true);
			trackFirstPartyEvent("signup_completed", attributionRef.current);
		} catch {
			setError("Network error while saving. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}

	function handleChipToggle(chip: string) {
		const next = selectedChips.includes(chip)
			? selectedChips.filter((item) => item !== chip)
			: [...selectedChips, chip];
		setSelectedChips(next);
		void persistFollowUp(next, intentNote);
	}

	async function handleFollowUpSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		await persistFollowUp(selectedChips, intentNote);
	}

	return (
		<div className="signup-widget" data-signup-widget={instanceId}>
			{!confirmed ? (
				<form
					className="signup-form"
					data-signup-form
					noValidate
					onSubmit={(event) => {
						void handleSignupSubmit(event);
					}}
				>
					<div className="hp-field" aria-hidden="true">
						<label htmlFor={`website-${instanceId}`}>Company website</label>
						<input
							id={`website-${instanceId}`}
							name="website"
							type="text"
							tabIndex={-1}
							autoComplete="off"
							value={website}
							onChange={(event) => setWebsite(event.target.value)}
						/>
					</div>
					<div className="signup-row">
						<label className="sr-only" htmlFor={`email-${instanceId}`}>
							Work email address
						</label>
						<input
							ref={emailInputRef}
							id={`email-${instanceId}`}
							name="email"
							type="email"
							required
							autoComplete="email"
							inputMode="email"
							placeholder={site.hero.emailPlaceholder}
							className="signup-input"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
						/>
						<button
							type="submit"
							className="btn-primary signup-submit"
							data-submit-btn
							disabled={submitting}
						>
							{submitting ? "Saving…" : ctaLabel}
						</button>
					</div>
					{error ? (
						<p className="signup-error" data-signup-error role="alert">
							{error}
						</p>
					) : null}
					<p className="signup-microcopy">{site.hero.microcopy}</p>
				</form>
			) : (
				<div className="signup-confirmed" data-signup-confirmed>
					<div className="confirmed-header">
						<span className="confirmed-badge" aria-hidden="true">
							✓
						</span>
						<div>
							<p className="confirmed-title">{site.signupFollowUp.confirmedTitle}</p>
							<p className="confirmed-subtitle">{site.signupFollowUp.confirmedSubtitle}</p>
						</div>
					</div>

					<form
						className="followup-form"
						data-followup-form
						onSubmit={(event) => {
							void handleFollowUpSubmit(event);
						}}
					>
						<p className="followup-label">{site.signupFollowUp.chipsPrompt}</p>
						<div className="chip-group" role="group" aria-label="Equipment interest">
							{site.signupFollowUp.chips.map((chip) => {
								const pressed = selectedChips.includes(chip);
								return (
									<button
										key={chip}
										type="button"
										className="chip-btn"
										data-chip={chip}
										aria-pressed={pressed}
										onClick={() => handleChipToggle(chip)}
									>
										{chip}
									</button>
								);
							})}
						</div>
						<div className="followup-note-row">
							<label className="sr-only" htmlFor={`note-${instanceId}`}>
								Optional city or project note
							</label>
							<input
								id={`note-${instanceId}`}
								name="intent_note"
								type="text"
								maxLength={400}
								placeholder={site.signupFollowUp.notePlaceholder}
								className="followup-input"
								value={intentNote}
								onChange={(event) => setIntentNote(event.target.value)}
							/>
							<button
								type="submit"
								className="btn-secondary followup-submit"
								data-followup-btn
								disabled={savingFollowUp}
							>
								{site.signupFollowUp.saveLabel}
							</button>
						</div>
						{followUpStatus ? (
							<p className="followup-status" data-followup-status role="status">
								{followUpStatus}
							</p>
						) : null}
					</form>
				</div>
			)}
		</div>
	);
}

interface LegalModalProps {
	id: string;
	doc: LegalDocument;
	isOpen: boolean;
	onClose: () => void;
}

function LegalModal({ id, doc, isOpen, onClose }: LegalModalProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) {
			return;
		}
		if (isOpen && !dialog.open) {
			dialog.showModal();
		} else if (!isOpen && dialog.open) {
			dialog.close();
		}
	}, [isOpen]);

	return (
		<dialog
			ref={dialogRef}
			id={`modal-${id}`}
			className="legal-modal"
			aria-labelledby={`modal-${id}-title`}
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			onClick={(event) => {
				if (event.target === dialogRef.current) {
					onClose();
				}
			}}
		>
			<div className="modal-card">
				<div className="modal-header">
					<div>
						<h2 id={`modal-${id}-title`}>{doc.title}</h2>
						<p className="modal-date">Effective {doc.effectiveDate}</p>
					</div>
					<button
						type="button"
						className="modal-close"
						data-close-modal
						aria-label={`Close ${doc.title}`}
						onClick={onClose}
					>
						✕
					</button>
				</div>
				<div className="modal-body">
					{doc.sections.map((section) => (
						<div key={section.heading} className="modal-section">
							<h3>{section.heading}</h3>
							<p>{section.body}</p>
						</div>
					))}
				</div>
			</div>
		</dialog>
	);
}

export interface LandingPageProps {
	site: SiteConfig;
}

export function LandingPage({ site }: LandingPageProps) {
	const attributionRef = useRef<UtmAttribution>(EMPTY_ATTRIBUTION);
	const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(null);

	useEffect(() => {
		const attribution = captureAttribution();
		attributionRef.current = attribution;
		trackFirstPartyEvent("page_view", attribution);
		loadOptionalThirdPartyAnalytics(site);
	}, [site]);

	function handleCtaClick() {
		trackFirstPartyEvent("cta_click", attributionRef.current);
		const heroEmail = document.getElementById("email-hero");
		if (heroEmail instanceof HTMLInputElement) {
			window.setTimeout(() => heroEmail.focus({ preventScroll: true }), 250);
		}
	}

	return (
		<>
			<a className="skip-link" href="#main-content">
				Skip to content
			</a>

			<header className="site-header">
				<div className="container header-inner">
					<a href="#" className="brand-link" aria-label={`${site.brand.name} — Home`}>
						{site.brand.logo ? (
							<picture className="brand-logo-picture">
								{site.brand.logo.webpSrc ? (
									<source srcSet={site.brand.logo.webpSrc} type="image/webp" />
								) : null}
								<img
									src={site.brand.logo.src}
									alt={site.brand.logo.alt}
									width={site.brand.logo.width}
									height={site.brand.logo.height}
									className="brand-logo-img"
									decoding="async"
									fetchPriority="high"
								/>
							</picture>
						) : (
							<>
								<span className="brand-mark" aria-hidden="true">
									{site.brand.shortMark}
								</span>
								<span className="brand-text">
									<span className="brand-name">{site.brand.name}</span>
									<span className="brand-sub">{site.brand.regionLabel}</span>
								</span>
							</>
						)}
					</a>

					<nav className="site-nav" aria-label="Primary navigation">
						<a href="#equipment">Equipment</a>
						<a href="#how-it-works">How It Works</a>
						<a href="#industries">Industries</a>
						<a href="#faq">FAQ</a>
					</nav>

					<a
						href="#top-signup"
						className="btn-header"
						data-track-cta="header-cta"
						onClick={handleCtaClick}
					>
						Get Rates
					</a>
				</div>
			</header>

			<main id="main-content">
				<section className="hero" id="top-signup">
					<div className="hero-grid-bg" aria-hidden="true" />
					<div className="container hero-layout">
						<div className="hero-copy">
							<p className="eyebrow">{site.hero.eyebrow}</p>
							<h1>{site.hero.headline}</h1>
							<p className="hero-sub">{site.hero.subheadline}</p>

							<SignupWidget
								site={site}
								instanceId="hero"
								ctaLabel={site.hero.ctaLabel}
								attributionRef={attributionRef}
							/>

							<div className="hero-metrics" aria-label="Service highlights">
								{site.hero.metrics.map((metric) => (
									<div key={metric.label} className="metric-item">
										<div className="metric-value">{metric.value}</div>
										<div className="metric-label">{metric.label}</div>
									</div>
								))}
							</div>
						</div>

						<aside className="readiness-card" aria-label="Fleet dispatch readiness">
							<div className="readiness-head">
								<span className="live-dot" aria-hidden="true" />
								<div>
									<h2>{site.hero.readinessCard.title}</h2>
									<p>{site.hero.readinessCard.subtitle}</p>
								</div>
							</div>
							<div className="readiness-rows">
								{site.hero.readinessCard.rows.map((row) => (
									<div key={row.label} className="spec-row">
										<div>
											<div className="spec-row-label">{row.label}</div>
											<div className="spec-row-value">{row.value}</div>
										</div>
										{row.status ? <span className="status-pill">{row.status}</span> : null}
									</div>
								))}
							</div>
							<div className="readiness-foot">
								<span className="sla-chip">{site.brand.responseSla}</span>
								<p>{site.hero.readinessCard.footerNote}</p>
							</div>
						</aside>
					</div>
				</section>

				<section className="section" id="equipment">
					<div className="container">
						<div className="section-header">
							<p className="section-eyebrow">{site.equipmentSection.eyebrow}</p>
							<h2>{site.equipmentSection.heading}</h2>
							<p className="section-sub">{site.equipmentSection.subheading}</p>
						</div>
						<div className="equipment-grid">
							{site.equipmentSection.items.map((item) => (
								<article key={item.id} className="equip-card" id={`equip-${item.id}`}>
									<div className="equip-card-media">
										<EquipmentIllustration icon={item.icon} />
										<span className="equip-category">{item.category}</span>
									</div>
									<div className="equip-card-body">
										<h3>{item.name}</h3>
										<p className="equip-summary">{item.summary}</p>
										<dl className="equip-specs">
											{item.specs.map((spec) => (
												<div key={spec.label} className="equip-spec">
													<dt>{spec.label}</dt>
													<dd>{spec.value}</dd>
												</div>
											))}
										</dl>
										<div className="equip-ideal">
											<span className="equip-ideal-label">Common deployments</span>
											<div className="use-tags">
												{item.idealFor.map((tag) => (
													<span key={tag} className="use-tag">
														{tag}
													</span>
												))}
											</div>
										</div>
										<div className="equip-card-footer">
											<span className="equip-scale">{item.availabilityTag}</span>
											<a
												href="#top-signup"
												className="equip-cta"
												data-track-cta={`equipment-${item.id}`}
												onClick={handleCtaClick}
											>
												Check availability →
											</a>
										</div>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className="section section-alt" id="how-it-works">
					<div className="container">
						<div className="section-header">
							<p className="section-eyebrow">{site.workflowSection.eyebrow}</p>
							<h2>{site.workflowSection.heading}</h2>
							<p className="section-sub">{site.workflowSection.subheading}</p>
						</div>
						<div className="steps-grid">
							{site.workflowSection.steps.map((step) => (
								<div key={step.number} className="step-card">
									<div className="step-number">{step.number}</div>
									<h3>{step.title}</h3>
									<p className="step-desc">{step.description}</p>
									<p className="step-detail">{step.detail}</p>
								</div>
							))}
						</div>
					</div>
				</section>

				<section className="section" id="industries">
					<div className="container">
						<div className="section-header">
							<p className="section-eyebrow">{site.industriesSection.eyebrow}</p>
							<h2>{site.industriesSection.heading}</h2>
							<p className="section-sub">{site.industriesSection.subheading}</p>
						</div>
						<div className="industries-grid">
							{site.industriesSection.items.map((industry) => (
								<div key={industry.title} className="industry-card">
									<h3>{industry.title}</h3>
									<p>{industry.description}</p>
									<div className="industry-pkg">
										<span>Typical drop:</span> {industry.typicalPackage}
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				<section className="section section-alt" id="faq">
					<div className="container faq-container">
						<div className="section-header">
							<p className="section-eyebrow">{site.faqSection.eyebrow}</p>
							<h2>{site.faqSection.heading}</h2>
						</div>
						<div className="faq-list">
							{site.faqSection.items.map((faq, index) => (
								<details key={faq.question} className="faq-item" open={index === 0}>
									<summary>{faq.question}</summary>
									<p>{faq.answer}</p>
								</details>
							))}
						</div>
					</div>
				</section>

				<section className="footer-cta-section" id="bottom-signup">
					<div className="container footer-cta-inner">
						<p className="eyebrow">{site.footerCta.eyebrow}</p>
						<h2>{site.footerCta.heading}</h2>
						<p className="footer-cta-sub">{site.footerCta.subheading}</p>
						<div className="footer-signup-wrap">
							<SignupWidget
								site={site}
								instanceId="footer"
								ctaLabel={site.footerCta.ctaLabel}
								attributionRef={attributionRef}
							/>
						</div>
					</div>
				</section>
			</main>

			<footer className="site-footer">
				<div className="container footer-inner">
					<div className="footer-brand">
						{site.brand.logo?.lightSrc ? (
							<>
								<img
									src={site.brand.logo.lightSrc}
									alt={site.brand.logo.alt}
									width={site.brand.logo.width}
									height={site.brand.logo.height}
									className="footer-logo-img"
									loading="lazy"
									decoding="async"
								/>
								<p className="footer-tagline">{site.brand.tagline}</p>
							</>
						) : (
							<>
								<span className="brand-mark brand-mark-sm" aria-hidden="true">
									{site.brand.shortMark}
								</span>
								<div>
									<strong>{site.brand.name}</strong>
									<p>{site.brand.tagline}</p>
								</div>
							</>
						)}
					</div>
					<div className="footer-links">
						<a href={`mailto:${site.brand.contactEmail}`}>{site.brand.contactEmail}</a>
						<button
							type="button"
							className="link-btn"
							data-open-modal="modal-privacy"
							onClick={() => setActiveModal("privacy")}
						>
							Privacy Policy
						</button>
						<button
							type="button"
							className="link-btn"
							data-open-modal="modal-terms"
							onClick={() => setActiveModal("terms")}
						>
							Terms of Service
						</button>
					</div>
				</div>
			</footer>

			<LegalModal
				id="privacy"
				doc={site.legal.privacy}
				isOpen={activeModal === "privacy"}
				onClose={() => setActiveModal(null)}
			/>
			<LegalModal
				id="terms"
				doc={site.legal.terms}
				isOpen={activeModal === "terms"}
				onClose={() => setActiveModal(null)}
			/>
		</>
	);
}
