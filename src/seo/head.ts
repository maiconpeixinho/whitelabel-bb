import type { ServicePageConfig, SiteConfig } from "../../sites/schema.ts";
import {
	buildServicePageStructuredData,
	buildStructuredData,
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
	site: SiteConfig,
	page?: ServicePageConfig,
	options?: { notFound?: boolean },
): string {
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
	const robots = notFound ? "noindex, follow" : "index, follow";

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
  <meta name="theme-color" content="${escapeHtml(site.theme.surfaceDark)}" />
  ${faviconTags}
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(site.brand.name)}" />
  <meta property="og:title" content="${escapeHtml(ogTitle)}" />
  <meta property="og:description" content="${escapeHtml(ogDescription)}" />
  <meta property="og:image" content="${escapeHtml(site.seo.ogImagePath)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(ogTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(ogDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(site.seo.ogImagePath)}" />
  ${twitterSiteTag}
  <style>${themeVars}</style>
  ${jsonLdScripts}`;
}
