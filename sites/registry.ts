import { cedarRapidsCrewLivingConfig } from "./cedarrapidscrewliving/site.config.ts";
import type { HousingSiteConfig } from "./housing-schema.ts";
import { qcJobsiteRentalsConfig } from "./qcjobsiterentals/site.config.ts";
import type { SiteConfig, SiteDeployConfig } from "./schema.ts";

export const DEFAULT_SITE_SLUG = "qcjobsiterentals";

export type AnySiteConfig = SiteConfig | HousingSiteConfig;

const QC_DEPLOY_DEFAULTS: SiteDeployConfig = {
	d1DatabaseId: "da65533d-76c8-4042-8410-8460fc12527e",
	d1DatabaseName: "smoke-test-leads",
	migrationsDir: "./migrations",
	leadAlertFrom: "hello@qcjobsiterentals.com",
	leadAlertFromName: "QC Jobsite Rentals",
};

/**
 * Add new sites here:
 * 1. Create `sites/<your-slug>/site.config.ts`
 * 2. Import and register it in `SITE_REGISTRY` below
 * 3. Deploy with `SITE_SLUG=<your-slug> npm run deploy`
 */
export const SITE_REGISTRY: Record<string, AnySiteConfig> = {
	[qcJobsiteRentalsConfig.slug]: qcJobsiteRentalsConfig,
	[cedarRapidsCrewLivingConfig.slug]: cedarRapidsCrewLivingConfig,
};

export function isHousingSite(site: AnySiteConfig): site is HousingSiteConfig {
	return "template" in site && site.template === "housing";
}

export function resolveSiteSlug(mode?: string): string {
	const runtimeProcess = (globalThis as { process?: { env?: Record<string, string | undefined> } })
		.process;
	const envSlug = runtimeProcess?.env?.SITE_SLUG?.trim();
	if (envSlug && envSlug in SITE_REGISTRY) {
		return envSlug;
	}
	if (mode && mode in SITE_REGISTRY) {
		return mode;
	}
	return DEFAULT_SITE_SLUG;
}

export function getSiteConfig(slug?: string): AnySiteConfig {
	const resolved = slug && slug in SITE_REGISTRY ? slug : DEFAULT_SITE_SLUG;
	return SITE_REGISTRY[resolved];
}

export function getEquipmentSiteConfig(slug = DEFAULT_SITE_SLUG): SiteConfig {
	const site = getSiteConfig(slug);
	if (isHousingSite(site)) {
		throw new Error(`Site ${slug} is not an equipment site.`);
	}
	return site;
}

export function getDeployConfig(site: AnySiteConfig): SiteDeployConfig {
	if (isHousingSite(site)) {
		return site.deploy;
	}
	return site.deploy ?? QC_DEPLOY_DEFAULTS;
}
