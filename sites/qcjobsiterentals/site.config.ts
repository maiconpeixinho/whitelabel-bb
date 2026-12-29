import type { SiteConfig } from "../schema.ts";

/**
 * QC Jobsite Rentals — Smoke-test landing page configuration.
 *
 * Swap brand name, service region, contact email, domain, or analytics IDs
 * in this single file and redeploy with `npm run deploy`.
 */
export const qcJobsiteRentalsConfig: SiteConfig = {
	slug: "qcjobsiterentals",
	workerName: "qcjobsiterentals",
	primaryDomain: "qcjobsiterentals.com",
	customDomains: ["qcjobsiterentals.com", "www.qcjobsiterentals.com"],
	lastModified: "2026-12-28",

	brand: {
		name: "QC Jobsite Rentals",
		shortMark: "QC",
		tagline: "Commercial Perimeter, Ground Access & Jobsite Lighting",
		regionLabel: "Commercial & Civil Fleet Dispatch",
		contactEmail: "hello@qcjobsiterentals.com",
		responseSla: "Same-day quote turnaround",
		logo: {
			src: "/brands/qcjobsiterentals/logo.png",
			webpSrc: "/brands/qcjobsiterentals/logo.webp",
			lightSrc: "/brands/qcjobsiterentals/logo-light.png",
			alt: "QC Jobsite Rentals",
			width: 680,
			height: 236,
		},
		favicon: {
			pngSrc: "/brands/qcjobsiterentals/favicon.png",
			appleTouchIconSrc: "/brands/qcjobsiterentals/apple-touch-icon.png",
		},
	},

	theme: {
		accent: "#fb6405",
		accentHover: "#e05500",
		accentInk: "#ffffff",
		accentOnLight: "#c2410c",
		surfaceDark: "#021e49",
		surfaceDarkElevated: "#08295c",
	},

	seo: {
		title: "QC Jobsite Rentals | Temporary Fencing, Ground Protection Mats & Light Towers",
		description:
			"Jobsite-ready rentals for contractors, civil crews, utilities, and outdoor events. Galvanized temporary fencing, heavy-duty HDPE ground protection mats, and towable 30ft LED light towers with turnkey delivery and pickup.",
		ogTitle: "QC Jobsite Rentals — Temporary Fencing, Ground Protection Mats & Light Towers",
		ogDescription:
			"Fast jobsite dispatch for galvanized chain-link fence panels, 4×8 HDPE traction mats, and 30ft towable LED light towers. Request fleet rates and availability.",
		ogImagePath: "https://qcjobsiterentals.com/og-image.png",
		canonicalUrl: "https://qcjobsiterentals.com",
	},

	analytics: {
		posthogKey: "",
		posthogHost: "https://us.i.posthog.com",
		clarityId: "",
	},

	hero: {
		eyebrow: "COMMERCIAL & CIVIL JOBSITE RENTALS · RAPID DISPATCH",
		headline: "Temporary Fencing, Ground Protection Mats & Light Towers — Delivered Ready to Work.",
		subheadline:
			"One dispatch call covers perimeter security, heavy equipment ground access, and dusk-to-dawn site illumination. Built for GCs, civil contractors, utilities, and event operations.",
		emailPlaceholder: "Enter your work email (e.g. pm@company.com)",
		ctaLabel: "Get Rates & Availability",
		microcopy:
			"Zero spam. Receive current weekly & monthly fleet availability and direct dispatch scheduling.",
		metrics: [
			{ value: "24–48 hr", label: "Standard Jobsite Dispatch" },
			{ value: "Turnkey", label: "Delivery, Setup & Teardown" },
			{ value: "Weekly / Mo", label: "Flexible Rental Extensions" },
			{ value: "1 Invoice", label: "Fence + Mats + Lighting" },
		],
		readinessCard: {
			title: "Fleet Dispatch Snapshot",
			subtitle: "Commercial-grade inventory bundled for single-drop mobilization",
			rows: [
				{
					label: "Temp Chain-Link Panels",
					value: "6'×12' & 8'×10' Galvanized",
					status: "In Stock",
				},
				{
					label: "HDPE Ground Mats",
					value: "4'×8' × 0.5\" · 80–120 Ton*",
					status: "In Stock",
				},
				{
					label: "Towable Light Towers",
					value: "30' LED Mast · 150k+ lm",
					status: "In Stock",
				},
				{
					label: "Gates & Privacy Screen",
					value: "12'–24' Swing/Roll · 90% HDPE",
					status: "Ready",
				},
			],
			footerNote:
				"*Static load rating depends on subgrade soil conditions. COI & W-9 supplied on request.",
		},
	},

	signupFollowUp: {
		confirmedTitle: "You're on the priority dispatch list.",
		confirmedSubtitle:
			"We saved your email and will send current fleet rates & availability shortly.",
		chipsPrompt: "Optional — what do you rent most? (1-click to prioritize your quote)",
		chips: ["Temporary Fencing", "Ground Protection Mats", "Light Towers", "Full Site Package"],
		notePlaceholder:
			"Optional: City/ZIP, rough quantity, or target start date (e.g. 400 lf fence next month)",
		saveLabel: "Save details",
		savedMessage: "Details saved — we'll tailor rates to your project.",
	},

	equipmentSection: {
		eyebrow: "CORE RENTAL FLEET",
		heading: "Three Jobsite Essentials. One Coordinated Drop.",
		subheading:
			"Skip juggling three separate rental yards and three delivery fees. Rent individual items or bundle perimeter, ground access, and lighting on one mobilization.",
		items: [
			{
				id: "temporary-fencing",
				category: "Perimeter Security",
				name: "Temporary Chain-Link Fencing",
				icon: "fencing",
				summary:
					"Hot-dip galvanized steel panels engineered for rapid perimeter deployment across active commercial builds, utility work, and public venues.",
				specs: [
					{
						label: "Panel Sizes",
						value: "6' × 12' standard & 8' × 10' high-security",
					},
					{
						label: "Construction",
						value: '11.5-ga galvanized wire · 1-3/8" OD tube frame',
					},
					{
						label: "Mounting",
						value: "Weighted stands + sandbags or driven posts",
					},
					{
						label: "Accessories",
						value: "12'–24' drive gates, man gates, 85–90% privacy screen",
					},
				],
				idealFor: [
					"Commercial builds",
					"Utility & trenching",
					"Demolition zones",
					"Festivals & crowd control",
				],
				availabilityTag: "100 lf to 10,000+ lf runs",
			},
			{
				id: "ground-protection-mats",
				category: "Equipment & Turf Access",
				name: "HDPE Ground Protection Mats",
				icon: "mats",
				summary:
					"Interlocking high-density polyethylene traction mats that create instant temporary roadways and staging pads over mud, soft soil, or finished turf.",
				specs: [
					{
						label: "Mat Dimensions",
						value: "4' × 8' × 0.5\" · ~86 lbs (2-person deployable)",
					},
					{
						label: "Load Rating",
						value: "Up to 80–120 tons static (subgrade-dependent)",
					},
					{
						label: "Surface Tread",
						value: "Dual-sided aggressive cleat & pedestrian diamond",
					},
					{
						label: "Linking System",
						value: "2-way & 4-way steel/HDPE turn-a-link connectors",
					},
				],
				idealFor: [
					"Skid steers & lifts",
					"Finished turf & parks",
					"Muddy staging pads",
					"Utility easements",
				],
				availabilityTag: "Single pallets to truckloads",
			},
			{
				id: "light-towers",
				category: "Dusk-to-Dawn Illumination",
				name: "Towable LED & Hybrid Light Towers",
				icon: "light-tower",
				summary:
					"Vertical-mast towable light towers built for night paving, emergency restoration, security compounds, and extended winter shifts.",
				specs: [
					{
						label: "Mast & Reach",
						value: "30' galvanized vertical mast · 355° rotation",
					},
					{
						label: "Output",
						value: "4 × 320W–350W LED fixtures · 150,000+ lumens",
					},
					{
						label: "Power Options",
						value: "Tier 4F diesel & quiet hybrid-battery (150–200+ hr)",
					},
					{
						label: "Controls",
						value: "Dusk-to-dawn photocell · DOT road-towable trailer",
					},
				],
				idealFor: [
					"Night highway & paving",
					"Emergency utility ops",
					"Jobsite security",
					"Evening events & parking",
				],
				availabilityTag: "Single units or multi-tower fleets",
			},
		],
	},

	workflowSection: {
		eyebrow: "HOW DISPATCH WORKS",
		heading: "From Scope to Secured Jobsite in 3 Steps.",
		subheading:
			"Built around real superintendent and PM schedules—no bloated portal hoops or surprise demobilization charges.",
		steps: [
			{
				number: "01",
				title: "Send Scope & Location",
				description:
					"Tell us your site city/ZIP, rough linear feet of fencing, mat count, or light towers needed, and your target drop window.",
				detail: "Clear itemized weekly & monthly quote—no hidden yard fees.",
			},
			{
				number: "02",
				title: "Scheduled Delivery & Turnkey Setup",
				description:
					"Our crew delivers directly to your gate, sets fence runs and gates, links ground mat roads, and positions light towers to plan.",
				detail: "Coordinated single-window mobilization keeps crews moving.",
			},
			{
				number: "03",
				title: "Flexible Extensions & Clean Pickup",
				description:
					"Schedules slip—extend week-to-week with zero drama. When the job wraps, one message triggers fast teardown and haul-away.",
				detail: "Site left clear and documented for closeout.",
			},
		],
	},

	industriesSection: {
		eyebrow: "WHO WE SUPPORT",
		heading: "Built for Active Sites That Can't Wait on Equipment.",
		subheading:
			"Whether you are mobilizing a 6-month commercial project or responding to a 2 AM utility outage, our fleet is staged for fast turnarounds.",
		items: [
			{
				title: "General & Commercial Contractors",
				description:
					"Full-perimeter chain-link fencing with privacy screen, vehicular gates, and laydown yard lighting from groundbreaking to punch list.",
				typicalPackage: "400–2,000 lf fence + 2 drive gates + 2 LED towers",
			},
			{
				title: "Civil, Paving & Heavy Highway",
				description:
					"High-output 30ft LED light towers for night shifts plus HDPE mat pads for staging excavators, boom lifts, and work-zone access.",
				typicalPackage: "4–8 LED towers + 40–100 HDPE mats",
			},
			{
				title: "Utilities, Telecom & Energy",
				description:
					"Rapid right-of-way ground protection across residential lawns and wet easements alongside secure work-zone perimeter panels.",
				typicalPackage: "30–120 HDPE mats + trench perimeter panels",
			},
			{
				title: "Outdoor Events, Venues & Festivals",
				description:
					"Clean panel runs with windscreens, turf-safe vehicle access lanes for load-in trucks, and quiet hybrid lighting for parking and egress.",
				typicalPackage: "600+ lf fence + turf access mats + hybrid towers",
			},
			{
				title: "Emergency & Storm Restoration",
				description:
					"Priority mobilization of light towers, hazard perimeter fencing, and mud-access mats for staging areas and debris operations.",
				typicalPackage: "Rapid-drop tower & mat bundle",
			},
			{
				title: "Municipal & Public Works",
				description:
					"Park renovations, water/sewer upgrades, and campus projects requiring turf preservation, OSHA-ready barriers, and documented billing.",
				typicalPackage: "Turf mats + screened panels + COI included",
			},
		],
	},

	faqSection: {
		eyebrow: "PRACTICAL DETAILS",
		heading: "Frequently Asked Questions",
		items: [
			{
				question: "How fast can you deliver to an active jobsite?",
				answer:
					"Standard dispatches are scheduled within 24–48 hours of confirmation. For urgent utility or storm mobilization, note your required drop window after submitting your email and we will confirm earliest truck availability.",
			},
			{
				question: "What are your minimum rental terms and billing cycles?",
				answer:
					"Light towers and ground protection mats are available on weekly and 28-day monthly cycles. Temporary fencing is typically quoted on a 28-day initial minimum (including setup/teardown) with prorated extensions thereafter.",
			},
			{
				question: "Do you handle installation, sandbagging, and teardown?",
				answer:
					"Yes. Turnkey delivery, panel installation, weighted bases/sandbags (or driven posts), gate hanging, mat placement/linking, and final haul-away can all be included on one itemized line.",
			},
			{
				question: "Will HDPE ground protection mats protect finished lawns and pavers?",
				answer:
					"HDPE mats distribute wheel and track loads across a 32 sq. ft. footprint to prevent rutting on turf, landscaping, and soft soil. Actual load capacity depends on underlying soil moisture and subgrade firmness.",
			},
			{
				question: "What power options are available for light towers?",
				answer:
					"We quote Tier 4 Final diesel LED towers (long 150–200+ hour runtimes with dusk-to-dawn photocells) as well as low-noise hybrid-battery LED towers for residential areas, campuses, and evening events.",
			},
			{
				question: "Do you provide COIs, W-9s, and commercial Net-30 terms?",
				answer:
					"Yes. Certificates of Insurance (COI), W-9 documentation, and commercial account onboarding are available for qualifying contractors, municipalities, and event producers.",
			},
		],
	},

	footerCta: {
		eyebrow: "CHECK AVAILABILITY NOW",
		heading: "Need Fencing, Mats, or Light Towers on Your Next Job?",
		subheading:
			"Drop your email to get current weekly & monthly fleet rates and priority dispatch scheduling.",
		ctaLabel: "Request Rate Sheet",
	},

	legal: {
		privacy: {
			title: "Privacy Policy",
			effectiveDate: "December 28, 2026",
			sections: [
				{
					heading: "Information We Collect",
					body: "When you request fleet rates or availability on QC Jobsite Rentals (qcjobsiterentals.com), we collect your email address and any optional equipment preferences or project notes you choose to provide. We also record basic request attribution (such as UTM campaign parameters, referring page, and approximate region/city) to understand demand by service area.",
				},
				{
					heading: "How We Use Your Information",
					body: "We use your information solely to respond with equipment rental availability, rate sheets, and launch updates for your service area. We never sell or rent your email address to third-party data brokers.",
				},
				{
					heading: "Data Retention & Removal",
					body: "You may request deletion of your contact information at any time by emailing hello@qcjobsiterentals.com. We remove records promptly upon request.",
				},
			],
		},
		terms: {
			title: "Terms of Service",
			effectiveDate: "December 28, 2026",
			sections: [
				{
					heading: "Informational Estimates",
					body: "Equipment specifications, load ratings, and availability listed on qcjobsiterentals.com are for planning and quote-request purposes. Final rental pricing, delivery scheduling, and site-specific requirements are confirmed in a written rental agreement.",
				},
				{
					heading: "Site Conditions & Safety",
					body: "Ground protection mat load capacities depend on underlying soil and subgrade conditions. Customers are responsible for underground utility locates (811) prior to driven fence post installation and for site access clearance during delivery and pickup.",
				},
				{
					heading: "Limitation of Liability",
					body: "Use of this website does not create an equipment reservation or binding contract until confirmed in writing by QC Jobsite Rentals.",
				},
			],
		},
	},
};
