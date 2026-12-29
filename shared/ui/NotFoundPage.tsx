import { useState } from "react";
import type { SiteConfig } from "../../sites/schema.ts";
import { LegalModal, SiteFooter, SiteHeader } from "./SiteChrome.tsx";

export interface NotFoundPageProps {
	site: SiteConfig;
}

export function NotFoundPage({ site }: NotFoundPageProps) {
	const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(null);
	const pages = site.servicePages ?? [];

	return (
		<>
			<a className="skip-link" href="#main-content">
				Skip to content
			</a>

			<SiteHeader
				site={site}
				onCtaClick={() => {
					window.location.href = "/#top-signup";
				}}
			/>

			<main id="main-content" className="not-found-main">
				<section className="section">
					<div className="container not-found-inner">
						<p className="section-eyebrow">404</p>
						<h1>{site.notFound.heading}</h1>
						<p className="section-sub">{site.notFound.body}</p>
						<div className="not-found-links">
							<a href="/" className="btn-primary">
								Back to homepage
							</a>
							{pages.map((page) => (
								<a key={page.slug} href={`/${page.slug}`} className="not-found-card">
									<strong>{page.navLabel}</strong>
									<span>{page.seo.description}</span>
								</a>
							))}
						</div>
					</div>
				</section>
			</main>

			<SiteFooter site={site} onOpenModal={setActiveModal} />

			<LegalModal
				id="privacy"
				doc={site.legal.privacy}
				isOpen={activeModal === "privacy"}
				onClose={() => setActiveModal(null)}
			/>
			<LegalModal
				id="terms"
				doc={site.legal.terms}
				isOpen={activeModal === "terms"}
				onClose={() => setActiveModal(null)}
			/>
		</>
	);
}
