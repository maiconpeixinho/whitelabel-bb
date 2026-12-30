declare module "*.css";

declare module "virtual:site-config" {
	import type { AnySiteConfig } from "../sites/registry.ts";
	export const siteConfig: AnySiteConfig;
}
