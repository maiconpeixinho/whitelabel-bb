import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import workersLint from "@cloudflare/oxlint-config/vite-plus";
import { cloudflare } from "@cloudflare/vite-plugin";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { defineConfig } from "vite-plus";
import { SiteApp } from "./shared/ui/SiteApp.tsx";
import { housingPagePaths } from "./src/seo/housing.ts";
import { getSiteConfig, isHousingSite, resolveSiteSlug } from "./sites/registry.ts";
import { renderHeadMeta } from "./src/seo/head.ts";

const VIRTUAL_SITE_CONFIG_ID = "virtual:site-config";
const RESOLVED_VIRTUAL_SITE_CONFIG_ID = `\0${VIRTUAL_SITE_CONFIG_ID}`;
const HEAD_START = "<!--SITE_HEAD_START-->";
const HEAD_END = "<!--SITE_HEAD_END-->";
const APP_START = "<!--SITE_APP_START-->";
const APP_END = "<!--SITE_APP_END-->";

function replaceBetweenMarkers(
	html: string,
	startMarker: string,
	endMarker: string,
	replacement: string,
): string {
	const startIdx = html.indexOf(startMarker);
	const endIdx = html.indexOf(endMarker);
	if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
		throw new Error(`Missing SSG markers ${startMarker}...${endMarker} in HTML template.`);
	}
	return html.slice(0, startIdx) + replacement + html.slice(endIdx + endMarker.length);
}

function stripSsgMarkers(html: string): string {
	return html
		.replaceAll(HEAD_START, "")
		.replaceAll(HEAD_END, "")
		.replaceAll(APP_START, "")
		.replaceAll(APP_END, "");
}

function smokeTestSiteSsgPlugin() {
	let activeMode: string | undefined;

	return {
		name: "smoke-test-site-ssg",
		configResolved(config: { mode?: string }) {
			activeMode = config.mode;
		},
		resolveId(id: string): string | null {
			if (id === VIRTUAL_SITE_CONFIG_ID) {
				return RESOLVED_VIRTUAL_SITE_CONFIG_ID;
			}
			return null;
		},
		load(id: string): string | null {
			if (id === RESOLVED_VIRTUAL_SITE_CONFIG_ID) {
				const slug = resolveSiteSlug(activeMode);
				const site = getSiteConfig(slug);
				return `export const siteConfig = ${JSON.stringify(site)};`;
			}
			return null;
		},
		transformIndexHtml(html: string): string {
			const slug = resolveSiteSlug(activeMode);
			const site = getSiteConfig(slug);
			const headHtml = renderHeadMeta(site);
			const appHtml = renderToString(createElement(SiteApp, { site, pathname: "/" }));
			return html
				.replace("<!--SITE_HEAD-->", `${HEAD_START}${headHtml}${HEAD_END}`)
				.replace("<!--SITE_APP-->", `${APP_START}${appHtml}${APP_END}`);
		},
		writeBundle(options: { dir?: string }) {
			if (!options.dir) {
				return;
			}
			const indexPath = join(options.dir, "index.html");
			if (!existsSync(indexPath)) {
				return;
			}

			const templateHtml = readFileSync(indexPath, "utf8");
			if (!templateHtml.includes(HEAD_START) || !templateHtml.includes(APP_START)) {
				return;
			}

			const slug = resolveSiteSlug(activeMode);
			const site = getSiteConfig(slug);

			if (isHousingSite(site)) {
				for (const path of housingPagePaths(site).filter((pagePath) => pagePath !== "/")) {
					const pageSlug = path.slice(1);
					const pageHead = renderHeadMeta(site, undefined, { pathname: path });
					const pageApp = renderToString(createElement(SiteApp, { site, pathname: path }));
					const withHead = replaceBetweenMarkers(templateHtml, HEAD_START, HEAD_END, pageHead);
					const pageHtml = replaceBetweenMarkers(withHead, APP_START, APP_END, pageApp);
					const outDir = join(options.dir, pageSlug);
					mkdirSync(outDir, { recursive: true });
					writeFileSync(join(outDir, "index.html"), pageHtml, "utf8");
				}
			} else {
				for (const page of site.servicePages ?? []) {
					const pageHead = renderHeadMeta(site, page);
					const pageApp = renderToString(
						createElement(SiteApp, { site, pathname: `/${page.slug}` }),
					);
					const withHead = replaceBetweenMarkers(templateHtml, HEAD_START, HEAD_END, pageHead);
					const pageHtml = replaceBetweenMarkers(withHead, APP_START, APP_END, pageApp);
					const outDir = join(options.dir, page.slug);
					mkdirSync(outDir, { recursive: true });
					writeFileSync(join(outDir, "index.html"), pageHtml, "utf8");
				}
			}

			const notFoundHead = renderHeadMeta(site, undefined, { notFound: true });
			const notFoundApp = renderToString(
				createElement(SiteApp, { site, pathname: "/page-not-found" }),
			);
			const notFoundHtml = replaceBetweenMarkers(
				replaceBetweenMarkers(templateHtml, HEAD_START, HEAD_END, notFoundHead),
				APP_START,
				APP_END,
				notFoundApp,
			);
			writeFileSync(join(options.dir, "404.html"), stripSsgMarkers(notFoundHtml), "utf8");

			writeFileSync(indexPath, stripSsgMarkers(templateHtml), "utf8");
		},
	};
}

export default defineConfig({
	plugins: [smokeTestSiteSsgPlugin(), cloudflare()],
	fmt: { useTabs: true },
	lint: {
		extends: [workersLint],
		env: workersLint.env,
		ignorePatterns: [...workersLint.ignorePatterns, "client/**", "shared/**"],
		options: { typeAware: true, typeCheck: true },
		overrides: [
			{
				// `import * as entrypoint` lets defineConfig infer the Worker's types.
				// cf only reads the entrypoint's path and doesn't load the module.
				files: ["cloudflare.config.ts"],
				rules: { "import/no-namespace": "off" },
			},
			{
				// Workers Logs captures console output from the Worker.
				files: ["src/**"],
				rules: {
					"no-console": ["error", { allow: ["log", "warn", "error"] }],
				},
			},
		],
	},
});
