import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";
import { SiteApp } from "../shared/ui/SiteApp.tsx";
import { cedarRapidsCrewLivingConfig } from "../sites/cedarrapidscrewliving/site.config.ts";
import { getSiteConfig, isHousingSite } from "../sites/registry.ts";
import { validateHousingLeadInput, validateProviderLeadInput } from "../src/housing-leads.ts";
import { renderNotFoundHtml } from "../src/not-found-html.ts";
import { renderHeadMeta } from "../src/seo/head.ts";
import { buildHousingSitemapXml, housingPagePaths } from "../src/seo/housing.ts";

describe("cedarrapidscrewliving site", () => {
	it("registers as its own housing Worker with a dedicated D1 name", () => {
		const site = getSiteConfig("cedarrapidscrewliving");
		expect(isHousingSite(site)).toBe(true);
		if (!isHousingSite(site)) {
			return;
		}
		expect(site.workerName).toBe("cedarrapidscrewliving");
		expect(site.deploy.d1DatabaseName).toBe("crewliving-leads");
		expect(site.primaryDomain).toBe("cedarrapidscrewliving.com");
		expect(site.crossLinks?.[0]?.href).toBe(
			"https://qcjobsiterentals.com/cedar-rapids-jobsite-rentals",
		);
	});

	it("keeps unique town intros and SEO length limits", () => {
		const site = cedarRapidsCrewLivingConfig;
		expect(site.seo.title.length).toBeLessThanOrEqual(60);
		expect(site.seo.description.length).toBeLessThanOrEqual(155);
		expect(site.towns).toHaveLength(17);
		const intros = site.towns.map((town) => town.intro);
		expect(new Set(intros).size).toBe(17);
		for (const town of site.towns) {
			expect(town.seo.title.length).toBeLessThanOrEqual(60);
			expect(town.seo.description.length).toBeLessThanOrEqual(155);
		}
		expect(site.guidePage.seo.title.length).toBeLessThanOrEqual(60);
		expect(site.providerPage.seo.title.length).toBeLessThanOrEqual(60);
		expect(site.privacyPage.seo.title.length).toBeLessThanOrEqual(60);
	});

	it("pre-renders home, town, guide, provider, and privacy pages", () => {
		const site = cedarRapidsCrewLivingConfig;
		const home = renderToString(createElement(SiteApp, { site, pathname: "/" }));
		expect(home).toContain("Furnished rentals and crew housing near Cedar Rapids job sites.");
		expect(home).toContain("Need jobsite equipment? →");
		expect(home).toContain("https://qcjobsiterentals.com/cedar-rapids-jobsite-rentals");
		expect(home).toContain("We do not own or operate housing");

		const town = renderToString(createElement(SiteApp, { site, pathname: "/fairfax" }));
		expect(town).toContain("Fairfax");
		expect(town).toContain("From Big Cedar job sites");

		const guide = renderToString(
			createElement(SiteApp, { site, pathname: "/data-center-crew-housing-guide" }),
		);
		expect(guide).toContain("Scams to avoid");

		const provider = renderToString(
			createElement(SiteApp, { site, pathname: "/for-housing-providers" }),
		);
		expect(provider).toContain("Send provider interest");

		const privacy = renderToString(createElement(SiteApp, { site, pathname: "/privacy" }));
		expect(privacy).toContain("local housing providers");

		const head = renderHeadMeta(site);
		expect(head).toContain('<link rel="canonical" href="https://cedarrapidscrewliving.com/" />');
		expect(head).toContain('"@type":"Organization"');
		expect(head).toContain('"@type":"WebSite"');
		expect(head).toContain('"@type":"FAQPage"');
	});

	it("emits higher-specificity html:root theme overrides so per-site palettes beat styles.css defaults", () => {
		const housingHead = renderHeadMeta(cedarRapidsCrewLivingConfig);
		expect(housingHead).toContain("<style>html:root {");
		expect(housingHead).not.toContain("<style>:root {");
		expect(housingHead).toContain("--surface-dark: #1b3a32;");
		expect(housingHead).toContain("--surface-dark-elevated: #24483e;");
		expect(housingHead).toContain("--accent: #c4a35a;");
		expect(housingHead).toContain("--accent-hover: #a6853d;");
		expect(housingHead).toContain("--accent-ink: #1b2a24;");
		expect(housingHead).toContain("--accent-on-light: #7a5b1e;");
		expect(housingHead).toContain("--ink: #1b3a32;");

		const qcHead = renderHeadMeta(getSiteConfig("qcjobsiterentals"));
		expect(qcHead).toContain("<style>html:root {");
		expect(qcHead).not.toContain("<style>:root {");
		expect(qcHead).toContain("--surface-dark: #021e49;");
		expect(qcHead).toContain("--accent: #fb6405;");
		expect(qcHead).toContain("--ink: #021e49;");

		const housingNotFound = renderNotFoundHtml(cedarRapidsCrewLivingConfig);
		expect(housingNotFound).toContain("<style>html:root {");
		expect(housingNotFound).toContain("var(--accent, #fb6405)");
		expect(housingNotFound).toContain("var(--ink, #021e49)");
	});

	it("lists every public housing page in the sitemap", () => {
		const xml = buildHousingSitemapXml(cedarRapidsCrewLivingConfig);
		for (const path of housingPagePaths(cedarRapidsCrewLivingConfig)) {
			const loc =
				path === "/"
					? "https://cedarrapidscrewliving.com/"
					: `https://cedarrapidscrewliving.com${path}`;
			expect(xml).toContain(`<loc>${loc}</loc>`);
		}
		expect(xml).not.toContain("/page-not-found");
	});

	it("requires consent and a phone or email on housing and provider forms", () => {
		expect(
			validateHousingLeadInput({
				name: "Alex Crew",
				email: "alex@example.com",
				consent: false,
			}).ok,
		).toBe(false);
		expect(
			validateHousingLeadInput({
				name: "Alex Crew",
				consent: true,
			}).ok,
		).toBe(false);
		expect(
			validateHousingLeadInput({
				name: "Alex Crew",
				phone: "3195550142",
				consent: true,
			}).ok,
		).toBe(true);
		expect(
			validateProviderLeadInput({
				name: "Pat Manager",
				email: "pat@example.com",
				consent: true,
			}).ok,
		).toBe(true);
	});
});
