import { bindings, defineConfig } from "cf/config";
import { getSiteConfig, resolveSiteSlug } from "./sites/registry.ts";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const SHARED_D1_DATABASE_ID = "da65533d-76c8-4042-8410-8460fc12527e";
const SHARED_D1_DATABASE_NAME = "smoke-test-leads";

export default defineConfig(({ mode }) => {
	const slug = resolveSiteSlug(mode);
	const site = getSiteConfig(slug);

	return {
		worker: {
			name: site.workerName,
			compatibilityDate: "2026-12-17",
			entrypoint,
			assets: {
				runWorkerFirst: true,
				htmlHandling: "drop-trailing-slash",
				notFoundHandling: "404-page",
			},
			domains: site.customDomains?.length ? site.customDomains : undefined,
			observability: {
				enabled: true,
				logs: { enabled: true },
				traces: { enabled: false },
				issues: { enabled: true },
			},
			env: {
				ASSETS: bindings.assets(),
				DB: bindings.d1({
					id: SHARED_D1_DATABASE_ID,
					name: SHARED_D1_DATABASE_NAME,
				}),
				SITE_SLUG: bindings.text(site.slug),
				EMAIL: bindings.sendEmail(),
				LEAD_ALERT_TO: bindings.secret(),
				LEAD_ALERT_FROM: bindings.text("hello@qcjobsiterentals.com"),
			},
		},
	};
});
