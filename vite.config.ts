import workersLint from "@cloudflare/oxlint-config/vite-plus";
import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite-plus";
import { getSiteConfig, resolveSiteSlug } from "./sites/registry.ts";
import { renderHeadMeta, renderPageBody } from "./src/render/page.ts";

function smokeTestSiteHtmlPlugin() {
	let activeMode: string | undefined;

	return {
		name: "smoke-test-site-html",
		configResolved(config: { mode?: string }) {
			activeMode = config.mode;
		},
		transformIndexHtml(html: string): string {
			const slug = resolveSiteSlug(activeMode);
			const site = getSiteConfig(slug);
			return html
				.replace("<!--SITE_HEAD-->", renderHeadMeta(site))
				.replace("<!--SITE_BODY-->", renderPageBody(site));
		},
	};
}

export default defineConfig({
	plugins: [smokeTestSiteHtmlPlugin(), cloudflare()],
	fmt: { useTabs: true },
	lint: {
		extends: [workersLint],
		env: workersLint.env,
		ignorePatterns: [...workersLint.ignorePatterns, "client/**"],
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
