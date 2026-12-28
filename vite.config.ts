import workersLint from "@cloudflare/oxlint-config/vite-plus";
import { cloudflare } from "@cloudflare/vite-plugin";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { defineConfig } from "vite-plus";
import { LandingPage } from "./shared/ui/LandingPage.tsx";
import { getSiteConfig, resolveSiteSlug } from "./sites/registry.ts";
import { renderHeadMeta } from "./src/seo/head.ts";

const VIRTUAL_SITE_CONFIG_ID = "virtual:site-config";
const RESOLVED_VIRTUAL_SITE_CONFIG_ID = `\0${VIRTUAL_SITE_CONFIG_ID}`;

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
			const appHtml = renderToString(createElement(LandingPage, { site }));
			return html.replace("<!--SITE_HEAD-->", headHtml).replace("<!--SITE_APP-->", appHtml);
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
