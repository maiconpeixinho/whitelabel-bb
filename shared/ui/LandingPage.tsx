import { useState } from "react";
import type { SiteConfig } from "../../sites/schema.ts";
import { EquipmentIllustration } from "./EquipmentIllustration.tsx";
import {
	LegalModal,
	SignupWidget,
	SiteFooter,
	SiteHeader,
	trackFirstPartyEvent,
	useSiteAttribution,
} from "./SiteChrome.tsx";

export interface LandingPageProps {
	site: SiteConfig;
}

export function LandingPage({ site }: LandingPageProps) {
	const attributionRef = useSiteAttribution(site);
	const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(null);

	function handleCtaClick() {
		trackFirstPartyEvent("cta_click", attributionRef.current);
		const heroName = document.getElementById("name-hero");
		if (heroName instanceof HTMLInputElement) {
			window.setTimeout(() => heroName.focus({ preventScroll: true }), 250);
		}
	}

	return (
		<>
			<a className="skip-link" href="#main-content">
				Skip to content
			</a>

			<SiteHeader site={site} onCtaClick={handleCtaClick} />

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

						<aside className="readiness-card" aria-label="Typical rental specs">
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
										<h3>
											{item.pageSlug ? (
												<a href={`/${item.pageSlug}`} className="equip-title-link">
													{item.name}
												</a>
											) : (
												item.name
											)}
										</h3>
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
											{item.pageSlug ? (
												<a href={`/${item.pageSlug}`} className="equip-cta">
													View specs →
												</a>
											) : (
												<a
													href="#top-signup"
													className="equip-cta"
													data-track-cta={`equipment-${item.id}`}
													onClick={handleCtaClick}
												>
													Check availability →
												</a>
											)}
										</div>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				{site.serviceArea ? (
					<section className="section section-alt" id="service-area">
						<div className="container">
							<div className="section-header">
								<p className="section-eyebrow">
									LOCAL REQUEST COVERAGE · {site.serviceArea.states.join(" / ")}
								</p>
								<h2>Serving the Entire {site.serviceArea.shortLabel}.</h2>
								<p className="section-sub">{site.serviceArea.dispatchSummary}</p>
							</div>
							<div className="service-area-grid">
								{site.serviceArea.coreCities.map((city) => (
									<div key={`${city.name}-${city.state}`} className="city-card">
										<div className="city-card-head">
											<h3>
												{city.name}, {city.state}
											</h3>
											<span className="city-state-badge">{city.state}</span>
										</div>
										<p className="city-role">{city.role}</p>
										<p className="city-highlights">{city.highlights}</p>
									</div>
								))}
							</div>
							<div className="service-area-bar">
								<div className="corridor-list">
									<span className="corridor-label">Counties &amp; Corridors:</span>
									<span>
										{[...site.serviceArea.counties, ...site.serviceArea.corridors].join(" · ")}
									</span>
								</div>
								{site.serviceArea.pageSlug ? (
									<a href={`/${site.serviceArea.pageSlug}`} className="equip-cta">
										Full {site.serviceArea.regionName} coverage details →
									</a>
								) : null}
							</div>
							{(site.servicePages ?? []).filter((page) => page.kind === "service-area").length >
							1 ? (
								<div className="related-grid corridor-page-grid">
									{(site.servicePages ?? [])
										.filter((page) => page.kind === "service-area")
										.map((page) => (
											<a key={page.slug} href={`/${page.slug}`} className="related-card">
												<span className="related-card-eyebrow">Service Area</span>
												<h3>{page.navLabel}</h3>
												<p>{page.seo.description}</p>
												<span className="equip-cta">View coverage →</span>
											</a>
										))}
								</div>
							) : null}
						</div>
					</section>
				) : null}

				<section className={site.serviceArea ? "section" : "section section-alt"} id="how-it-works">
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

				<section className={site.serviceArea ? "section section-alt" : "section"} id="industries">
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

				<section className={site.serviceArea ? "section" : "section section-alt"} id="faq">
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

			<SiteFooter site={site} onOpenModal={setActiveModal} />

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
