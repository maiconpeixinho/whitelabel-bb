import type { SiteConfig } from "../schema.ts";

/**
 * QC Jobsite Rentals — Quad Cities (IA/IL) smoke-test site configuration.
 *
 * Swap brand name, service region, contact email, domain, service pages,
 * or analytics IDs in this single file and redeploy with `npm run deploy`.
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
		tagline: "Quad Cities Temporary Fencing, Ground Protection Mats & Light Towers",
		regionLabel: "Quad Cities (IA/IL) Fleet Dispatch",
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
		title: "QC Jobsite Rentals | Quad Cities Temporary Fencing, Ground Mats & Light Towers (IA/IL)",
		description:
			"Quad Cities commercial jobsite rentals serving Davenport, Bettendorf, Moline, Rock Island, and East Moline (IA/IL). Galvanized temporary fencing, 4×8 HDPE ground protection mats, and towable 30ft LED light towers with turnkey delivery and pickup.",
		ogTitle:
			"QC Jobsite Rentals — Quad Cities Temporary Fencing, Ground Protection Mats & Light Towers",
		ogDescription:
			"Fast IA/IL dispatch across Davenport, Bettendorf, Moline, Rock Island, and East Moline for galvanized fence panels, HDPE traction mats, and 30ft LED light towers.",
		ogImagePath: "https://qcjobsiterentals.com/og-image.png",
		canonicalUrl: "https://qcjobsiterentals.com",
	},

	serviceArea: {
		regionName: "Quad Cities",
		shortLabel: "Quad Cities (IA/IL)",
		states: ["IA", "IL"],
		counties: ["Scott County, IA", "Rock Island County, IL"],
		pageSlug: "quad-cities-service-area",
		dispatchSummary:
			"Single-drop commercial fleet dispatch across both sides of the Mississippi River—serving Iowa and Illinois jobsites in Scott County and Rock Island County within 24–48 hours.",
		coreCities: [
			{
				name: "Davenport",
				state: "IA",
				role: "Commercial, Industrial & Riverfront Builds",
				highlights:
					"Eastern Iowa Industrial Center, I-80/US-61 corridors, downtown commercial sites, and riverfront venues.",
			},
			{
				name: "Bettendorf",
				state: "IA",
				role: "Commercial Corridors & Municipal Projects",
				highlights:
					"I-74 corridor, Middle Road / 53rd Ave commercial builds, sports complexes, and park turf-access work.",
			},
			{
				name: "Moline",
				state: "IL",
				role: "Manufacturing, Commercial & Airport Logistics",
				highlights:
					"John Deere Road (IL-5), Quad Cities International Airport vicinity, riverfront redevelopment, and civil projects.",
			},
			{
				name: "Rock Island",
				state: "IL",
				role: "Civil, Utility & Public Works Operations",
				highlights:
					"Industrial west-end facilities, municipal water/sewer upgrades, campus construction, and utility easements.",
			},
			{
				name: "East Moline",
				state: "IL",
				role: "Heavy Industrial & Riverfront Development",
				highlights:
					"IL-92 industrial sites, Bend/riverfront builds, warehouse staging yards, and night utility restoration.",
			},
		],
		corridors: [
			"I-74 Bridge & Quad Cities Corridor",
			"I-80 & Eastern Iowa Industrial Center",
			"I-280 & US-61 Beltway",
			"IL-5 (John Deere Rd) & IL-92",
			"Eldridge, Silvis, Milan, Coal Valley & LeClaire",
		],
	},

	analytics: {
		posthogKey: "",
		posthogHost: "https://us.i.posthog.com",
		clarityId: "",
	},

	hero: {
		eyebrow: "QUAD CITIES (IA/IL) JOBSITE RENTALS · 24–48 HR DISPATCH",
		headline: "Temporary Fencing, Ground Protection Mats & Light Towers — Delivered Ready to Work.",
		subheadline:
			"Serving Davenport, Bettendorf, Moline, Rock Island, and East Moline. One coordinated dispatch covers perimeter security, heavy equipment ground access, and dusk-to-dawn lighting.",
		emailPlaceholder: "Enter your work email (e.g. pm@company.com)",
		ctaLabel: "Get Rates & Availability",
		microcopy:
			"Zero spam. Receive current Quad Cities weekly & monthly fleet availability and direct dispatch scheduling.",
		metrics: [
			{ value: "24–48 hr", label: "Quad Cities IA/IL Dispatch" },
			{ value: "Turnkey", label: "Delivery, Setup & Teardown" },
			{ value: "Weekly / Mo", label: "Flexible Rental Extensions" },
			{ value: "1 Invoice", label: "Fence + Mats + Lighting" },
		],
		readinessCard: {
			title: "Quad Cities Fleet Dispatch Snapshot",
			subtitle: "Commercial inventory staged for single-drop IA/IL mobilization",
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
			"We saved your email and will send current Quad Cities fleet rates & availability shortly.",
		chipsPrompt: "Optional — what do you rent most? (1-click to prioritize your quote)",
		chips: ["Temporary Fencing", "Ground Protection Mats", "Light Towers", "Full Site Package"],
		notePlaceholder:
			"Optional: Quad Cities location/ZIP, rough quantity, or target drop date (e.g. 600 lf fence in Davenport)",
		saveLabel: "Save details",
		savedMessage: "Details saved — we'll tailor rates to your project.",
	},

	equipmentSection: {
		eyebrow: "CORE RENTAL FLEET",
		heading: "Three Jobsite Essentials. One Coordinated Drop.",
		subheading:
			"Skip juggling three separate rental yards and three delivery fees across Iowa and Illinois. Rent individual items or bundle perimeter, ground access, and lighting on one mobilization.",
		items: [
			{
				id: "temporary-fencing",
				pageSlug: "temporary-fencing-rental",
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
				pageSlug: "ground-protection-mats-rental",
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
				pageSlug: "light-tower-rental",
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
			"Built around real Quad Cities superintendent and PM schedules—no bloated portal hoops or surprise demobilization charges.",
		steps: [
			{
				number: "01",
				title: "Send Scope & Location",
				description:
					"Tell us your Quad Cities jobsite address or ZIP, rough linear feet of fencing, mat count, or light towers needed, and your target drop window.",
				detail: "Clear itemized weekly & monthly quote—no hidden yard fees.",
			},
			{
				number: "02",
				title: "Scheduled Delivery & Turnkey Setup",
				description:
					"Our crew delivers directly to your gate across IA and IL, sets fence runs and gates, links ground mat roads, and positions light towers to plan.",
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
			"Whether you are mobilizing a 6-month commercial project in Davenport or responding to a 2 AM utility outage in Moline, our fleet is staged for fast turnarounds.",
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
				question: "How fast can you deliver to an active Quad Cities jobsite?",
				answer:
					"Standard dispatches across Davenport, Bettendorf, Moline, Rock Island, and East Moline are scheduled within 24–48 hours of confirmation. For urgent utility or storm mobilization, note your required drop window after submitting your email and we will confirm earliest truck availability.",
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
					"Yes. Certificates of Insurance (COI), W-9 documentation, and commercial account onboarding are available for qualifying contractors, municipalities, and event producers across Iowa and Illinois.",
			},
		],
	},

	servicePages: [
		{
			slug: "temporary-fencing-rental",
			kind: "equipment",
			navLabel: "Temporary Fencing",
			icon: "fencing",
			defaultEquipmentInterest: "Temporary Fencing",
			seo: {
				title: "Temporary Fencing Rental in the Quad Cities (IA/IL) | QC Jobsite Rentals",
				description:
					"Rent 6'×12' and 8'×10' galvanized temporary chain-link fence panels, vehicular gates, and 90% privacy screen across Davenport, Bettendorf, Moline, Rock Island, and East Moline. Turnkey 24–48 hr setup & teardown.",
				ogTitle:
					"Temporary Fencing Rental — Quad Cities (Davenport, Bettendorf, Moline, Rock Island)",
				ogDescription:
					"Turnkey 6'×12' & 8'×10' galvanized temp fence panels, drive gates, weighted sandbag stands, and privacy screens delivered across IA/IL.",
			},
			hero: {
				eyebrow: "QUAD CITIES TEMPORARY FENCING RENTAL · IA / IL",
				headline: "Temporary Chain-Link Fencing Rental in the Quad Cities.",
				answerSummary:
					"QC Jobsite Rentals delivers, installs, and removes hot-dip galvanized 6'×12' and 8'×10' temporary chain-link fence panels across Davenport, Bettendorf, Moline, Rock Island, and East Moline within 24–48 hours—complete with weighted bases, sandbags, drive gates, and 85–90% HDPE privacy screen.",
				ctaLabel: "Get Temp Fence Rates",
				highlights: [
					{ value: "6'×12' / 8'×10'", label: "Galvanized Steel Panels" },
					{ value: "100–10,000+ lf", label: "Commercial Run Capacity" },
					{ value: "24–48 hr", label: "Quad Cities Setup" },
					{ value: "Turnkey", label: "Delivery, Sandbags & Pickup" },
				],
			},
			specsSection: {
				eyebrow: "PANEL & GATE SPECIFICATIONS",
				heading: "Commercial-Grade Galvanized Perimeter Hardware.",
				subheading:
					"Built to hold up through Midwest wind gusts, multi-month commercial builds, and repeated contractor gate traffic.",
				rows: [
					{
						label: "Standard Panel Size",
						value: "6' high × 12' wide (11.5-ga galvanized chain-link mesh)",
						note: "Primary spec for commercial construction, utility staging, and event perimeters.",
					},
					{
						label: "High-Security Panel Size",
						value: "8' high × 10' wide welded galvanized tube frame",
						note: "Recommended for laydown yards, demolition sites, and high-value material compounds.",
					},
					{
						label: "Frame Tubing",
						value: '1-3/8" OD hot-dip galvanized steel tube with welded corners',
						note: "Clamped top-to-bottom with heavy galvanized saddle clamps for continuous rigidity.",
					},
					{
						label: "Base & Stabilization Options",
						value: "Flat steel panel stands + 35–40 lb sandbags, or driven posts",
						note: "Non-penetrating stands protect asphalt and concrete; driven posts available after 811 locates.",
					},
					{
						label: "Vehicular & Pedestrian Gates",
						value: "12'–24' double-swing or rolling drive gates · 4' man gates",
						note: "Lockable slide latches sized for semi-trucks, concrete mixers, and crew entry.",
					},
					{
						label: "Privacy & Wind Screening",
						value: "85%–90% knitted HDPE privacy windscreen (zip-tied to frame)",
						note: "Blocks sightlines and contains dust; paired with wind-bracing stands on exposed runs.",
					},
				],
			},
			useCasesSection: {
				eyebrow: "SIZING & TYPICAL DEPLOYMENTS",
				heading: "Right-Sized Fence Packages for Quad Cities Sites.",
				subheading:
					"Order a compact utility enclosure or secure a multi-acre commercial build with one itemized quote.",
				items: [
					{
						title: "Commercial Ground-Up & Tenant Builds",
						description:
							"Full site perimeter with double-swing semi access gate, dedicated crew man gate, and 90% privacy screen along public roads.",
						typicalOrder: "400–1,800 lf + 20' drive gate + privacy screen",
					},
					{
						title: "Utility, Trenching & Municipal Work",
						description:
							"Fast non-penetrating weighted panel runs around active excavations, water main repairs, and streetscape zones.",
						typicalOrder: "120–500 lf on weighted stands + sandbags",
					},
					{
						title: "Riverfront Festivals, Venues & Crowd Control",
						description:
							"Clean, straight galvanized perimeter lines with controlled ingress/egress gates for Davenport, Moline, and Bettendorf events.",
						typicalOrder: "600–3,000+ lf + man gates + weekend teardown",
					},
				],
			},
			localDispatchSection: {
				eyebrow: "QUAD CITIES DELIVERY & TEARDOWN",
				heading: "Turnkey Installation Across Iowa & Illinois.",
				body: "Our dispatch crews mobilize across both Scott County (IA) and Rock Island County (IL) without splitting your order across multiple yards. One crew drops panels, connects saddle clamps, sets sandbags, hangs gates, and returns on schedule for clean haul-away.",
				bullets: [
					"Direct dispatch to Davenport, Bettendorf, Moline, Rock Island, East Moline, Eldridge, Silvis, and Milan.",
					"28-day initial rental billing with simple prorated weekly or monthly extensions when schedules shift.",
					"Bundle temporary fencing with HDPE ground mats or 30ft LED light towers on a single truck drop.",
				],
			},
			faqs: [
				{
					question: "How is temporary fencing priced in the Quad Cities?",
					answer:
						"Temporary fencing is quoted per linear foot on an initial 28-day rental minimum that includes delivery, installation, weighted bases/sandbags, and final teardown. Extensions beyond the first 28 days are billed at a lower recurring rate.",
				},
				{
					question: "Do I need 811 utility locates for temporary chain-link fence panels?",
					answer:
						"No locates are needed for standard above-ground panel stands with sandbags, which makes them ideal over paved lots and active utility corridors. If your site requires in-ground driven posts, Iowa One Call / JULIE (811) locates must be marked prior to install.",
				},
				{
					question: "Can you install privacy screen on windy Quad Cities jobsites?",
					answer:
						"Yes. We supply 85–90% knitted HDPE windscreen that allows controlled airflow and pair screened runs with extra sandbag weighting and angled wind braces where needed.",
				},
				{
					question: "How quickly can you relocate or pick up panels when a phase finishes?",
					answer:
						"Send us a quick email with your target date and we schedule mid-project fence shifts or full teardown and haul-away within 24–48 hours.",
				},
			],
			llmsSummary:
				"6'×12' and 8'×10' galvanized temporary chain-link fence panels, 12'–24' drive gates, weighted stands/sandbags, and 90% privacy screen with 24–48 hr turnkey setup and teardown across the Quad Cities (IA/IL).",
		},
		{
			slug: "ground-protection-mats-rental",
			kind: "equipment",
			navLabel: "Ground Protection Mats",
			icon: "mats",
			defaultEquipmentInterest: "Ground Protection Mats",
			seo: {
				title: "HDPE Ground Protection Mat Rental in the Quad Cities (IA/IL) | QC Jobsite Rentals",
				description:
					"Rent interlocking 4'×8'×0.5\" heavy-duty HDPE ground protection mats (up to 80–120 ton static rating*) across Davenport, Bettendorf, Moline, Rock Island, and East Moline. Prevent rutting on turf, mud, and easements.",
				ogTitle: "HDPE Ground Protection Mat Rental — Quad Cities (IA/IL)",
				ogDescription:
					"4'×8' interlocking HDPE traction roadways and equipment staging pads delivered across Davenport, Bettendorf, Moline, Rock Island, and East Moline.",
			},
			hero: {
				eyebrow: "QUAD CITIES GROUND PROTECTION MAT RENTAL · IA / IL",
				headline: "Heavy-Duty HDPE Ground Protection Mats for Quad Cities Jobsites.",
				answerSummary:
					"QC Jobsite Rentals supplies 4'×8'×0.5\" interlocking HDPE ground protection mats (~86 lbs each, up to 80–120 ton static load depending on subgrade) across Davenport, Bettendorf, Moline, Rock Island, and East Moline—giving cranes, skid steers, boom lifts, and utility trucks instant temporary roadways over mud or finished turf.",
				ctaLabel: "Get Ground Mat Rates",
				highlights: [
					{ value: "4' × 8' × 0.5\"", label: "32 sq. ft. Per Mat" },
					{ value: "80–120 Ton*", label: "Static Load Rating" },
					{ value: "~86 lbs", label: "2-Person Deployable" },
					{ value: "Pallet–Truck", label: "Flexible Order Scale" },
				],
			},
			specsSection: {
				eyebrow: "HDPE MAT TECHNICAL SPECIFICATIONS",
				heading: "Engineered Traction Over Mud, Clay & Finished Turf.",
				subheading:
					"Virgin/recycled high-density polyethylene mats flex with uneven ground without splintering, rotting, or soaking up water like plywood.",
				rows: [
					{
						label: "Dimensions & Footprint",
						value: "4' × 8' × 0.5\" solid HDPE sheet (32 sq. ft. coverage per mat)",
						note: "Eight mats laid side-by-side create an 8' wide × 32' long single-lane equipment roadway.",
					},
					{
						label: "Unit Weight & Handling",
						value: "~86 lbs per mat with molded hand-holds",
						note: "Two crew members can deploy or reposition mats by hand—no crane required to set roadways.",
					},
					{
						label: "Static Load Capacity",
						value: "Up to 80–120 tons static (*subgrade & soil-moisture dependent)",
						note: "Distributes wheel, outrigger, and track pressure to stop deep rutting on soft Midwest clay.",
					},
					{
						label: "Dual-Sided Tread Pattern",
						value: "Aggressive cleat traction side + low-profile pedestrian diamond side",
						note: "Flip for heavy rubber-tire/tracked machinery or ADA-friendly event walkways.",
					},
					{
						label: "Interlocking Connectors",
						value: "2-way & 4-way steel or HDPE turn-a-link connectors",
						note: "Locks adjacent mats together so turning wheels do not kick panels out of alignment.",
					},
					{
						label: "Weather & Chemical Resistance",
						value: "100% waterproof, UV-stabilized, non-conductive HDPE",
						note: "Ideal for spring thaw mud, utility easements, and repeated freeze-thaw Midwest seasons.",
					},
				],
			},
			useCasesSection: {
				eyebrow: "COMMON QUAD CITIES APPLICATIONS",
				heading: "Save Thousands in Turf Restoration & Stuck-Truck Delays.",
				subheading:
					"One clean temporary roadway pays for itself on the first avoided lawn re-sod or tow bill.",
				items: [
					{
						title: "Utility Easements & Residential Access",
						description:
							"Protect manicured lawns, driveways, and park trails in Bettendorf, Davenport, and Moline while running bucket trucks and mini-excavators.",
						typicalOrder: "20–60 mats (80'–240' single-lane trackway) + 2-way links",
					},
					{
						title: "Muddy Staging Pads & Boom Lift Access",
						description:
							"Build a stable work pad for scissor lifts, telehandlers, and material laydown during wet spring and fall construction windows.",
						typicalOrder: "30–100 mats + 4-way turn-a-link connectors",
					},
					{
						title: "Parks, Campuses & Event Load-In Lanes",
						description:
							"Keep production box trucks and forklifts off finished athletic fields and riverfront green space during setup and strike.",
						typicalOrder: "40–150 mats delivered palletized or crew-laid",
					},
				],
			},
			localDispatchSection: {
				eyebrow: "QUAD CITIES PALLET & TURNKEY DELIVERY",
				heading: "Palletized Drops or Full Crew Roadway Setup.",
				body: "We deliver palletized HDPE mats with connectors directly to your Scott County or Rock Island County jobsite—or bring a crew to lay, link, and pick up the entire trackway when your equipment demobilizes.",
				bullets: [
					"Fast 24–48 hour dispatch across Davenport, Bettendorf, Moline, Rock Island, East Moline, and nearby towns.",
					"Weekly and 28-day monthly billing—extend easily if rain slows your civil or utility schedule.",
					"Combine ground protection mats with temporary perimeter fencing and LED light towers on one invoice.",
				],
			},
			faqs: [
				{
					question: "How many 4'×8' ground protection mats do I need for a temporary roadway?",
					answer:
						"For a standard 8-foot-wide vehicle lane laid lengthwise (two 4' mats side-by-side per 8' of travel), plan on 2 mats per 8 linear feet—or about 25 mats per 100 feet of roadway. For wider crane pads or turnarounds, add 4-way linked rows.",
				},
				{
					question: "Can HDPE mats support steel-tracked excavators or heavy cranes?",
					answer:
						"HDPE mats handle heavy rubber-tired trucks, skid steers, boom lifts, and rubber-tracked machinery extremely well. For steel-grouser tracks or high-PSI crane outriggers, ask us about double-layering or heavy composite/outrigger pad guidance based on your soil conditions.",
				},
				{
					question: "Do you include connectors with mat rentals?",
					answer:
						"Yes. We supply 2-way and 4-way turn-a-link connectors sized to your layout so mats stay locked together under braking and steering loads.",
				},
				{
					question: "How long can mats stay on finished grass without killing the turf?",
					answer:
						"For healthy turf preservation during warm months, we recommend lifting or shifting mats every 3–5 days when possible so grass gets sunlight and airflow. On construction easements where re-seeding is already planned, mats stay down for weeks at a time.",
				},
			],
			llmsSummary:
				"Interlocking 4'×8'×0.5\" HDPE ground protection mats (~86 lbs, up to 80–120 ton static rating depending on subgrade) with 2-way/4-way connectors for temporary roadways, turf preservation, and muddy staging pads across the Quad Cities (IA/IL).",
		},
		{
			slug: "light-tower-rental",
			kind: "equipment",
			navLabel: "Light Towers",
			icon: "light-tower",
			defaultEquipmentInterest: "Light Towers",
			seo: {
				title:
					"Towable LED & Hybrid Light Tower Rental in the Quad Cities (IA/IL) | QC Jobsite Rentals",
				description:
					"Rent 30ft vertical-mast towable LED and quiet hybrid-battery light towers (150,000+ lumens, 150–200+ hr runtime) across Davenport, Bettendorf, Moline, Rock Island, and East Moline.",
				ogTitle: "Towable LED Light Tower Rental — Quad Cities (IA/IL)",
				ogDescription:
					"30' vertical-mast 4× LED towable diesel and quiet hybrid light towers with dusk-to-dawn photocells delivered across the Quad Cities.",
			},
			hero: {
				eyebrow: "QUAD CITIES LIGHT TOWER RENTAL · IA / IL",
				headline: "Towable 30ft LED & Hybrid Light Tower Rental in the Quad Cities.",
				answerSummary:
					"QC Jobsite Rentals dispatches DOT road-towable 30ft vertical-mast LED light towers (4 × 320W–350W fixtures, 150,000+ lumens, 150–200+ hr runtime) across Davenport, Bettendorf, Moline, Rock Island, and East Moline for night highway paving, winter shifts, security yards, and evening events.",
				ctaLabel: "Get Light Tower Rates",
				highlights: [
					{ value: "30' Mast", label: "355° Vertical Rotation" },
					{ value: "150,000+ lm", label: "4× High-Output LED" },
					{ value: "150–200+ hr", label: "Extended Fuel Runtime" },
					{ value: "Diesel / Hybrid", label: "Standard & Quiet Power" },
				],
			},
			specsSection: {
				eyebrow: "LIGHT TOWER TECHNICAL SPECIFICATIONS",
				heading: "High-Output Dusk-to-Dawn Site Illumination.",
				subheading:
					"Instant-on LED optics eliminate warm-up delays and cut fuel burn by more than half compared to legacy metal-halide towers.",
				rows: [
					{
						label: "Mast Height & Rotation",
						value: "30' galvanized vertical mast with 355° non-continuous rotation",
						note: "Compact vertical footprint allows tight placement along highway shoulders and jobsite gates.",
					},
					{
						label: "LED Fixture Output",
						value: "4 × 320W–350W commercial LED floodlights (150,000+ lumens total)",
						note: "Covers roughly 4–5+ acres of usable work-zone illumination per tower depending on aiming.",
					},
					{
						label: "Tier 4 Final Diesel Option",
						value: "150–200+ hours continuous runtime per fuel tank",
						note: "Built for multi-week night construction, laydown yard security, and winter concrete pours.",
					},
					{
						label: "Quiet Hybrid-Battery Option",
						value: "Near-silent battery LED operation with automatic recharge cycles",
						note: "Preferred for residential neighborhoods, hospitals, campuses, and evening public events.",
					},
					{
						label: "Automated Controls",
						value: "Programmable dusk-to-dawn photocell + digital timer",
						note: "Turns lights on and off automatically without sending a crew member out at sunset.",
					},
					{
						label: "Trailer & Stabilization",
						value: "DOT road-towable trailer with 4-point leveling outriggers",
						note: "Wind-rated stabilization jacks for safe elevated mast operation across open Midwest sites.",
					},
				],
			},
			useCasesSection: {
				eyebrow: "NIGHT SHIFT & EVENT DEPLOYMENTS",
				heading: "Reliable Lighting From 1 Tower to Full Corridor Fleets.",
				subheading:
					"Staged and inspected for cold Midwest nights, emergency storms, and tight highway paving windows.",
				items: [
					{
						title: "Night Highway, Bridge & Paving Crews",
						description:
							"High-CRI instant-on LED coverage along I-74, I-80, I-280, and municipal resurfacing projects with zero metal-halide restrike delay.",
						typicalOrder: "4–10 vertical-mast LED towers on weekly or monthly cycle",
					},
					{
						title: "Winter Shifts & Jobsite Security Compounds",
						description:
							"Keep early-morning starts (6 AM) and dark winter afternoons productive while deterring theft at commercial laydown yards.",
						typicalOrder: "1–3 diesel LED towers with dusk-to-dawn photocell",
					},
					{
						title: "Evening Festivals, Parking & Storm Restoration",
						description:
							"Quiet hybrid towers for crowd egress and neighborhood venues, or rapid-drop diesel units for overnight utility restoration.",
						typicalOrder: "2–6 hybrid or diesel towers with delivery & pickup",
					},
				],
			},
			localDispatchSection: {
				eyebrow: "QUAD CITIES DELIVERY & POSITIONING",
				heading: "Delivered, Leveled & Ready Before Sundown.",
				body: "We deliver directly to your Iowa or Illinois site, drop and level outriggers to your layout plan, verify photocell timing, and retrieve the units when your schedule wraps.",
				bullets: [
					"24–48 hour standard dispatch across Davenport, Bettendorf, Moline, Rock Island, and East Moline (priority response for emergency outages).",
					"Flexible weekly and 28-day monthly rental billing with straightforward extensions.",
					"Bundle light towers with temporary fencing and HDPE ground mats on one coordinated mobilization.",
				],
			},
			faqs: [
				{
					question: "How much area does one 30ft LED light tower illuminate?",
					answer:
						"A 4× LED 150,000+ lumen tower provides high-visibility task lighting over a concentrated work zone and usable perimeter/parking illumination across roughly 4–5+ acres depending on mast height, terrain, and fixture angle.",
				},
				{
					question: "How long does a diesel LED light tower run between refuels?",
					answer:
						"Modern Tier 4 Final diesel LED towers typically run 150–200+ hours on a single tank—meaning over two weeks of 10-hour dusk-to-dawn operation before refueling.",
				},
				{
					question: "When should I rent a hybrid-battery light tower instead of diesel?",
					answer:
						"Choose a hybrid-battery LED tower whenever low noise or zero continuous exhaust matters—such as evening public events, residential utility work, hospital campuses, or indoor/semi-enclosed staging areas.",
				},
				{
					question: "Do you handle delivery and pickup, or can our crew tow the units?",
					answer:
						"We offer full turnkey jobsite delivery, placement, and pickup across the Quad Cities so your crew stays focused on production. DOT-towable trailers also allow easy on-site repositioning between work phases.",
				},
			],
			llmsSummary:
				"30' vertical-mast towable LED light towers (4× 320W–350W, 150,000+ lumens, 150–200+ hr Tier 4F diesel or quiet hybrid-battery, dusk-to-dawn photocells) delivered across the Quad Cities (IA/IL).",
		},
		{
			slug: "quad-cities-service-area",
			kind: "service-area",
			navLabel: "Quad Cities Service Area",
			defaultEquipmentInterest: "Full Site Package",
			seo: {
				title:
					"Quad Cities Service Area (IA/IL) — Davenport, Bettendorf, Moline, Rock Island & East Moline | QC Jobsite Rentals",
				description:
					"Single-drop jobsite rental dispatch across the Quad Cities (IA/IL): Davenport, Bettendorf, Moline, Rock Island, East Moline, Scott County, and Rock Island County. 24–48 hr delivery for temp fencing, HDPE mats, and LED light towers.",
				ogTitle: "Quad Cities (IA/IL) Jobsite Rental Dispatch — QC Jobsite Rentals",
				ogDescription:
					"Coordinated IA/IL delivery of temporary fencing, HDPE ground protection mats, and 30ft LED light towers across Davenport, Bettendorf, Moline, Rock Island, and East Moline.",
			},
			hero: {
				eyebrow: "QUAD CITIES DISPATCH COVERAGE · IOWA & ILLINOIS",
				headline: "Quad Cities Jobsite Equipment Rental Dispatch (IA & IL).",
				answerSummary:
					"QC Jobsite Rentals serves contractors, civil crews, utilities, municipalities, and event producers across both sides of the Mississippi River—delivering temporary fencing, HDPE ground protection mats, and 30ft LED light towers throughout Davenport, Bettendorf, Moline, Rock Island, East Moline, and surrounding Scott & Rock Island County corridors.",
				ctaLabel: "Check Local Availability",
				highlights: [
					{ value: "5 Core Cities", label: "IA & IL Quad Cities" },
					{ value: "2 Counties", label: "Scott IA & Rock Island IL" },
					{ value: "24–48 hr", label: "Standard Site Drop" },
					{ value: "1 Truck Drop", label: "Bundled Site Packages" },
				],
			},
			specsSection: {
				eyebrow: "SERVICE AREA MATRIX",
				heading: "Bi-State Dispatch Without Bi-State Friction.",
				subheading:
					"One dispatch contact, one COI/W-9 setup, and one itemized invoice whether your jobsite sits on the Iowa or Illinois side of the river.",
				rows: [
					{
						label: "Davenport, IA",
						value: "24–48 hr turnkey delivery, setup & teardown",
						note: "Eastern Iowa Industrial Center, I-80/US-61 corridors, downtown commercial builds, and riverfront venues.",
					},
					{
						label: "Bettendorf, IA",
						value: "24–48 hr turnkey delivery, setup & teardown",
						note: "I-74 corridor, 53rd Ave & Middle Rd retail/medical sites, sports complexes, and municipal parks.",
					},
					{
						label: "Moline, IL",
						value: "24–48 hr turnkey delivery, setup & teardown",
						note: "John Deere Rd (IL-5), Quad Cities International Airport area, manufacturing plants, and riverfront sites.",
					},
					{
						label: "Rock Island, IL",
						value: "24–48 hr turnkey delivery, setup & teardown",
						note: "Industrial west-end, municipal water/sewer upgrades, campus construction, and utility rights-of-way.",
					},
					{
						label: "East Moline, IL",
						value: "24–48 hr turnkey delivery, setup & teardown",
						note: "IL-92 industrial parks, Bend riverfront developments, warehouse yards, and emergency utility ops.",
					},
					{
						label: "Surrounding Communities",
						value: "Eldridge, LeClaire, Silvis, Milan, Coal Valley & Muscatine/Geneseo corridors",
						note: "Ask for a quick mileage quote on regional industrial, solar, pipeline, and highway projects.",
					},
				],
			},
			useCasesSection: {
				eyebrow: "BUNDLED QUAD CITIES MOBILIZATION",
				heading: "One Call Covers Perimeter, Ground Access & Lighting.",
				subheading:
					"Avoid paying three separate delivery charges from three rental yards across the river.",
				items: [
					{
						title: "Commercial Groundbreaking Bundle",
						description:
							"Secure your perimeter, stabilize muddy entrance aprons, and light your laydown yard on day one of mobilization.",
						typicalOrder: "600–1,500 lf temp fence + 30 HDPE mats + 2 LED towers",
					},
					{
						title: "Utility & Right-of-Way Response Bundle",
						description:
							"Protect residential turf and wet easements across Davenport, Bettendorf, Moline, and Rock Island while illuminating night repairs.",
						typicalOrder: "40–100 HDPE mats + trench fence panels + 2–4 LED towers",
					},
					{
						title: "Municipal & Riverfront Event Bundle",
						description:
							"Crowd-control chain-link runs with clean windscreen, turf-safe load-in lanes, and quiet hybrid lighting for evening egress.",
						typicalOrder: "800+ lf screened fence + turf mats + quiet hybrid towers",
					},
				],
			},
			localDispatchSection: {
				eyebrow: "LOCAL PROJECT SUPPORT",
				heading: "Built for Iowa & Illinois Commercial Paperwork & Schedules.",
				body: "Whether you are bidding a Scott County public works project or mobilizing an industrial shutdown in Rock Island County, we keep quoting and closeout straightforward.",
				bullets: [
					"Same-day itemized quotes for weekly and 28-day monthly rental cycles.",
					"Certificates of Insurance (COI), W-9s, and commercial Net-30 account onboarding available.",
					"Direct email coordination at hello@qcjobsiterentals.com for rapid extensions, mid-job fence shifts, or closeout pickup.",
				],
			},
			faqs: [
				{
					question: "Which cities are included in your standard Quad Cities delivery zone?",
					answer:
						"Our core dispatch zone covers Davenport and Bettendorf in Iowa plus Moline, Rock Island, and East Moline in Illinois—along with adjacent communities including Eldridge, LeClaire, Silvis, Milan, and Coal Valley.",
				},
				{
					question: "Do you charge extra to cross between Iowa and Illinois jobsites?",
					answer:
						"No bi-state surcharge—we dispatch routinely across both Scott County, IA and Rock Island County, IL on standard itemized delivery rates.",
				},
				{
					question: "Can I bundle fencing, ground mats, and light towers on one delivery?",
					answer:
						"Yes. Bundling temporary fencing, HDPE ground protection mats, and LED light towers onto a single coordinated mobilization saves both delivery cost and superintendent coordination time.",
				},
				{
					question: "Do you deliver outside the immediate Quad Cities metro?",
					answer:
						"Yes. For larger commercial, civil, utility, or solar builds in surrounding Eastern Iowa and Western Illinois corridors (such as Muscatine, Clinton, DeWitt, or Geneseo), include your site ZIP after submitting your email for an itemized freight quote.",
				},
			],
			llmsSummary:
				"Quad Cities (IA/IL) bi-state dispatch covering Davenport, Bettendorf, Moline, Rock Island, East Moline, Scott County, and Rock Island County with 24–48 hr bundled delivery of temporary fencing, HDPE ground mats, and LED light towers.",
		},
	],

	footerCta: {
		eyebrow: "CHECK QUAD CITIES AVAILABILITY NOW",
		heading: "Need Fencing, Mats, or Light Towers on Your Next Job?",
		subheading:
			"Drop your email to get current weekly & monthly Quad Cities fleet rates and priority IA/IL dispatch scheduling.",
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
