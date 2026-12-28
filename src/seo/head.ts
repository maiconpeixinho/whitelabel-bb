import type { SiteConfig } from "../../sites/schema.ts";
import {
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

export function renderHeadMeta(site: SiteConfig): string {
	const canonicalBase = resolveCanonicalBaseUrl(site);
	const canonicalUrl = `${canonicalBase}/`;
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

	const jsonLdScripts = buildStructuredData(site)
		.map((doc) => `<script type="application/ld+json">${serializeJsonLdForScript(doc)}</script>`)
		.join("\n  ");

	return `<title>${escapeHtml(site.seo.title)}</title>
  <meta name="description" content="${escapeHtml(site.seo.description)}" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="${escapeHtml(site.theme.surfaceDark)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(site.brand.name)}" />
  <meta property="og:title" content="${escapeHtml(site.seo.ogTitle)}" />
  <meta property="og:description" content="${escapeHtml(site.seo.ogDescription)}" />
  <meta property="og:image" content="${escapeHtml(site.seo.ogImagePath)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(site.seo.ogTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(site.seo.ogDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(site.seo.ogImagePath)}" />
  ${twitterSiteTag}
  <style>${themeVars}</style>
  ${jsonLdScripts}`;
}
