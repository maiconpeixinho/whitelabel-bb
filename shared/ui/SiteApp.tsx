import { isHousingSite } from "../../sites/registry.ts";
import type { AnySiteConfig } from "../../sites/registry.ts";
import type { ServicePageConfig, SiteConfig } from "../../sites/schema.ts";
import { HousingSiteApp } from "./housing/HousingSiteApp.tsx";
import { LandingPage } from "./LandingPage.tsx";
import { NotFoundPage } from "./NotFoundPage.tsx";
import { ServiceDetailPage } from "./ServiceDetailPage.tsx";

export interface SiteAppProps {
	site: AnySiteConfig;
	pathname: string;
}

export function normalizeRoutePath(pathname: string): string {
	const cleaned = pathname.replace(/\/index\.html$/i, "").replace(/\/+$/, "");
	return cleaned || "/";
}

export function resolveServicePage(
	site: SiteConfig,
	pathname: string,
): ServicePageConfig | undefined {
	const normalized = normalizeRoutePath(pathname);
	if (normalized === "/") {
		return undefined;
	}
	const slug = normalized.replace(/^\/+/, "");
	return site.servicePages?.find((page) => page.slug === slug);
}

export function SiteApp({ site, pathname }: SiteAppProps) {
	if (isHousingSite(site)) {
		return <HousingSiteApp site={site} pathname={pathname} />;
	}
	const normalized = normalizeRoutePath(pathname);
	if (normalized === "/") {
		return <LandingPage site={site} />;
	}
	const servicePage = resolveServicePage(site, pathname);
	if (servicePage) {
		return <ServiceDetailPage site={site} page={servicePage} />;
	}
	return <NotFoundPage site={site} />;
}
