import "./styles.css";
import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { siteConfig } from "virtual:site-config";
import { LandingPage } from "../shared/ui/LandingPage.tsx";

const rootEl = document.getElementById("root");
if (rootEl) {
	hydrateRoot(
		rootEl,
		<StrictMode>
			<LandingPage site={siteConfig} />
		</StrictMode>,
	);
}
