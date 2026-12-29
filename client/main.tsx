import "./styles.css";
import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { siteConfig } from "virtual:site-config";
import { SiteApp } from "../shared/ui/SiteApp.tsx";

const rootEl = document.getElementById("root");
if (rootEl) {
	hydrateRoot(
		rootEl,
		<StrictMode>
			<SiteApp site={siteConfig} pathname={window.location.pathname} />
		</StrictMode>,
	);
}
