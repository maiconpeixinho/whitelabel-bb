import type { LegalDocument, SiteConfig } from "../../sites/schema.ts";
import { renderEquipmentIllustration } from "./icons.ts";

function escapeHtml(input: string): string {
	return input
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function renderSignupWidget(
	site: SiteConfig,
	instanceId: "hero" | "footer",
	ctaLabel: string,
): string {
	const chipsHtml = site.signupFollowUp.chips
		.map(
			(chip) =>
				`<button type="button" class="chip-btn" data-chip="${escapeHtml(chip)}" aria-pressed="false">${escapeHtml(chip)}</button>`,
		)
		.join("");

	return `<div class="signup-widget" data-signup-widget="${instanceId}">
  <form class="signup-form" data-signup-form novalidate>
    <div class="hp-field" aria-hidden="true">
      <label for="website-${instanceId}">Company website</label>
      <input id="website-${instanceId}" name="website" type="text" tabindex="-1" autocomplete="off" />
    </div>
    <div class="signup-row">
      <label class="sr-only" for="email-${instanceId}">Work email address</label>
      <input
        id="email-${instanceId}"
        name="email"
        type="email"
        required
        autocomplete="email"
        inputmode="email"
        placeholder="${escapeHtml(site.hero.emailPlaceholder)}"
        class="signup-input"
      />
      <button type="submit" class="btn-primary signup-submit" data-submit-btn>
        ${escapeHtml(ctaLabel)}
      </button>
    </div>
    <p class="signup-error" data-signup-error role="alert" hidden></p>
    <p class="signup-microcopy">${escapeHtml(site.hero.microcopy)}</p>
  </form>

  <div class="signup-confirmed" data-signup-confirmed hidden>
    <div class="confirmed-header">
      <span class="confirmed-badge" aria-hidden="true">✓</span>
      <div>
        <p class="confirmed-title">${escapeHtml(site.signupFollowUp.confirmedTitle)}</p>
        <p class="confirmed-subtitle">${escapeHtml(site.signupFollowUp.confirmedSubtitle)}</p>
      </div>
    </div>

    <form class="followup-form" data-followup-form>
      <p class="followup-label">${escapeHtml(site.signupFollowUp.chipsPrompt)}</p>
      <div class="chip-group" role="group" aria-label="Equipment interest">
        ${chipsHtml}
      </div>
      <div class="followup-note-row">
        <label class="sr-only" for="note-${instanceId}">Optional city or project note</label>
        <input
          id="note-${instanceId}"
          name="intent_note"
          type="text"
          maxlength="400"
          placeholder="${escapeHtml(site.signupFollowUp.notePlaceholder)}"
          class="followup-input"
        />
        <button type="submit" class="btn-secondary followup-submit" data-followup-btn>
          ${escapeHtml(site.signupFollowUp.saveLabel)}
        </button>
      </div>
      <p class="followup-status" data-followup-status role="status" hidden></p>
    </form>
  </div>
</div>`;
}

function renderLegalModal(id: string, doc: LegalDocument): string {
	const sectionsHtml = doc.sections
		.map(
			(section) => `<div class="modal-section">
        <h3>${escapeHtml(section.heading)}</h3>
        <p>${escapeHtml(section.body)}</p>
      </div>`,
		)
		.join("");

	return `<dialog id="modal-${id}" class="legal-modal" aria-labelledby="modal-${id}-title">
  <div class="modal-card">
    <div class="modal-header">
      <div>
        <h2 id="modal-${id}-title">${escapeHtml(doc.title)}</h2>
        <p class="modal-date">Effective ${escapeHtml(doc.effectiveDate)}</p>
      </div>
      <button type="button" class="modal-close" data-close-modal aria-label="Close ${escapeHtml(doc.title)}">✕</button>
    </div>
    <div class="modal-body">
      ${sectionsHtml}
    </div>
  </div>
</dialog>`;
}

export function renderHeadMeta(site: SiteConfig): string {
	const canonicalTag = site.seo.canonicalUrl
		? `<link rel="canonical" href="${escapeHtml(site.seo.canonicalUrl)}" />`
		: "";
	const ogUrlTag = site.seo.canonicalUrl
		? `<meta property="og:url" content="${escapeHtml(site.seo.canonicalUrl)}" />`
		: "";
	const twitterSiteTag = site.seo.twitterHandle
		? `<meta name="twitter:site" content="${escapeHtml(site.seo.twitterHandle)}" />`
		: "";

	const themeVars = `:root {
  --accent: ${site.theme.accent};
  --accent-hover: ${site.theme.accentHover};
  --accent-ink: ${site.theme.accentInk};
  --surface-dark: ${site.theme.surfaceDark};
  --surface-dark-elevated: ${site.theme.surfaceDarkElevated};
}`;

	return `<title>${escapeHtml(site.seo.title)}</title>
  <meta name="description" content="${escapeHtml(site.seo.description)}" />
  <meta name="theme-color" content="${escapeHtml(site.theme.surfaceDark)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  ${canonicalTag}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(site.brand.name)}" />
  <meta property="og:title" content="${escapeHtml(site.seo.ogTitle)}" />
  <meta property="og:description" content="${escapeHtml(site.seo.ogDescription)}" />
  <meta property="og:image" content="${escapeHtml(site.seo.ogImagePath)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  ${ogUrlTag}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(site.seo.ogTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(site.seo.ogDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(site.seo.ogImagePath)}" />
  ${twitterSiteTag}
  <style>${themeVars}</style>`;
}

export function renderPageBody(site: SiteConfig): string {
	const clientRuntimeConfig = JSON.stringify({
		siteSlug: site.slug,
		savedMessage: site.signupFollowUp.savedMessage,
		analytics: {
			posthogKey: site.analytics?.posthogKey ?? "",
			posthogHost: site.analytics?.posthogHost ?? "https://us.i.posthog.com",
			clarityId: site.analytics?.clarityId ?? "",
		},
	}).replaceAll("<", String.raw`\u003c`);

	const heroMetricsHtml = site.hero.metrics
		.map(
			(metric) => `<div class="metric-item">
        <div class="metric-value">${escapeHtml(metric.value)}</div>
        <div class="metric-label">${escapeHtml(metric.label)}</div>
      </div>`,
		)
		.join("");

	const readinessRowsHtml = site.hero.readinessCard.rows
		.map(
			(row) => `<div class="spec-row">
        <div>
          <div class="spec-row-label">${escapeHtml(row.label)}</div>
          <div class="spec-row-value">${escapeHtml(row.value)}</div>
        </div>
        ${row.status ? `<span class="status-pill">${escapeHtml(row.status)}</span>` : ""}
      </div>`,
		)
		.join("");

	const equipmentCardsHtml = site.equipmentSection.items
		.map((item) => {
			const specsHtml = item.specs
				.map(
					(spec) => `<div class="equip-spec">
            <dt>${escapeHtml(spec.label)}</dt>
            <dd>${escapeHtml(spec.value)}</dd>
          </div>`,
				)
				.join("");

			const idealTagsHtml = item.idealFor
				.map((tag) => `<span class="use-tag">${escapeHtml(tag)}</span>`)
				.join("");

			return `<article class="equip-card" id="equip-${escapeHtml(item.id)}">
        <div class="equip-card-media">
          ${renderEquipmentIllustration(item.icon)}
          <span class="equip-category">${escapeHtml(item.category)}</span>
        </div>
        <div class="equip-card-body">
          <h3>${escapeHtml(item.name)}</h3>
          <p class="equip-summary">${escapeHtml(item.summary)}</p>
          <dl class="equip-specs">${specsHtml}</dl>
          <div class="equip-ideal">
            <span class="equip-ideal-label">Common deployments</span>
            <div class="use-tags">${idealTagsHtml}</div>
          </div>
          <div class="equip-card-footer">
            <span class="equip-scale">${escapeHtml(item.availabilityTag)}</span>
            <a href="#top-signup" class="equip-cta" data-track-cta="equipment-${escapeHtml(item.id)}">Check availability →</a>
          </div>
        </div>
      </article>`;
		})
		.join("");

	const workflowStepsHtml = site.workflowSection.steps
		.map(
			(step) => `<div class="step-card">
        <div class="step-number">${escapeHtml(step.number)}</div>
        <h3>${escapeHtml(step.title)}</h3>
        <p class="step-desc">${escapeHtml(step.description)}</p>
        <p class="step-detail">${escapeHtml(step.detail)}</p>
      </div>`,
		)
		.join("");

	const industriesHtml = site.industriesSection.items
		.map(
			(ind) => `<div class="industry-card">
        <h3>${escapeHtml(ind.title)}</h3>
        <p>${escapeHtml(ind.description)}</p>
        <div class="industry-pkg"><span>Typical drop:</span> ${escapeHtml(ind.typicalPackage)}</div>
      </div>`,
		)
		.join("");

	const faqHtml = site.faqSection.items
		.map(
			(faq, index) => `<details class="faq-item"${index === 0 ? " open" : ""}>
        <summary>${escapeHtml(faq.question)}</summary>
        <p>${escapeHtml(faq.answer)}</p>
      </details>`,
		)
		.join("");

	return `<a class="skip-link" href="#main-content">Skip to content</a>

<header class="site-header">
  <div class="container header-inner">
    <a href="#" class="brand-link">
      <span class="brand-mark" aria-hidden="true">${escapeHtml(site.brand.shortMark)}</span>
      <span class="brand-text">
        <span class="brand-name">${escapeHtml(site.brand.name)}</span>
        <span class="brand-sub">${escapeHtml(site.brand.regionLabel)}</span>
      </span>
    </a>

    <nav class="site-nav" aria-label="Primary navigation">
      <a href="#equipment">Equipment</a>
      <a href="#how-it-works">How It Works</a>
      <a href="#industries">Industries</a>
      <a href="#faq">FAQ</a>
    </nav>

    <a href="#top-signup" class="btn-header" data-track-cta="header-cta">Get Rates</a>
  </div>
</header>

<main id="main-content">
  <section class="hero" id="top-signup">
    <div class="hero-grid-bg" aria-hidden="true"></div>
    <div class="container hero-layout">
      <div class="hero-copy">
        <p class="eyebrow">${escapeHtml(site.hero.eyebrow)}</p>
        <h1>${escapeHtml(site.hero.headline)}</h1>
        <p class="hero-sub">${escapeHtml(site.hero.subheadline)}</p>

        ${renderSignupWidget(site, "hero", site.hero.ctaLabel)}

        <div class="hero-metrics" aria-label="Service highlights">
          ${heroMetricsHtml}
        </div>
      </div>

      <aside class="readiness-card" aria-label="Fleet dispatch readiness">
        <div class="readiness-head">
          <span class="live-dot" aria-hidden="true"></span>
          <div>
            <h2>${escapeHtml(site.hero.readinessCard.title)}</h2>
            <p>${escapeHtml(site.hero.readinessCard.subtitle)}</p>
          </div>
        </div>
        <div class="readiness-rows">
          ${readinessRowsHtml}
        </div>
        <div class="readiness-foot">
          <span class="sla-chip">${escapeHtml(site.brand.responseSla)}</span>
          <p>${escapeHtml(site.hero.readinessCard.footerNote)}</p>
        </div>
      </aside>
    </div>
  </section>

  <section class="section" id="equipment">
    <div class="container">
      <div class="section-header">
        <p class="section-eyebrow">${escapeHtml(site.equipmentSection.eyebrow)}</p>
        <h2>${escapeHtml(site.equipmentSection.heading)}</h2>
        <p class="section-sub">${escapeHtml(site.equipmentSection.subheading)}</p>
      </div>
      <div class="equipment-grid">
        ${equipmentCardsHtml}
      </div>
    </div>
  </section>

  <section class="section section-alt" id="how-it-works">
    <div class="container">
      <div class="section-header">
        <p class="section-eyebrow">${escapeHtml(site.workflowSection.eyebrow)}</p>
        <h2>${escapeHtml(site.workflowSection.heading)}</h2>
        <p class="section-sub">${escapeHtml(site.workflowSection.subheading)}</p>
      </div>
      <div class="steps-grid">
        ${workflowStepsHtml}
      </div>
    </div>
  </section>

  <section class="section" id="industries">
    <div class="container">
      <div class="section-header">
        <p class="section-eyebrow">${escapeHtml(site.industriesSection.eyebrow)}</p>
        <h2>${escapeHtml(site.industriesSection.heading)}</h2>
        <p class="section-sub">${escapeHtml(site.industriesSection.subheading)}</p>
      </div>
      <div class="industries-grid">
        ${industriesHtml}
      </div>
    </div>
  </section>

  <section class="section section-alt" id="faq">
    <div class="container faq-container">
      <div class="section-header">
        <p class="section-eyebrow">${escapeHtml(site.faqSection.eyebrow)}</p>
        <h2>${escapeHtml(site.faqSection.heading)}</h2>
      </div>
      <div class="faq-list">
        ${faqHtml}
      </div>
    </div>
  </section>

  <section class="footer-cta-section" id="bottom-signup">
    <div class="container footer-cta-inner">
      <p class="eyebrow">${escapeHtml(site.footerCta.eyebrow)}</p>
      <h2>${escapeHtml(site.footerCta.heading)}</h2>
      <p class="footer-cta-sub">${escapeHtml(site.footerCta.subheading)}</p>
      <div class="footer-signup-wrap">
        ${renderSignupWidget(site, "footer", site.footerCta.ctaLabel)}
      </div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <div class="footer-brand">
      <span class="brand-mark brand-mark-sm" aria-hidden="true">${escapeHtml(site.brand.shortMark)}</span>
      <div>
        <strong>${escapeHtml(site.brand.name)}</strong>
        <p>${escapeHtml(site.brand.tagline)}</p>
      </div>
    </div>
    <div class="footer-links">
      <a href="mailto:${escapeHtml(site.brand.contactEmail)}">${escapeHtml(site.brand.contactEmail)}</a>
      <button type="button" class="link-btn" data-open-modal="modal-privacy">Privacy Policy</button>
      <button type="button" class="link-btn" data-open-modal="modal-terms">Terms of Service</button>
    </div>
  </div>
</footer>

${renderLegalModal("privacy", site.legal.privacy)}
${renderLegalModal("terms", site.legal.terms)}

<script id="site-runtime-config" type="application/json">${clientRuntimeConfig}</script>`;
}
