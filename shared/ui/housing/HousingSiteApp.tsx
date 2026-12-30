import { type FormEvent, useState } from "react";
import type { HousingSiteConfig, HousingTownPage } from "../../../sites/housing-schema.ts";
import { trackFirstPartyEvent, useSiteAttribution, type UtmAttribution } from "../SiteChrome.tsx";

function currentPagePath(): string {
	if (typeof window === "undefined") {
		return "/";
	}
	return window.location.pathname || "/";
}

function HousingHeader({ site, currentSlug }: { site: HousingSiteConfig; currentSlug?: string }) {
	return (
		<header className="site-header">
			<div className="container header-inner">
				<a href="/" className="brand-link" aria-label={`${site.brand.name} — Home`}>
					<span className="brand-mark" aria-hidden="true">
						{site.brand.shortMark}
					</span>
					<span className="brand-text">
						<span className="brand-name">{site.brand.name}</span>
						<span className="brand-sub">{site.brand.regionLabel}</span>
					</span>
				</a>
				<nav className="site-nav" aria-label="Primary navigation">
					<a
						href="/cedar-rapids"
						aria-current={currentSlug === "cedar-rapids" ? "page" : undefined}
					>
						Cedar Rapids
					</a>
					<a
						href="/data-center-crew-housing-guide"
						aria-current={currentSlug === "data-center-crew-housing-guide" ? "page" : undefined}
					>
						Housing Guide
					</a>
					<a
						href="/for-housing-providers"
						aria-current={currentSlug === "for-housing-providers" ? "page" : undefined}
					>
						For Providers
					</a>
					<a href="/privacy" aria-current={currentSlug === "privacy" ? "page" : undefined}>
						Privacy
					</a>
				</nav>
				<a href="/#top-signup" className="btn-header">
					Request Follow-Up
				</a>
			</div>
		</header>
	);
}

function HousingFooter({ site }: { site: HousingSiteConfig }) {
	return (
		<footer className="site-footer">
			<div className="container footer-inner">
				<div className="footer-brand">
					<span className="brand-mark brand-mark-sm" aria-hidden="true">
						{site.brand.shortMark}
					</span>
					<div>
						<strong>{site.brand.name}</strong>
						<p>{site.brand.tagline}</p>
					</div>
				</div>
				<nav className="footer-pages-nav" aria-label="Town and guide pages">
					<a href="/">Home</a>
					{site.towns.map((town) => (
						<a key={town.slug} href={`/${town.slug}`}>
							{town.navLabel}
						</a>
					))}
					<a href={`/${site.guidePage.slug}`}>{site.guidePage.navLabel}</a>
					<a href={`/${site.providerPage.slug}`}>{site.providerPage.navLabel}</a>
					<a href="/privacy">Privacy</a>
				</nav>
				<p className="footer-disclaimer">{site.disclaimer}</p>
				<div className="footer-links">
					<a href={`mailto:${site.brand.contactEmail}`}>{site.brand.contactEmail}</a>
					<a href="/privacy">Privacy Policy</a>
					{(site.crossLinks ?? []).map((link) => (
						<a key={link.href} href={link.href}>
							{link.label}
						</a>
					))}
				</div>
			</div>
		</footer>
	);
}

