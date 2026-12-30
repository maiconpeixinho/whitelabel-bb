import { bindings, defineConfig } from "cf/config";
import { getDeployConfig, getSiteConfig, resolveSiteSlug } from "./sites/registry.ts";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig(({ mode }) => {
	const slug = resolveSiteSlug(mode);
	const site = getSiteConfig(slug);
	const deploy = getDeployConfig(site);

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
					id: deploy.d1DatabaseId,
					name: deploy.d1DatabaseName,
				}),
				SITE_SLUG: bindings.text(site.slug),
				EMAIL: bindings.sendEmail(),
				LEAD_ALERT_TO: bindings.secret(),
				LEAD_ALERT_FROM: bindings.text(deploy.leadAlertFrom),
			},
		},
	};
});
