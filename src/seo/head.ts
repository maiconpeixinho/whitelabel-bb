import { isHousingSite } from "../../sites/registry.ts";
import type { AnySiteConfig } from "../../sites/registry.ts";
import type { ServicePageConfig } from "../../sites/schema.ts";
import {
	buildHousingStructuredData,
	resolveHousingPage,
	serializeHousingJsonLd,
} from "./housing.ts";
import {
	buildServicePageStructuredData,
	buildStructuredData,
	resolveAbsoluteAssetUrl,
	resolveCanonicalBaseUrl,
	serializeJsonLdForScript,
} from "./structured-data.ts";

function escapeHtml(input: string): string {
	return input
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

export function renderHeadMeta(
	site: AnySiteConfig,
	page?: ServicePageConfig,
	options?: { notFound?: boolean; pathname?: string },
): string {
	if (isHousingSite(site)) {
		return renderHousingHeadMeta(site, options);
	}
	const canonicalBase = resolveCanonicalBaseUrl(site);
	const notFound = Boolean(options?.notFound);
	const canonicalUrl = page ? `${canonicalBase}/${page.slug}` : `${canonicalBase}/`;
	const title = notFound ? site.notFound.title : page ? page.seo.title : site.seo.title;
	const description = notFound
		? site.notFound.description
		: page
			? page.seo.description
			: site.seo.description;
	const ogTitle = notFound ? site.notFound.title : page ? page.seo.ogTitle : site.seo.ogTitle;
	const ogDescription = notFound
		? site.notFound.description
		: page
			? page.seo.ogDescription
			: site.seo.ogDescription;
	const ogImageUrl = resolveAbsoluteAssetUrl(site.seo.ogImagePath, canonicalBase);
	const ogImageAlt = page
		? `${page.navLabel} — ${site.brand.name}`
		: `${site.brand.name} — ${site.brand.tagline}`;
	const robots = notFound
		? "noindex, follow"
		: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";

	const geoTags = site.serviceArea
		? [
				`<meta name="geo.region" content="${escapeHtml(site.serviceArea.states.map((s) => `US-${s}`).join(";"))}" />`,
				`<meta name="geo.placename" content="${escapeHtml(`${site.serviceArea.regionName} (${site.serviceArea.coreCities.map((c) => `${c.name}, ${c.state}`).join("; ")})`)}" />`,
			].join("\n  ")
		: "";

	const twitterSiteTag = site.seo.twitterHandle
		? `<meta name="twitter:site" content="${escapeHtml(site.seo.twitterHandle)}" />`
		: "";

	const faviconTags = site.brand.favicon
		? [
				`<link rel="icon" type="image/png" sizes="64x64" href="${escapeHtml(site.brand.favicon.pngSrc)}" />`,
				...(site.brand.favicon.appleTouchIconSrc
					? [
							`<link rel="apple-touch-icon" sizes="180x180" href="${escapeHtml(site.brand.favicon.appleTouchIconSrc)}" />`,
						]
					: []),
			].join("\n  ")
		: `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`;

	const themeVars = `:root {
  --accent: ${site.theme.accent};
  --accent-hover: ${site.theme.accentHover};
  --accent-ink: ${site.theme.accentInk};
  --accent-on-light: ${site.theme.accentOnLight ?? site.theme.accentHover};
  --surface-dark: ${site.theme.surfaceDark};
  --surface-dark-elevated: ${site.theme.surfaceDarkElevated};
}`;

	const jsonLdDocs = notFound
		? []
		: page
			? buildServicePageStructuredData(site, page)
			: buildStructuredData(site);

	const jsonLdScripts = jsonLdDocs
		.map((doc) => `<script type="application/ld+json">${serializeJsonLdForScript(doc)}</script>`)
		.join("\n  ");

	return `<title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="${robots}" />
  ${geoTags}
  <meta name="theme-color" content="${escapeHtml(site.theme.surfaceDark)}" />
  ${faviconTags}
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
  <link rel="alternate" type="text/markdown" title="LLMs Context" href="/llms.txt" />
  <link rel="alternate" type="text/markdown" title="LLMs Full Context" href="/llms-full.txt" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:site_name" content="${escapeHtml(site.brand.name)}" />
  <meta property="og:title" content="${escapeHtml(ogTitle)}" />
  <meta property="og:description" content="${escapeHtml(ogDescription)}" />
  <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
  <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(ogTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(ogDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />
  <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />
  ${twitterSiteTag}
  <style>${themeVars}</style>
  ${jsonLdScripts}`;
}

function renderHousingHeadMeta(
	site: Extract<AnySiteConfig, { template: "housing" }>,
	options?: { notFound?: boolean; pathname?: string },
): string {
	const canonicalBase = resolveCanonicalBaseUrl(site);
	const notFound = Boolean(options?.notFound);
	const pathname = options?.pathname ?? "/";
	const page = notFound ? undefined : resolveHousingPage(site, pathname);
	const canonicalUrl =
		!page || page.kind === "home" ? `${canonicalBase}/` : `${canonicalBase}/${page.slug}`;
	const title = notFound
		? site.notFound.title
		: !page || page.kind === "home"
			? site.seo.title
			: page.title;
	const description = notFound
		? site.notFound.description
		: !page || page.kind === "home"
			? site.seo.description
			: page.description;
	const ogImageUrl = resolveAbsoluteAssetUrl(site.seo.ogImagePath, canonicalBase);
	const robots = notFound
		? "noindex, follow"
		: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
	const themeVars = `:root {
  --accent: ${site.theme.accent};
  --accent-hover: ${site.theme.accentHover};
  --accent-ink: ${site.theme.accentInk};
  --accent-on-light: ${site.theme.accentOnLight ?? site.theme.accentHover};
  --surface-dark: ${site.theme.surfaceDark};
  --surface-dark-elevated: ${site.theme.surfaceDarkElevated};
}`;
	const jsonLdDocs = notFound ? [] : buildHousingStructuredData(site, pathname);
	const jsonLdScripts = jsonLdDocs
		.map((doc) => `<script type="application/ld+json">${serializeHousingJsonLd(doc)}</script>`)
		.join("\n  ");

	return `<title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="${robots}" />
  <meta name="theme-color" content="${escapeHtml(site.theme.surfaceDark)}" />
  <link rel="icon" type="image/svg+xml" href="/brands/cedarrapidscrewliving/favicon.svg" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
  <link rel="alternate" type="text/markdown" title="LLMs Context" href="/llms.txt" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:site_name" content="${escapeHtml(site.brand.name)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />
  <style>${themeVars}</style>
  ${jsonLdScripts}`;
}