function HousingLeadForm({
	site,
	instanceId,
	ctaLabel,
	attributionRef,
	defaultArea,
}: {
	site: HousingSiteConfig;
	instanceId: string;
	ctaLabel: string;
	attributionRef: { current: UtmAttribution };
	defaultArea?: string;
}) {
	const [name, setName] = useState("");
	const [phone, setPhone] = useState("");
	const [email, setEmail] = useState("");
	const [moveInDate, setMoveInDate] = useState("");
	const [lengthOfStay, setLengthOfStay] = useState("");
	const [partySize, setPartySize] = useState("");
	const [budgetRange, setBudgetRange] = useState("");
	const [preferredArea, setPreferredArea] = useState(defaultArea ?? "");
	const [jobSite, setJobSite] = useState("");
	const [employer, setEmployer] = useState("");
	const [needs, setNeeds] = useState<Array<string>>([]);
	const [note, setNote] = useState("");
	const [consent, setConsent] = useState(false);
	const [website, setWebsite] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [confirmed, setConfirmed] = useState(false);

	function toggleNeed(need: string) {
		setNeeds((current) =>
			current.includes(need) ? current.filter((item) => item !== need) : [...current, need],
		);
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError(null);
		if (!name.trim() || name.trim().length < 2) {
			setError("Please enter your name.");
			return;
		}
		if (!phone.trim() && !email.trim()) {
			setError("Please enter a phone number or email address.");
			return;
		}
		if (!consent) {
			setError("Please confirm consent to be contacted.");
			return;
		}
		setSubmitting(true);
		try {
			const response = await fetch("/api/signup", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					name: name.trim(),
					phone: phone.trim() || undefined,
					email: email.trim() || undefined,
					move_in_date: moveInDate || undefined,
					length_of_stay: lengthOfStay || undefined,
					party_size: partySize || undefined,
					budget_range: budgetRange || undefined,
					preferred_area: preferredArea || undefined,
					job_site: jobSite || undefined,
					employer: employer.trim() || undefined,
					needs,
					note: note.trim() || undefined,
					page: currentPagePath(),
					consent: true,
					website,
					...attributionRef.current,
				}),
			});
			const data = (await response.json()) as { ok?: boolean; error?: string };
			if (!response.ok || !data.ok) {
				setError(data.error ?? "Unable to save your request. Please try again.");
				return;
			}
			setConfirmed(true);
			trackFirstPartyEvent("signup_completed", attributionRef.current);
		} catch {
			setError("Network error while saving. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}

	if (confirmed) {
		return (
			<div className="signup-confirmed" data-signup-confirmed>
				<p className="confirmed-title">Request received.</p>
				<p className="confirmed-subtitle">
					Local housing providers with availability may contact you. We do not operate housing.
				</p>
			</div>
		);
	}

	return (
		<form
			className="signup-form"
			data-signup-form
			noValidate
			onSubmit={(event) => void handleSubmit(event)}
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
			<div className="signup-grid">
				<div className="signup-field signup-field-span">
					<label htmlFor={`name-${instanceId}`}>Name</label>
					<input
						id={`name-${instanceId}`}
						className="signup-input"
						value={name}
						placeholder={site.leadForm.namePlaceholder}
						onChange={(event) => setName(event.target.value)}
					/>
				</div>
				<div className="signup-field">
					<label htmlFor={`phone-${instanceId}`}>Phone</label>
					<input
						id={`phone-${instanceId}`}
						className="signup-input"
						type="tel"
						value={phone}
						placeholder={site.leadForm.phonePlaceholder}
						onChange={(event) => setPhone(event.target.value)}
					/>
				</div>
				<div className="signup-field">
					<label htmlFor={`email-${instanceId}`}>Email</label>
					<input
						id={`email-${instanceId}`}
						className="signup-input"
						type="email"
						value={email}
						placeholder={site.leadForm.emailPlaceholder}
						onChange={(event) => setEmail(event.target.value)}
					/>
				</div>
				<div className="signup-field">
					<label htmlFor={`movein-${instanceId}`}>Move-in date</label>
					<input
						id={`movein-${instanceId}`}
						className="signup-input"
						type="date"
						value={moveInDate}
						onChange={(event) => setMoveInDate(event.target.value)}
					/>
				</div>
				<div className="signup-field">
					<label htmlFor={`stay-${instanceId}`}>Length of stay</label>
					<select
						id={`stay-${instanceId}`}
						className="signup-input signup-select"
						value={lengthOfStay}
						onChange={(event) => setLengthOfStay(event.target.value)}
					>
						<option value="">Weeks or months</option>
						{site.leadForm.stayLengthOptions.map((option) => (
							<option key={option} value={option}>
								{option}
							</option>
						))}
					</select>
				</div>
				<div className="signup-field">
					<label htmlFor={`people-${instanceId}`}>Number of people</label>
					<select
						id={`people-${instanceId}`}
						className="signup-input signup-select"
						value={partySize}
						onChange={(event) => setPartySize(event.target.value)}
					>
						<option value="">Crew size</option>
						{site.leadForm.partySizeOptions.map((option) => (
							<option key={option} value={option}>
								{option}
							</option>
						))}
					</select>
				</div>
				<div className="signup-field">
					<label htmlFor={`budget-${instanceId}`}>Budget per month</label>
					<select
						id={`budget-${instanceId}`}
						className="signup-input signup-select"
						value={budgetRange}
						onChange={(event) => setBudgetRange(event.target.value)}
					>
						<option value="">Select a range</option>
						{site.leadForm.budgetOptions.map((option) => (
							<option key={option} value={option}>
								{option}
							</option>
						))}
					</select>
				</div>
				<div className="signup-field">
					<label htmlFor={`area-${instanceId}`}>Preferred area / town</label>
					<select
						id={`area-${instanceId}`}
						className="signup-input signup-select"
						value={preferredArea}
						onChange={(event) => setPreferredArea(event.target.value)}
					>
						<option value="">Select a town</option>
						{site.leadForm.areaOptions.map((option) => (
							<option key={option} value={option}>
								{option}
							</option>
						))}
					</select>
				</div>
				<div className="signup-field">
					<label htmlFor={`jobsite-${instanceId}`}>Job site</label>
					<select
						id={`jobsite-${instanceId}`}
						className="signup-input signup-select"
						value={jobSite}
						onChange={(event) => setJobSite(event.target.value)}
					>
						<option value="">Select a job site</option>
						{site.leadForm.jobSiteOptions.map((option) => (
							<option key={option} value={option}>
								{option}
							</option>
						))}
					</select>
				</div>
				<div className="signup-field signup-field-span">
					<label htmlFor={`employer-${instanceId}`}>Employer or contractor (optional)</label>
					<input
						id={`employer-${instanceId}`}
						className="signup-input"
						value={employer}
						placeholder={site.leadForm.employerPlaceholder}
						onChange={(event) => setEmployer(event.target.value)}
					/>
				</div>
				<div className="signup-field signup-field-span">
					<span className="signup-need-label">Needs</span>
					<div className="chip-group">
						{site.leadForm.needOptions.map((need) => (
							<button
								key={need}
								type="button"
								className="chip-btn"
								aria-pressed={needs.includes(need)}
								onClick={() => toggleNeed(need)}
							>
								{need}
							</button>
						))}
					</div>
				</div>
				<div className="signup-field signup-field-span">
					<label htmlFor={`note-${instanceId}`}>Note</label>
					<textarea
						id={`note-${instanceId}`}
						className="signup-input signup-textarea"
						rows={2}
						value={note}
						placeholder={site.leadForm.notePlaceholder}
						onChange={(event) => setNote(event.target.value)}
					/>
				</div>
			</div>
			<label className="signup-consent housing-consent">
				<input
					type="checkbox"
					checked={consent}
					onChange={(event) => setConsent(event.target.checked)}
				/>{" "}
				{site.leadForm.consentText}
			</label>
			<button type="submit" className="btn-primary signup-submit" disabled={submitting}>
				{submitting ? "Saving…" : ctaLabel}
			</button>
			{error ? (
				<p className="signup-error" role="alert">
					{error}
				</p>
			) : null}
			<p className="signup-microcopy">{site.hero.microcopy}</p>
		</form>
	);
}

function ProviderForm({
	site,
	attributionRef,
}: {
	site: HousingSiteConfig;
	attributionRef: { current: UtmAttribution };
}) {
	const [name, setName] = useState("");
	const [company, setCompany] = useState("");
	const [phone, setPhone] = useState("");
	const [email, setEmail] = useState("");
	const [propertyType, setPropertyType] = useState("");
	const [townsServed, setTownsServed] = useState("");
	const [note, setNote] = useState("");
	const [consent, setConsent] = useState(false);
	const [website, setWebsite] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [confirmed, setConfirmed] = useState(false);
	const [submitting, setSubmitting] = useState(false);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError(null);
		if (!consent) {
			setError("Please confirm consent to be contacted.");
			return;
		}
		setSubmitting(true);
		try {
			const response = await fetch("/api/provider", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					name: name.trim(),
					company: company.trim() || undefined,
					phone: phone.trim() || undefined,
					email: email.trim() || undefined,
					property_type: propertyType || undefined,
					towns_served: townsServed.trim() || undefined,
					note: note.trim() || undefined,
					page: currentPagePath(),
					consent: true,
					website,
					...attributionRef.current,
				}),
			});
			const data = (await response.json()) as { ok?: boolean; error?: string };
			if (!response.ok || !data.ok) {
				setError(data.error ?? "Unable to save your request. Please try again.");
				return;
			}
			setConfirmed(true);
		} catch {
			setError("Network error while saving. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}

	if (confirmed) {
		return (
			<div className="signup-confirmed">
				<p className="confirmed-title">Interest received.</p>
				<p className="confirmed-subtitle">We may contact you about crew housing leads.</p>
			</div>
		);
	}

	return (
		<form className="signup-form" noValidate onSubmit={(event) => void handleSubmit(event)}>
			<div className="hp-field" aria-hidden="true">
				<label htmlFor="provider-website">Company website</label>
				<input
					id="provider-website"
					tabIndex={-1}
					autoComplete="off"
					value={website}
					onChange={(event) => setWebsite(event.target.value)}
				/>
			</div>
			<div className="signup-grid">
				<div className="signup-field">
					<label htmlFor="provider-name">Name</label>
					<input
						id="provider-name"
						className="signup-input"
						value={name}
						placeholder={site.providerForm.namePlaceholder}
						onChange={(event) => setName(event.target.value)}
					/>
				</div>
				<div className="signup-field">
					<label htmlFor="provider-company">Company</label>
					<input
						id="provider-company"
						className="signup-input"
						value={company}
						placeholder={site.providerForm.companyPlaceholder}
						onChange={(event) => setCompany(event.target.value)}
					/>
				</div>
				<div className="signup-field">
					<label htmlFor="provider-phone">Phone</label>
					<input
						id="provider-phone"
						className="signup-input"
						value={phone}
						placeholder={site.providerForm.phonePlaceholder}
						onChange={(event) => setPhone(event.target.value)}
					/>
				</div>
				<div className="signup-field">
					<label htmlFor="provider-email">Email</label>
					<input
						id="provider-email"
						className="signup-input"
						value={email}
						placeholder={site.providerForm.emailPlaceholder}
						onChange={(event) => setEmail(event.target.value)}
					/>
				</div>
				<div className="signup-field">
					<label htmlFor="provider-type">Property type</label>
					<select
						id="provider-type"
						className="signup-input signup-select"
						value={propertyType}
						onChange={(event) => setPropertyType(event.target.value)}
					>
						<option value="">Select a type</option>
						{site.providerForm.propertyTypeOptions.map((option) => (
							<option key={option} value={option}>
								{option}
							</option>
						))}
					</select>
				</div>
				<div className="signup-field">
					<label htmlFor="provider-towns">Towns served</label>
					<input
						id="provider-towns"
						className="signup-input"
						value={townsServed}
						placeholder={site.providerForm.townsPlaceholder}
						onChange={(event) => setTownsServed(event.target.value)}
					/>
				</div>
				<div className="signup-field signup-field-span">
					<label htmlFor="provider-note">Note</label>
					<textarea
						id="provider-note"
						className="signup-input signup-textarea"
						rows={2}
						value={note}
						placeholder={site.providerForm.notePlaceholder}
						onChange={(event) => setNote(event.target.value)}
					/>
				</div>
			</div>
			<label className="signup-consent housing-consent">
				<input
					type="checkbox"
					checked={consent}
					onChange={(event) => setConsent(event.target.checked)}
				/>{" "}
				{site.providerForm.consentText}
			</label>
			<button type="submit" className="btn-primary signup-submit" disabled={submitting}>
				{submitting ? "Saving…" : site.providerForm.ctaLabel}
			</button>
			{error ? (
				<p className="signup-error" role="alert">
					{error}
				</p>
			) : null}
		</form>
	);
}

function FaqList({ items }: { items: Array<{ question: string; answer: string }> }) {
	return (
		<div className="faq-list">
			{items.map((faq, index) => (
				<details key={faq.question} className="faq-item" open={index === 0}>
					<summary>{faq.question}</summary>
					<p>{faq.answer}</p>
				</details>
			))}
		</div>
	);
}

function TownPage({
	site,
	town,
	attributionRef,
}: {
	site: HousingSiteConfig;
	town: HousingTownPage;
	attributionRef: { current: UtmAttribution };
}) {
	return (
		<>
			<section className="hero service-hero" id="top-signup">
				<div className="hero-grid-bg" aria-hidden="true" />
				<div className="container">
					<nav className="breadcrumbs" aria-label="Breadcrumb">
						<a href="/">Home</a>
						<span aria-hidden="true">/</span>
						<span aria-current="page">{town.navLabel}</span>
					</nav>
					<div className="hero-layout">
						<div className="hero-copy">
							<p className="eyebrow">{town.eyebrow}</p>
							<h1>{town.headline}</h1>
							<p className="hero-sub">{town.intro}</p>
							<HousingLeadForm
								site={site}
								instanceId="hero"
								ctaLabel={site.hero.ctaLabel}
								attributionRef={attributionRef}
								defaultArea={town.name}
							/>
						</div>
						<aside className="readiness-card">
							<div className="readiness-head">
								<div>
									<h2>{town.name} stay notes</h2>
									<p>General direction only — not a guaranteed drive time</p>
								</div>
							</div>
							<div className="readiness-rows">
								<div className="spec-row">
									<div>
										<div className="spec-row-label">From Big Cedar job sites</div>
										<div className="spec-row-value">{town.directionFromBigCedar}</div>
									</div>
								</div>
								<div className="spec-row">
									<div>
										<div className="spec-row-label">From planned Palo campus</div>
										<div className="spec-row-value">{town.directionFromPalo}</div>
									</div>
								</div>
							</div>
						</aside>
					</div>
				</div>
			</section>
			<section className="section">
				<div className="container">
					<div className="section-header">
						<p className="section-eyebrow">WHAT TO EXPECT</p>
						<h2>Housing around {town.name}</h2>
						<p className="section-sub">{town.housingNotes}</p>
					</div>
					<ul className="dispatch-bullets">
						{town.practicalNotes.map((note) => (
							<li key={note}>{note}</li>
						))}
					</ul>
				</div>
			</section>
			<section className="section section-alt">
				<div className="container faq-container">
					<h2>{town.name} questions</h2>
					<FaqList items={town.faqs} />
				</div>
			</section>
		</>
	);
}

export function HousingSiteApp({ site, pathname }: { site: HousingSiteConfig; pathname: string }) {
	const attributionRef = useSiteAttribution({});
	const normalized = pathname.replace(/\/index\.html$/i, "").replace(/\/+$/, "") || "/";
	const slug = normalized === "/" ? "" : normalized.replace(/^\/+/, "");
	const town = site.towns.find((item) => item.slug === slug);

	let body;
	if (normalized === "/") {
		body = (
			<>
				<section className="hero" id="top-signup">
					<div className="hero-grid-bg" aria-hidden="true" />
					<div className="container hero-layout">
						<div className="hero-copy">
							<p className="eyebrow">{site.hero.eyebrow}</p>
							<h1>{site.hero.headline}</h1>
							<p className="hero-sub">{site.hero.subheadline}</p>
							<HousingLeadForm
								site={site}
								instanceId="hero"
								ctaLabel={site.hero.ctaLabel}
								attributionRef={attributionRef}
							/>
							<div className="hero-metrics">
								{site.hero.metrics.map((metric) => (
									<div key={metric.label} className="metric-item">
										<div className="metric-value">{metric.value}</div>
										<div className="metric-label">{metric.label}</div>
									</div>
								))}
							</div>
						</div>
						<aside className="readiness-card">
							<div className="readiness-head">
								<div>
									<h2>What this request covers</h2>
									<p>Matching only — providers confirm availability</p>
								</div>
							</div>
							<div className="readiness-rows">
								{site.hero.highlights.map((row) => (
									<div key={row.label} className="spec-row">
										<div>
											<div className="spec-row-label">{row.label}</div>
											<div className="spec-row-value">{row.value}</div>
										</div>
									</div>
								))}
							</div>
						</aside>
					</div>
				</section>
				<section className="section">
					<div className="container">
						<div className="section-header">
							<p className="section-eyebrow">{site.optionsSection.eyebrow}</p>
							<h2>{site.optionsSection.heading}</h2>
							<p className="section-sub">{site.optionsSection.subheading}</p>
						</div>
						<div className="industries-grid">
							{site.optionsSection.items.map((item) => (
								<div key={item.title} className="industry-card">
									<h3>{item.title}</h3>
									<p>{item.description}</p>
								</div>
							))}
						</div>
					</div>
				</section>
				<section className="section section-alt">
					<div className="container">
						<div className="section-header">
							<p className="section-eyebrow">NEARBY TOWNS</p>
							<h2>Search Cedar Rapids and nearby towns.</h2>
							<p className="section-sub">
								Each town page has its own notes on direction from the job sites and the kind of
								housing crews usually look for. These are not listings.
							</p>
						</div>
						<div className="service-area-grid">
							{site.towns.map((item) => (
								<a key={item.slug} href={`/${item.slug}`} className="city-card">
									<div className="city-card-head">
										<h3>{item.name}</h3>
									</div>
									<p className="city-highlights">{item.seo.description}</p>
								</a>
							))}
						</div>
					</div>
				</section>
				<section className="section">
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
								</div>
							))}
						</div>
					</div>
				</section>
				<section className="section section-alt">
					<div className="container">
						<div className="dispatch-panel">
							<div>
								<p className="section-eyebrow">LOCAL REPORTING</p>
								<h2>Housing has been tight around the data center builds.</h2>
								<p className="section-sub">
									Local coverage in 2026 described sharply higher Cedar Rapids rents and RV parks
									nearly full with data center workers. Treat those reports as context, not as a
									promise that any unit is open.
								</p>
							</div>
							<ul className="dispatch-bullets">
								{site.sources.map((source) => (
									<li key={source.href}>
										<a href={source.href}>{source.label}</a>
									</li>
								))}
							</ul>
						</div>
					</div>
				</section>
				<section className="section">
					<div className="container faq-container">
						<div className="section-header">
							<p className="section-eyebrow">{site.faqSection.eyebrow}</p>
							<h2>{site.faqSection.heading}</h2>
						</div>
						<FaqList items={site.faqSection.items} />
					</div>
				</section>
				<section className="footer-cta-section" id="bottom-signup">
					<div className="container footer-cta-inner">
						<p className="eyebrow">{site.footerCta.eyebrow}</p>
						<h2>{site.footerCta.heading}</h2>
						<p className="footer-cta-sub">{site.footerCta.subheading}</p>
						<HousingLeadForm
							site={site}
							instanceId="footer"
							ctaLabel={site.footerCta.ctaLabel}
							attributionRef={attributionRef}
						/>
					</div>
				</section>
			</>
		);
	} else if (town) {
		body = <TownPage site={site} town={town} attributionRef={attributionRef} />;
	} else if (slug === site.guidePage.slug) {
		body = (
			<>
				<section className="hero service-hero">
					<div className="container">
						<nav className="breadcrumbs" aria-label="Breadcrumb">
							<a href="/">Home</a>
							<span aria-hidden="true">/</span>
							<span aria-current="page">{site.guidePage.navLabel}</span>
						</nav>
						<p className="eyebrow">{site.guidePage.eyebrow}</p>
						<h1>{site.guidePage.headline}</h1>
						<p className="hero-sub">{site.guidePage.intro}</p>
					</div>
				</section>
				{site.guidePage.sections.map((section) => (
					<section key={section.heading} className="section">
						<div className="container">
							<h2>{section.heading}</h2>
							<p className="section-sub">{section.body}</p>
							{section.bullets ? (
								<ul className="dispatch-bullets">
									{section.bullets.map((bullet) => (
										<li key={bullet}>{bullet}</li>
									))}
								</ul>
							) : null}
						</div>
					</section>
				))}
				<section className="section section-alt">
					<div className="container faq-container">
						<FaqList items={site.guidePage.faqs} />
					</div>
				</section>
			</>
		);
	} else if (slug === site.providerPage.slug) {
		body = (
			<>
				<section className="hero service-hero" id="top-signup">
					<div className="container hero-layout">
						<div className="hero-copy">
							<nav className="breadcrumbs" aria-label="Breadcrumb">
								<a href="/">Home</a>
								<span aria-hidden="true">/</span>
								<span aria-current="page">{site.providerPage.navLabel}</span>
							</nav>
							<p className="eyebrow">{site.providerPage.eyebrow}</p>
							<h1>{site.providerPage.headline}</h1>
							<p className="hero-sub">{site.providerPage.intro}</p>
							<ProviderForm site={site} attributionRef={attributionRef} />
						</div>
					</div>
				</section>
				{site.providerPage.sections.map((section) => (
					<section key={section.heading} className="section">
						<div className="container">
							<h2>{section.heading}</h2>
							<p className="section-sub">{section.body}</p>
						</div>
					</section>
				))}
			</>
		);
	} else if (slug === "privacy") {
		body = (
			<section className="section">
				<div className="container">
					<nav className="breadcrumbs" aria-label="Breadcrumb">
						<a href="/">Home</a>
						<span aria-hidden="true">/</span>
						<span aria-current="page">Privacy</span>
					</nav>
					<h1>{site.privacyPage.legal.title}</h1>
					<p className="section-sub">Effective {site.privacyPage.legal.effectiveDate}</p>
					{site.privacyPage.legal.sections.map((section) => (
						<div key={section.heading} className="modal-section">
							<h2>{section.heading}</h2>
							<p>{section.body}</p>
						</div>
					))}
				</div>
			</section>
		);
	} else {
		body = (
			<section className="section">
				<div className="container not-found-inner">
					<p className="section-eyebrow">404</p>
					<h1>{site.notFound.heading}</h1>
					<p className="section-sub">{site.notFound.body}</p>
					<div className="not-found-links">
						<a href="/" className="btn-primary">
							Back to homepage
						</a>
						<a href={`/${site.guidePage.slug}`} className="not-found-card">
							<strong>{site.guidePage.navLabel}</strong>
							<span>{site.guidePage.seo.description}</span>
						</a>
						<a href="/cedar-rapids" className="not-found-card">
							<strong>Cedar Rapids</strong>
							<span>Crew housing requests for the main jobsite city.</span>
						</a>
					</div>
				</div>
			</section>
		);
	}

	return (
		<div className="housing-site">
			<a className="skip-link" href="#main-content">
				Skip to content
			</a>
			<HousingHeader site={site} currentSlug={slug || undefined} />
			<main id="main-content">{body}</main>
			<HousingFooter site={site} />
		</div>
	);
}
