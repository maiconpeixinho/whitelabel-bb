import { useState } from "react";
import type { ServicePageConfig, SiteConfig } from "../../sites/schema.ts";
import { EquipmentIllustration } from "./EquipmentIllustration.tsx";
import {
	LegalModal,
	SignupWidget,
	SiteFooter,
	SiteHeader,
	trackFirstPartyEvent,
	useSiteAttribution,
} from "./SiteChrome.tsx";

export interface ServiceDetailPageProps {
	site: SiteConfig;
	page: ServicePageConfig;
}

export function ServiceDetailPage({ site, page }: ServiceDetailPageProps) {
	const attributionRef = useSiteAttribution(site);
	const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(null);
	const relatedPages = (site.servicePages ?? []).filter((other) => other.slug !== page.slug);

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

			<SiteHeader site={site} currentSlug={page.slug} onCtaClick={handleCtaClick} />

			<main id="main-content">
				<section className="hero service-hero" id="top-signup">
					<div className="hero-grid-bg" aria-hidden="true" />
					<div className="container">
						<nav className="breadcrumbs" aria-label="Breadcrumb">
							<a href="/">Home</a>
							<span aria-hidden="true">/</span>
							<span aria-current="page">{page.navLabel}</span>
						</nav>

						<div className="hero-layout">
							<div className="hero-copy">
								<p className="eyebrow">{page.hero.eyebrow}</p>
								<h1>{page.hero.headline}</h1>
								<p className="hero-sub">{page.hero.answerSummary}</p>

								<SignupWidget
									site={site}
									instanceId="hero"
									ctaLabel={page.hero.ctaLabel}
									attributionRef={attributionRef}
									defaultEquipmentInterest={page.defaultEquipmentInterest}
								/>

								<div className="hero-metrics" aria-label="Key rental highlights">
									{page.hero.highlights.map((item) => (
										<div key={item.label} className="metric-item">
											<div className="metric-value">{item.value}</div>
											<div className="metric-label">{item.label}</div>
										</div>
									))}
								</div>
							</div>

							<aside className="readiness-card" aria-label={`${page.navLabel} overview`}>
								{page.icon ? (
									<div className="detail-card-illustration">
										<EquipmentIllustration icon={page.icon} />
									</div>
								) : null}

								<div className="readiness-head">
									<span className="live-dot" aria-hidden="true" />
									<div>
										<h2>
											{page.kind === "service-area"
												? `${site.serviceArea?.shortLabel ?? "Local"} Coverage`
												: `${page.navLabel} — Common Specs`}
										</h2>
										<p>
											{site.serviceArea
												? `${site.serviceArea.coreCities.map((c) => `${c.name} ${c.state}`).join(" · ")}`
												: site.brand.regionLabel}
										</p>
									</div>
								</div>

								<div className="readiness-rows">
									{page.kind === "service-area" && site.serviceArea
										? site.serviceArea.coreCities.map((city) => (
												<div key={`${city.name}-${city.state}`} className="spec-row">
													<div>
														<div className="spec-row-label">
															{city.name}, {city.state}
														</div>
														<div className="spec-row-value">{city.role}</div>
													</div>
													<span className="status-pill">Ask</span>
												</div>
											))
										: page.specsSection.rows.slice(0, 4).map((row) => (
												<div key={row.label} className="spec-row">
													<div>
														<div className="spec-row-label">{row.label}</div>
														<div className="spec-row-value">{row.value}</div>
													</div>
													<span className="status-pill">Ask</span>
												</div>
											))}
								</div>

								<div className="readiness-foot">
									<span className="sla-chip">{site.brand.responseSla}</span>
									<p>{site.hero.readinessCard.footerNote}</p>
								</div>
							</aside>
						</div>
					</div>
				</section>

				<section className="section" id="specifications">
					<div className="container">
						<div className="section-header">
							<p className="section-eyebrow">{page.specsSection.eyebrow}</p>
							<h2>{page.specsSection.heading}</h2>
							<p className="section-sub">{page.specsSection.subheading}</p>
						</div>

						<div className="spec-table-wrap">
							<table className="spec-table">
								<thead>
									<tr>
										<th scope="col">
											{page.kind === "service-area" ? "Service Zone" : "Specification"}
										</th>
										<th scope="col">
											{page.kind === "service-area" ? "Typical Coverage" : "Common Spec Detail"}
										</th>
										<th scope="col">Jobsite Notes</th>
									</tr>
								</thead>
								<tbody>
									{page.specsSection.rows.map((row) => (
										<tr key={row.label}>
											<th scope="row">{row.label}</th>
											<td className="spec-table-value">{row.value}</td>
											<td>{row.note ?? "—"}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
				</section>

				<section className="section section-alt" id="applications">
					<div className="container">
						<div className="section-header">
							<p className="section-eyebrow">{page.useCasesSection.eyebrow}</p>
							<h2>{page.useCasesSection.heading}</h2>
							<p className="section-sub">{page.useCasesSection.subheading}</p>
						</div>

						<div className="steps-grid">
							{page.useCasesSection.items.map((item) => (
								<div key={item.title} className="step-card">
									<h3>{item.title}</h3>
									<p className="step-desc">{item.description}</p>
									<p className="step-detail">{item.typicalOrder}</p>
								</div>
							))}
						</div>
					</div>
				</section>

				<section className="section" id="local-dispatch">
					<div className="container">
						<div className="dispatch-panel">
							<div>
								<p className="section-eyebrow">{page.localDispatchSection.eyebrow}</p>
								<h2>{page.localDispatchSection.heading}</h2>
								<p className="section-sub">{page.localDispatchSection.body}</p>
							</div>
							<ul className="dispatch-bullets">
								{page.localDispatchSection.bullets.map((bullet) => (
									<li key={bullet}>{bullet}</li>
								))}
							</ul>
						</div>
					</div>
				</section>

				<section className="section section-alt" id="faq">
					<div className="container faq-container">
						<div className="section-header">
							<p className="section-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
							<h2>{page.navLabel} FAQs</h2>
						</div>
						<div className="faq-list">
							{page.faqs.map((faq, index) => (
								<details key={faq.question} className="faq-item" open={index === 0}>
									<summary>{faq.question}</summary>
									<p>{faq.answer}</p>
								</details>
							))}
						</div>
					</div>
				</section>

				{relatedPages.length > 0 ? (
					<section className="section" id="related-pages">
						<div className="container">
							<div className="section-header">
								<p className="section-eyebrow">BUNDLE ON ONE MOBILIZATION</p>
								<h2>Other {site.serviceArea?.regionName ?? site.brand.name} Rental Pages</h2>
							</div>
							<div className="related-grid">
								{relatedPages.map((other) => (
									<a key={other.slug} href={`/${other.slug}`} className="related-card">
										<span className="related-card-eyebrow">
											{other.kind === "service-area" ? "Service Area" : "Rental Equipment"}
										</span>
										<h3>{other.navLabel}</h3>
										<p>{other.llmsSummary}</p>
										<span className="equip-cta">View specs →</span>
									</a>
								))}
							</div>
						</div>
					</section>
				) : null}

				<section className="footer-cta-section" id="bottom-signup">
					<div className="container footer-cta-inner">
						<p className="eyebrow">REQUEST LOCAL AVAILABILITY</p>
						<h2>
							Need {page.navLabel} on a {site.serviceArea?.regionName ?? site.brand.regionLabel}{" "}
							jobsite?
						</h2>
						<p className="footer-cta-sub">{site.footerCta.subheading}</p>
						<div className="footer-signup-wrap">
							<SignupWidget
								site={site}
								instanceId="footer"
								ctaLabel={page.hero.ctaLabel}
								attributionRef={attributionRef}
								defaultEquipmentInterest={page.defaultEquipmentInterest}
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
