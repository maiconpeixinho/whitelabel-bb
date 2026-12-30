import { isHousingSite } from "../sites/registry.ts";
import type { AnySiteConfig } from "../sites/registry.ts";
import { renderHeadMeta } from "./seo/head.ts";

function escapeHtml(input: string): string {
	return input
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

export function renderNotFoundHtml(site: AnySiteConfig): string {
	const links = isHousingSite(site)
		? [
				`<a class="not-found-card" href="/${escapeHtml(site.guidePage.slug)}"><strong>${escapeHtml(site.guidePage.navLabel)}</strong><span>${escapeHtml(site.guidePage.seo.description)}</span></a>`,
				`<a class="not-found-card" href="/cedar-rapids"><strong>Cedar Rapids</strong><span>Crew housing requests for the main jobsite city.</span></a>`,
			].join("")
		: (site.servicePages ?? [])
				.map(
					(page) =>
						`<a class="not-found-card" href="/${escapeHtml(page.slug)}"><strong>${escapeHtml(page.navLabel)}</strong><span>${escapeHtml(page.seo.description)}</span></a>`,
				)
				.join("");

	return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${renderHeadMeta(site, undefined, { notFound: true })}
  <style>
    body { margin: 0; font-family: ui-sans-serif, system-ui, sans-serif; color: var(--ink, #021e49); background: #f4f7fb; }
    .wrap { max-width: 860px; margin: 0 auto; padding: 48px 24px 72px; }
    h1 { margin: 0 0 12px; font-size: 36px; }
    p { color: #475569; }
    .links { display: grid; gap: 12px; margin-top: 28px; }
    a { color: var(--accent-on-light, #c2410c); }
    .home { display: inline-flex; margin-top: 8px; padding: 12px 18px; border-radius: 8px; background: var(--accent, #fb6405); color: var(--accent-ink, #fff); text-decoration: none; font-weight: 800; }
    .not-found-card { display: flex; flex-direction: column; gap: 6px; padding: 16px 18px; border: 1px solid #d5dfec; border-radius: 10px; background: #fff; text-decoration: none; color: inherit; }
    .not-found-card span { color: #475569; font-size: 14px; }
  </style>
</head>
<body>
  <main class="wrap">
    <p>404</p>
    <h1>${escapeHtml(site.notFound.heading)}</h1>
    <p>${escapeHtml(site.notFound.body)}</p>
    <a class="home" href="/">Back to homepage</a>
    <div class="links">${links}</div>
  </main>
</body>
</html>`;
}
