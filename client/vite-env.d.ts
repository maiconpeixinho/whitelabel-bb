declare module "*.css";

declare module "virtual:site-config" {
	import type { SiteConfig } from "../sites/schema.ts";
	export const siteConfig: SiteConfig;
}
