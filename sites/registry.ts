import { qcJobsiteRentalsConfig } from "./qcjobsiterentals/site.config.ts";
import type { SiteConfig } from "./schema.ts";

export const DEFAULT_SITE_SLUG = "qcjobsiterentals";

/**
 * Add new smoke-test product sites here:
 * 1. Create `sites/<your-slug>/site.config.ts`
 * 2. Import and register it in `SITE_REGISTRY` below
 * 3. Deploy with `SITE_SLUG=<your-slug> npm run deploy`
 */
export const SITE_REGISTRY: Record<string, SiteConfig> = {
	[qcJobsiteRentalsConfig.slug]: qcJobsiteRentalsConfig,
};

export function resolveSiteSlug(mode?: string): string {
	const envSlug = typeof process !== "undefined" ? process.env.SITE_SLUG?.trim() : undefined;
	if (envSlug && envSlug in SITE_REGISTRY) {
		return envSlug;
	}
	if (mode && mode in SITE_REGISTRY) {
		return mode;
	}
	return DEFAULT_SITE_SLUG;
}

export function getSiteConfig(slug?: string): SiteConfig {
	const resolved = slug && slug in SITE_REGISTRY ? slug : DEFAULT_SITE_SLUG;
	return SITE_REGISTRY[resolved];
}
