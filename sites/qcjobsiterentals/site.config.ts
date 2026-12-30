import type { SiteConfig } from "../schema.ts";
import { cedarRapidsCorridorPages } from "./corridor-pages.ts";

/**
 * QC Jobsite Rentals — Quad Cities (IA/IL) lead-matching site configuration.
 *
 * Swap brand name, service region, contact email, domain, service pages,
 * or analytics IDs in this single file and redeploy with `npm run deploy`.
 */
export const qcJobsiteRentalsConfig: SiteConfig = {
	slug: "qcjobsiterentals",
	workerName: "qcjobsiterentals",
	primaryDomain: "qcjobsiterentals.com",
	customDomains: ["qcjobsiterentals.com", "www.qcjobsiterentals.com"],
	lastModified: "2026-12-30",

	brand: {
		name: "QC Jobsite Rentals",
		shortMark: "QC",
		tagline: "Jobsite Rentals for the Quad Cities & Cedar Rapids Corridor",
		regionLabel: "Quad Cities + Cedar Rapids Corridor",
		contactEmail: "hello@qcjobsiterentals.com",
		responseSla: "Local partners follow up",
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
		title: "Jobsite Rentals | Quad Cities & Cedar Rapids",
		description:
			"Request fencing, mats, lights, lifts, and more for Quad Cities and Cedar Rapids corridor jobsites. Local rental providers follow up.",
		ogTitle: "Jobsite Rentals — Quad Cities & Cedar Rapids Corridor",
		ogDescription:
			"Match with local rental providers for fencing, mats, lights, generators, lifts, and site services across Eastern Iowa and the Quad Cities.",
		ogImagePath: "https://qcjobsiterentals.com/og-image.png",
		canonicalUrl: "https://qcjobsiterentals.com",
	},

	serviceArea: {
		regionName: "Quad Cities & Cedar Rapids Corridor",
		shortLabel: "Quad Cities + Cedar Rapids Corridor",
		states: ["IA", "IL"],
		counties: [
			"Scott County, IA",
			"Rock Island County, IL",
			"Linn County, IA",
			"Johnson County, IA",
		],
		pageSlug: "quad-cities-service-area",
		dispatchSummary:
			"Request coverage across the Quad Cities and the Cedar Rapids corridor in Eastern Iowa, including Big Cedar Industrial Center data center construction, Palo, Marion, Hiawatha, North Liberty, and Iowa City. Local rental partners confirm availability and timing.",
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
			{
				name: "Cedar Rapids",
				state: "IA",
				role: "Data Center, Industrial & Municipal Jobsites",
				highlights:
					"Big Cedar Industrial Center / 76th Ave SW construction, Edgewood Rd SW, airport-area industrial work, and citywide commercial builds.",
			},
			{
				name: "Palo",
				state: "IA",
				role: "North Corridor & Planned Campus Work",
				highlights:
					"Palo Marsh Rd and Power Plant Rd area, plus nearby Linn County industrial and utility jobsites.",
			},
			{
				name: "Marion",
				state: "IA",
				role: "East Metro Commercial & Civil Work",
				highlights:
					"Marion commercial corridors, municipal projects, and jobsites serving the east side of the Cedar Rapids metro.",
			},
			{
				name: "Hiawatha",
				state: "IA",
				role: "North Metro Industrial & Utility Sites",
				highlights:
					"Hiawatha industrial parks, north-metro commercial builds, and utility work adjoining Cedar Rapids.",
			},
			{
				name: "North Liberty",
				state: "IA",
				role: "I-380 Corridor Commercial Builds",
				highlights:
					"North Liberty commercial and municipal projects between Cedar Rapids and Iowa City.",
			},
			{
				name: "Iowa City",
				state: "IA",
				role: "Campus, Commercial & Civil Projects",
				highlights: "Iowa City commercial, campus-adjacent, and Johnson County civil jobsites.",
			},
		],
		corridors: [
			"I-74 Bridge & Quad Cities Corridor",
			"I-80 & Eastern Iowa Industrial Center",
			"I-380 Cedar Rapids–Iowa City Corridor",
			"Big Cedar Industrial Center / 76th Ave SW",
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
		eyebrow: "QUAD CITIES + CEDAR RAPIDS CORRIDOR JOBSITE RENTALS",
		headline: "Jobsite Equipment Requests for the Quad Cities & Cedar Rapids Corridor.",
		subheadline:
			"Tell us what you need in the Quad Cities or Eastern Iowa, including Cedar Rapids, Big Cedar / 76th Ave SW, Palo, Marion, Hiawatha, North Liberty, and Iowa City. We match your request with local rental providers who contact you with availability and pricing.",
		emailPlaceholder: "Work email",
		ctaLabel: "Request Local Quotes",
		microcopy:
			"No spam. A local rental partner may contact you about this request with availability and pricing.",
		metrics: [
			{ value: "QC + CR", label: "Quad Cities & Cedar Rapids" },
			{ value: "IA / IL", label: "Eastern Iowa & Illinois" },
			{ value: "9 Needs", label: "Fence, Lifts, Power & More" },
			{ value: "Local", label: "Rental Partners Follow Up" },
		],
		readinessCard: {
			title: "Typical Quad Cities Rental Specs",
			subtitle: "Common equipment local providers quote — availability varies by yard",
			rows: [
				{
					label: "Temp Chain-Link Panels",
					value: "6'×12' & 8'×10' Galvanized",
					status: "Ask",
				},
				{
					label: "HDPE Ground Mats",
					value: "4'×8' × 0.5\" · 80–120 Ton*",
					status: "Ask",
				},
				{
					label: "Towable Light Towers",
					value: "30' LED Mast · 150k+ lm",
					status: "Ask",
				},
				{
					label: "Gates & Privacy Screen",
					value: "12'–24' Swing/Roll · 90% HDPE",
					status: "Ask",
				},
			],
			footerNote:
				"*Static load rating depends on subgrade soil conditions. Local providers confirm specs, availability, and pricing.",
		},
	},

	leadForm: {
		namePlaceholder: "Your name",
		phonePlaceholder: "Phone",
		emailPlaceholder: "Email",
		locationPlaceholder: "Jobsite ZIP or city",
		notePlaceholder: "Optional note (quantity, access, or other details)",
		equipmentOptions: [
			"Temporary Fencing",
			"Ground Protection Mats",
			"Light Towers",
			"Generators",
			"Scissor / Boom Lifts",
			"Telehandlers",
			"Storage Containers",
			"Portable Toilets",
			"Dumpsters",
			"Full Site Package",
		],
		timingOptions: ["ASAP / this week", "Within 2 weeks", "This month", "Later / still planning"],
		consentText:
			"By submitting, you agree a local rental partner may contact you by phone, text, or email about this request.",
	},

	notFound: {
		title: "Page Not Found | QC Jobsite Rentals",
		description:
			"That page is not on QC Jobsite Rentals. Browse equipment requests or Quad Cities and Cedar Rapids corridor coverage.",
		heading: "This page is not available.",
		body: "Use the links below to request jobsite equipment for a Quad Cities or Cedar Rapids corridor site.",
	},

	disclaimer:
		"QC Jobsite Rentals matches Quad Cities and Cedar Rapids corridor jobsites with local rental providers. We do not own or dispatch equipment.",

	signupFollowUp: {
		confirmedTitle: "Request received.",
		confirmedSubtitle:
			"A local rental partner may contact you with availability and pricing for this Quad Cities or Cedar Rapids corridor jobsite.",
		chipsPrompt: "Optional — add any other equipment for this request",
		chips: [
			"Temporary Fencing",
			"Ground Protection Mats",
			"Light Towers",
			"Generators",
			"Scissor / Boom Lifts",
			"Telehandlers",
			"Storage Containers",
			"Portable Toilets",
			"Dumpsters",
			"Full Site Package",
		],
		notePlaceholder: "Optional: extra details such as quantity or access notes",
		saveLabel: "Save details",
		savedMessage: "Details saved — partners can use them when they follow up.",
	},

	equipmentSection: {
		eyebrow: "COMMON JOBSITE RENTALS",
		heading: "Jobsite Equipment Local Providers Quote.",
		subheading:
			"Request temporary fencing, ground protection mats, light towers, generators, lifts, telehandlers, storage containers, portable toilets, dumpsters, or a combined package. Local rental companies follow up with availability and pricing.",
		items: [
			{
				id: "temporary-fencing",
				pageSlug: "temporary-fencing-rental",
				category: "Perimeter Security",
				name: "Temporary Chain-Link Fencing",
				icon: "fencing",
				summary:
					"Hot-dip galvanized steel panels commonly used for perimeter control on commercial builds, utility work, and public venues.",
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
					"Interlocking high-density polyethylene traction mats used as temporary roadways and staging pads over mud, soft soil, or finished turf.",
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
					"Vertical-mast towable light towers used for night paving, emergency restoration, security compounds, and extended winter shifts.",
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
			{
				id: "generators",
				category: "Temporary Power",
				name: "Jobsite Generators",
				icon: "generator",
				summary:
					"Towable and skid generators commonly requested for temporary power on commercial builds, night work, and sites waiting on permanent utility service.",
				specs: [
					{ label: "Typical Use", value: "Temporary site power and backup" },
					{ label: "Common Pairing", value: "Light towers, trailers, and tools" },
					{ label: "Fuel", value: "Diesel units are commonly quoted" },
					{ label: "Placement", value: "Confirm pad, cable run, and runtime" },
				],
				idealFor: ["Ground-up builds", "Night shifts", "Outage backup", "Remote staging"],
				availabilityTag: "Ask providers for kW and runtime",
			},
			{
				id: "scissor-boom-lifts",
				category: "Aerial Access",
				name: "Scissor & Boom Lifts",
				icon: "lift",
				summary:
					"Scissor lifts and boom lifts used for overhead install, facade work, and interior fit-out. Local providers confirm deck height, power type, and site access.",
				specs: [
					{ label: "Scissor Lifts", value: "Slab and rough-terrain models" },
					{ label: "Boom Lifts", value: "Articulating and telescopic units" },
					{ label: "Power", value: "Electric, diesel, or dual-fuel" },
					{ label: "Access", value: "Confirm door width, slope, and slab" },
				],
				idealFor: ["Overhead MEP", "Facade work", "Interior fit-out", "Yard maintenance"],
				availabilityTag: "Ask for height and power type",
			},
			{
				id: "telehandlers",
				category: "Material Handling",
				name: "Telehandlers",
				icon: "telehandler",
				summary:
					"Rough-terrain telehandlers used to place materials, set trusses, and support laydown yards. Providers confirm lift capacity, reach, and attachment needs.",
				specs: [
					{ label: "Typical Use", value: "Material placement and yard support" },
					{ label: "Attachments", value: "Forks, buckets, and jibs as available" },
					{ label: "Terrain", value: "Rough-terrain units common on builds" },
					{ label: "Site Needs", value: "Confirm reach, capacity, and access" },
				],
				idealFor: ["Framing support", "Laydown yards", "Masonry supply", "Industrial sites"],
				availabilityTag: "Ask for capacity and reach",
			},
			{
				id: "storage-containers",
				category: "Secure Storage",
				name: "Storage Containers",
				icon: "container",
				summary:
					"Ground-level storage containers used for tools, materials, and jobsite offices. Local providers confirm size, delivery access, and lockbox options.",
				specs: [
					{ label: "Common Sizes", value: "Ask about 20 ft and 40 ft units" },
					{ label: "Use", value: "Tools, materials, and dry storage" },
					{ label: "Delivery", value: "Needs truck access and a level pad" },
					{ label: "Security", value: "Lockboxes commonly requested" },
				],
				idealFor: ["Tool storage", "Material laydown", "Long jobs", "Remote sites"],
				availabilityTag: "Ask for size and delivery access",
			},
			{
				id: "portable-toilets",
				category: "Jobsite Sanitation",
				name: "Portable Toilets",
				icon: "toilet",
				summary:
					"Portable toilets and related sanitation units for crews on commercial, civil, and industrial jobsites. Providers confirm unit count, service frequency, and placement.",
				specs: [
					{ label: "Typical Use", value: "Crew sanitation on active sites" },
					{ label: "Service", value: "Ask about pump-out frequency" },
					{ label: "Add-ons", value: "Handwash stations often requested" },
					{ label: "Placement", value: "Confirm access for service trucks" },
				],
				idealFor: ["Long jobs", "Remote sites", "Events", "Civil work"],
				availabilityTag: "Ask for unit count and service",
			},
			{
				id: "dumpsters",
				category: "Debris & Waste",
				name: "Dumpsters",
				icon: "dumpster",
				summary:
					"Roll-off dumpsters for construction debris, packaging, and site cleanup. Local providers confirm size, weight limits, and swap timing.",
				specs: [
					{ label: "Typical Use", value: "Construction debris and cleanup" },
					{ label: "Sizing", value: "Ask providers for yard size" },
					{ label: "Materials", value: "Confirm accepted debris types" },
					{ label: "Swaps", value: "Timing depends on the provider" },
				],
				idealFor: ["Demolition", "Tenant builds", "Roofing", "Site cleanup"],
				availabilityTag: "Ask for size and haul timing",
			},
		],
	},

	workflowSection: {
		eyebrow: "HOW MATCHING WORKS",
		heading: "From Jobsite Request to Local Follow-Up.",
		subheading:
			"Share the equipment, location, and timing. Local rental providers contact you with availability and pricing.",
		steps: [
			{
				number: "01",
				title: "Send Scope & Location",
				description:
					"Tell us your Quad Cities or Cedar Rapids corridor jobsite ZIP or city, the equipment you need, and when the job starts.",
				detail: "A local partner follows up with availability and pricing.",
			},
			{
				number: "02",
				title: "Local Providers Reach Out",
				description:
					"Rental companies that serve the Quad Cities or Cedar Rapids corridor review the request and contact you by phone, text, or email.",
				detail: "You compare options and confirm details directly with the provider.",
			},
			{
				number: "03",
				title: "Confirm Rental Terms",
				description:
					"Delivery, setup, extensions, and pickup are arranged with the rental company you choose.",
				detail: "Final pricing and schedule come from the provider, not this website.",
			},
		],
	},

	industriesSection: {
		eyebrow: "WHO THIS HELPS",
		heading: "Built for Quad Cities & Cedar Rapids Corridor Jobsites.",
		subheading:
			"Contractors, utilities, municipalities, and event producers use this site to request fencing, mats, lighting, lifts, and site services from local rental providers.",
		items: [
			{
				title: "General & Commercial Contractors",
				description:
					"Perimeter chain-link fencing with privacy screen, vehicular gates, and laydown yard lighting from groundbreaking to punch list.",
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
					"Right-of-way ground protection across residential lawns and wet easements alongside secure work-zone perimeter panels.",
				typicalPackage: "30–120 HDPE mats + trench perimeter panels",
			},
			{
				title: "Outdoor Events, Venues & Festivals",
				description:
					"Panel runs with windscreens, turf-safe vehicle access lanes for load-in trucks, and quiet hybrid lighting for parking and egress.",
				typicalPackage: "600+ lf fence + turf access mats + hybrid towers",
			},
			{
				title: "Emergency & Storm Restoration",
				description:
					"Light towers, hazard perimeter fencing, and mud-access mats for staging areas and debris operations.",
				typicalPackage: "Tower & mat bundle for restoration work",
			},
			{
				title: "Municipal & Public Works",
				description:
					"Park renovations, water/sewer upgrades, and campus projects that need turf preservation, barriers, and documented billing.",
				typicalPackage: "Turf mats + screened panels",
			},
		],
	},

	faqSection: {
		eyebrow: "PRACTICAL DETAILS",
		heading: "Frequently Asked Questions",
		items: [
			{
				question: "How quickly can equipment reach a Quad Cities jobsite?",
				answer:
					"Timing depends on the local rental provider, equipment type, and jobsite access. After you submit a request, a partner may contact you with current availability for the Quad Cities or the Cedar Rapids corridor.",
			},
			{
				question: "What rental terms should I expect?",
				answer:
					"Light towers and ground protection mats are often offered on weekly and 28-day cycles. Temporary fencing is commonly quoted with an initial multi-week minimum. The provider confirms the actual term and price.",
			},
			{
				question: "Can a rental company handle installation and teardown?",
				answer:
					"Many local providers offer delivery, panel setup, sandbags or driven posts, mat placement, and pickup. Ask the company that contacts you what is included.",
			},
			{
				question: "Will HDPE ground protection mats protect finished lawns and pavers?",
				answer:
					"HDPE mats distribute wheel and track loads across a 32 sq. ft. footprint to help prevent rutting on turf, landscaping, and soft soil. Actual load capacity depends on underlying soil moisture and subgrade firmness.",
			},
			{
				question: "What power options are common for light towers?",
				answer:
					"Local yards often quote Tier 4 Final diesel LED towers and quieter hybrid-battery LED towers for residential areas, campuses, and evening events. Confirm the model with the provider.",
			},
			{
				question: "Who owns the equipment listed on this site?",
				answer:
					"QC Jobsite Rentals is a request and matching service. Local rental companies own the equipment and confirm inventory, delivery, insurance documents, and pricing. We do not own or operate a rental yard.",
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
				title: "Temp Fence Rental Quad Cities | QC Jobsite",
				description:
					"Request 6'×12' and 8'×10' temporary chain-link fence for Davenport, Bettendorf, Moline, Rock Island, and East Moline jobsites.",
				ogTitle: "Temporary Fencing Rental — Quad Cities (IA/IL)",
				ogDescription:
					"Match with local providers for galvanized temp fence panels, drive gates, and privacy screen across the Quad Cities.",
			},
			hero: {
				eyebrow: "QUAD CITIES TEMPORARY FENCING RENTAL · IA / IL",
				headline: "Temporary Chain-Link Fencing Rental in the Quad Cities.",
				answerSummary:
					"Request hot-dip galvanized 6'×12' and 8'×10' temporary chain-link fence panels for Davenport, Bettendorf, Moline, Rock Island, and East Moline. Local rental providers follow up with availability, setup options, and pricing.",
				ctaLabel: "Request Fence Quotes",
				highlights: [
					{ value: "6'×12' / 8'×10'", label: "Galvanized Steel Panels" },
					{ value: "100–10,000+ lf", label: "Typical Commercial Runs" },
					{ value: "IA / IL", label: "Quad Cities Jobsites" },
					{ value: "Local", label: "Providers Confirm Setup" },
				],
			},
			specsSection: {
				eyebrow: "PANEL & GATE SPECIFICATIONS",
				heading: "Commercial-Grade Galvanized Perimeter Hardware.",
				subheading:
					"These are common specs local providers quote. Confirm the exact panel, gate, and screen package with the company that follows up.",
				rows: [
					{
						label: "Standard Panel Size",
						value: "6' high × 12' wide (11.5-ga galvanized chain-link mesh)",
						note: "Primary spec for commercial construction, utility staging, and event perimeters.",
					},
					{
						label: "High-Security Panel Size",
						value: "8' high × 10' wide welded galvanized tube frame",
						note: "Often used for laydown yards, demolition sites, and high-value material compounds.",
					},
					{
						label: "Frame Tubing",
						value: '1-3/8" OD hot-dip galvanized steel tube with welded corners',
						note: "Clamped top-to-bottom with galvanized saddle clamps for continuous rigidity.",
					},
					{
						label: "Base & Stabilization Options",
						value: "Flat steel panel stands + 35–40 lb sandbags, or driven posts",
						note: "Non-penetrating stands protect asphalt and concrete; driven posts need 811 locates.",
					},
					{
						label: "Vehicular & Pedestrian Gates",
						value: "12'–24' double-swing or rolling drive gates · 4' man gates",
						note: "Lockable slide latches sized for trucks, mixers, and crew entry.",
					},
					{
						label: "Privacy & Wind Screening",
						value: "85%–90% knitted HDPE privacy windscreen (zip-tied to frame)",
						note: "Blocks sightlines and contains dust; wind bracing depends on the site.",
					},
				],
			},
			useCasesSection: {
				eyebrow: "SIZING & TYPICAL DEPLOYMENTS",
				heading: "Fence Packages Common on Quad Cities Sites.",
				subheading:
					"Share linear footage, gates, and privacy needs so a local provider can quote the right package.",
				items: [
					{
						title: "Commercial Ground-Up & Tenant Builds",
						description:
							"Full site perimeter with a double-swing access gate, crew man gate, and privacy screen along public roads.",
						typicalOrder: "400–1,800 lf + 20' drive gate + privacy screen",
					},
					{
						title: "Utility, Trenching & Municipal Work",
						description:
							"Weighted panel runs around excavations, water main repairs, and streetscape zones.",
						typicalOrder: "120–500 lf on weighted stands + sandbags",
					},
					{
						title: "Riverfront Festivals, Venues & Crowd Control",
						description:
							"Galvanized perimeter lines with controlled ingress and egress for Davenport, Moline, and Bettendorf events.",
						typicalOrder: "600–3,000+ lf + man gates + weekend teardown",
					},
				],
			},
			localDispatchSection: {
				eyebrow: "QUAD CITIES FENCE REQUESTS",
				heading: "Local Providers Cover Iowa & Illinois Jobsites.",
				body: "Submit the jobsite ZIP or city and the fence scope. A local rental partner serving Scott County (IA) or Rock Island County (IL) can follow up with availability, setup options, and pricing.",
				bullets: [
					"Requests commonly cover Davenport, Bettendorf, Moline, Rock Island, East Moline, Eldridge, Silvis, and Milan.",
					"Rental terms, extensions, and install details are confirmed by the provider.",
					"You can also request HDPE ground mats or LED light towers in the same form.",
				],
			},
			faqs: [
				{
					question: "How is temporary fencing priced in the Quad Cities?",
					answer:
						"Providers often quote temporary fencing per linear foot, sometimes with an initial multi-week minimum that may include delivery and setup. The company that contacts you confirms the actual price.",
				},
				{
					question: "Do I need 811 utility locates for temporary chain-link fence panels?",
					answer:
						"Above-ground panel stands with sandbags typically do not need locates. If the site requires in-ground driven posts, Iowa One Call / JULIE (811) locates must be marked before install.",
				},
				{
					question: "Can privacy screen be installed on windy Quad Cities jobsites?",
					answer:
						"Many providers supply 85–90% knitted HDPE windscreen and extra weighting or wind braces for exposed runs. Confirm the wind plan with the rental company.",
				},
				{
					question: "How quickly can panels be relocated or picked up?",
					answer:
						"Relocation and pickup timing depends on the provider's schedule. Include your target date in the request so they can confirm.",
				},
			],
			llmsSummary:
				"Request 6'×12' and 8'×10' galvanized temporary chain-link fence panels, drive gates, weighted stands, and privacy screen for Quad Cities (IA/IL) jobsites. Local rental providers follow up with availability and pricing.",
		},
		{
			slug: "ground-protection-mats-rental",
			kind: "equipment",
			navLabel: "Ground Protection Mats",
			icon: "mats",
			defaultEquipmentInterest: "Ground Protection Mats",
			seo: {
				title: "Ground Mat Rental Quad Cities | QC Jobsite",
				description:
					"Request 4'×8' HDPE ground protection mats for Davenport, Bettendorf, Moline, Rock Island, and East Moline turf, mud, and easement access.",
				ogTitle: "HDPE Ground Protection Mat Rental — Quad Cities (IA/IL)",
				ogDescription:
					"Match with local providers for 4'×8' interlocking HDPE mats across Davenport, Bettendorf, Moline, Rock Island, and East Moline.",
			},
			hero: {
				eyebrow: "QUAD CITIES GROUND PROTECTION MAT RENTAL · IA / IL",
				headline: "Heavy-Duty HDPE Ground Protection Mats for Quad Cities Jobsites.",
				answerSummary:
					"Request 4'×8'×0.5\" interlocking HDPE ground protection mats for Davenport, Bettendorf, Moline, Rock Island, and East Moline. Local rental providers follow up with availability and pricing for temporary roadways over mud or finished turf.",
				ctaLabel: "Request Mat Quotes",
				highlights: [
					{ value: "4' × 8' × 0.5\"", label: "32 sq. ft. Per Mat" },
					{ value: "80–120 Ton*", label: "Static Load Rating" },
					{ value: "~86 lbs", label: "2-Person Deployable" },
					{ value: "Pallet–Truck", label: "Typical Order Scale" },
				],
			},
			specsSection: {
				eyebrow: "HDPE MAT TECHNICAL SPECIFICATIONS",
				heading: "Traction Over Mud, Clay & Finished Turf.",
				subheading:
					"These are common HDPE mat specs. Local providers confirm the exact product, connectors, and delivery method.",
				rows: [
					{
						label: "Dimensions & Footprint",
						value: "4' × 8' × 0.5\" solid HDPE sheet (32 sq. ft. coverage per mat)",
						note: "Eight mats laid side-by-side create an 8' wide × 32' long single-lane equipment roadway.",
					},
					{
						label: "Unit Weight & Handling",
						value: "~86 lbs per mat with molded hand-holds",
						note: "Two crew members can often deploy or reposition mats by hand.",
					},
					{
						label: "Static Load Capacity",
						value: "Up to 80–120 tons static (*subgrade & soil-moisture dependent)",
						note: "Distributes wheel, outrigger, and track pressure on soft Midwest clay.",
					},
					{
						label: "Dual-Sided Tread Pattern",
						value: "Aggressive cleat traction side + low-profile pedestrian diamond side",
						note: "Flip for heavy machinery or pedestrian event walkways.",
					},
					{
						label: "Interlocking Connectors",
						value: "2-way & 4-way steel or HDPE turn-a-link connectors",
						note: "Locks adjacent mats together so turning wheels do not kick panels out of alignment.",
					},
					{
						label: "Weather & Chemical Resistance",
						value: "Waterproof, UV-stabilized, non-conductive HDPE",
						note: "Used for spring thaw mud, utility easements, and freeze-thaw seasons.",
					},
				],
			},
			useCasesSection: {
				eyebrow: "COMMON QUAD CITIES APPLICATIONS",
				heading: "Temporary Roadways for Turf, Mud & Staging.",
				subheading:
					"Share mat count, access limits, and timing so a local provider can quote delivery.",
				items: [
					{
						title: "Utility Easements & Residential Access",
						description:
							"Protect lawns, driveways, and park trails in Bettendorf, Davenport, and Moline while running bucket trucks and mini-excavators.",
						typicalOrder: "20–60 mats (80'–240' single-lane trackway) + 2-way links",
					},
					{
						title: "Muddy Staging Pads & Boom Lift Access",
						description:
							"Build a work pad for scissor lifts, telehandlers, and material laydown during wet construction windows.",
						typicalOrder: "30–100 mats + 4-way turn-a-link connectors",
					},
					{
						title: "Parks, Campuses & Event Load-In Lanes",
						description:
							"Keep production trucks and forklifts off finished athletic fields and riverfront green space during setup and strike.",
						typicalOrder: "40–150 mats delivered palletized or crew-laid",
					},
				],
			},
			localDispatchSection: {
				eyebrow: "QUAD CITIES MAT REQUESTS",
				heading: "Ask Local Providers About Pallet or Laid Delivery.",
				body: "Submit the jobsite ZIP or city and approximate mat count. A local rental partner can follow up about palletized drops or crew-laid trackways in Scott County or Rock Island County.",
				bullets: [
					"Requests commonly cover Davenport, Bettendorf, Moline, Rock Island, East Moline, and nearby towns.",
					"Weekly and monthly terms are confirmed by the provider.",
					"You can also request temporary fencing and LED light towers in the same form.",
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
						"HDPE mats handle many rubber-tired trucks, skid steers, boom lifts, and rubber-tracked machines. For steel-grouser tracks or high-PSI crane outriggers, ask the provider about double-layering or heavier pad options.",
				},
				{
					question: "Are connectors included with mat rentals?",
					answer:
						"Many providers supply 2-way and 4-way turn-a-link connectors sized to the layout. Confirm what is included in the quote.",
				},
				{
					question: "How long can mats stay on finished grass without killing the turf?",
					answer:
						"For healthy turf in warm months, mats are often lifted or shifted every 3–5 days so grass gets sunlight and airflow. On easements where re-seeding is already planned, mats may stay down longer.",
				},
			],
			llmsSummary:
				"Request interlocking 4'×8'×0.5\" HDPE ground protection mats with 2-way/4-way connectors for Quad Cities (IA/IL) temporary roadways, turf preservation, and muddy staging pads. Local rental providers follow up with availability and pricing.",
		},
		{
			slug: "light-tower-rental",
			kind: "equipment",
			navLabel: "Light Towers",
			icon: "light-tower",
			defaultEquipmentInterest: "Light Towers",
			seo: {
				title: "Light Tower Rental Quad Cities | QC Jobsite",
				description:
					"Request 30ft towable LED and hybrid light towers for Davenport, Bettendorf, Moline, Rock Island, and East Moline night work.",
				ogTitle: "Towable LED Light Tower Rental — Quad Cities (IA/IL)",
				ogDescription:
					"Match with local providers for 30' vertical-mast LED and hybrid light towers across the Quad Cities.",
			},
			hero: {
				eyebrow: "QUAD CITIES LIGHT TOWER RENTAL · IA / IL",
				headline: "Towable 30ft LED & Hybrid Light Tower Rental in the Quad Cities.",
				answerSummary:
					"Request DOT road-towable 30ft vertical-mast LED light towers for Davenport, Bettendorf, Moline, Rock Island, and East Moline night paving, winter shifts, security yards, and evening events. Local rental providers follow up with availability and pricing.",
				ctaLabel: "Request Tower Quotes",
				highlights: [
					{ value: "30' Mast", label: "355° Vertical Rotation" },
					{ value: "150,000+ lm", label: "4× High-Output LED" },
					{ value: "150–200+ hr", label: "Typical Fuel Runtime" },
					{ value: "Diesel / Hybrid", label: "Common Power Options" },
				],
			},
			specsSection: {
				eyebrow: "LIGHT TOWER TECHNICAL SPECIFICATIONS",
				heading: "Dusk-to-Dawn Site Illumination Specs.",
				subheading:
					"These are common light-tower specs. Local providers confirm the exact model, runtime, and delivery.",
				rows: [
					{
						label: "Mast Height & Rotation",
						value: "30' galvanized vertical mast with 355° non-continuous rotation",
						note: "Compact vertical footprint for highway shoulders and jobsite gates.",
					},
					{
						label: "LED Fixture Output",
						value: "4 × 320W–350W commercial LED floodlights (150,000+ lumens total)",
						note: "Coverage depends on mast height, terrain, and fixture angle.",
					},
					{
						label: "Tier 4 Final Diesel Option",
						value: "150–200+ hours continuous runtime per fuel tank",
						note: "Often used for multi-week night construction and laydown yard lighting.",
					},
					{
						label: "Quiet Hybrid-Battery Option",
						value: "Near-silent battery LED operation with automatic recharge cycles",
						note: "Often preferred near homes, hospitals, campuses, and evening events.",
					},
					{
						label: "Automated Controls",
						value: "Programmable dusk-to-dawn photocell + digital timer",
						note: "Turns lights on and off without a crew visit at sunset.",
					},
					{
						label: "Trailer & Stabilization",
						value: "DOT road-towable trailer with 4-point leveling outriggers",
						note: "Stabilization jacks support elevated mast operation on open sites.",
					},
				],
			},
			useCasesSection: {
				eyebrow: "NIGHT SHIFT & EVENT DEPLOYMENTS",
				heading: "Lighting Requests From 1 Tower to Corridor Work.",
				subheading:
					"Share tower count, diesel vs hybrid preference, and timing so a local provider can quote.",
				items: [
					{
						title: "Night Highway, Bridge & Paving Crews",
						description:
							"LED coverage along I-74, I-80, I-280, and municipal resurfacing projects.",
						typicalOrder: "4–10 vertical-mast LED towers on weekly or monthly cycle",
					},
					{
						title: "Winter Shifts & Jobsite Security Compounds",
						description:
							"Lighting for early starts, dark winter afternoons, and commercial laydown yards.",
						typicalOrder: "1–3 diesel LED towers with dusk-to-dawn photocell",
					},
					{
						title: "Evening Festivals, Parking & Storm Restoration",
						description:
							"Quiet hybrid towers for crowd egress, or diesel units for overnight utility restoration.",
						typicalOrder: "2–6 hybrid or diesel towers with delivery & pickup",
					},
				],
			},
			localDispatchSection: {
				eyebrow: "QUAD CITIES LIGHT TOWER REQUESTS",
				heading: "Local Providers Confirm Delivery & Placement.",
				body: "Submit the jobsite ZIP or city and how many towers you need. A local rental partner can follow up about delivery, leveling, photocell settings, and pickup.",
				bullets: [
					"Requests commonly cover Davenport, Bettendorf, Moline, Rock Island, and East Moline.",
					"Weekly and monthly terms are confirmed by the provider.",
					"You can also request temporary fencing and HDPE ground mats in the same form.",
				],
			},
			faqs: [
				{
					question: "How much area does one 30ft LED light tower illuminate?",
					answer:
						"A 4× LED 150,000+ lumen tower provides task lighting over a concentrated work zone and usable perimeter or parking illumination across roughly 4–5+ acres depending on mast height, terrain, and fixture angle.",
				},
				{
					question: "How long does a diesel LED light tower run between refuels?",
					answer:
						"Modern Tier 4 Final diesel LED towers typically run 150–200+ hours on a single tank. Confirm runtime and refuel responsibility with the provider.",
				},
				{
					question: "When should I request a hybrid-battery light tower instead of diesel?",
					answer:
						"Ask about hybrid-battery LED towers when low noise or limited exhaust matters—such as evening public events, residential utility work, hospital campuses, or indoor/semi-enclosed staging areas.",
				},
				{
					question: "Do providers deliver and pick up, or can a jobsite crew tow the units?",
					answer:
						"Many local companies offer jobsite delivery and pickup. DOT-towable trailers also allow on-site repositioning. Confirm the arrangement in the quote.",
				},
			],
			llmsSummary:
				"Request 30' vertical-mast towable LED light towers (diesel or hybrid, dusk-to-dawn photocells) for Quad Cities (IA/IL) jobsites. Local rental providers follow up with availability and pricing.",
		},
		{
			slug: "quad-cities-service-area",
			kind: "service-area",
			navLabel: "Quad Cities Service Area",
			defaultEquipmentInterest: "Full Site Package",
			seo: {
				title: "Quad Cities Service Area | QC Jobsite Rentals",
				description:
					"Request jobsite rentals across Davenport, Bettendorf, Moline, Rock Island, and East Moline, plus Cedar Rapids corridor coverage.",
				ogTitle: "Quad Cities (IA/IL) Jobsite Rental Requests",
				ogDescription:
					"Match with local providers for fencing, mats, lights, lifts, and site services across the Quad Cities.",
			},
			hero: {
				eyebrow: "QUAD CITIES COVERAGE · IOWA & ILLINOIS",
				headline: "Quad Cities Jobsite Equipment Rental Requests (IA & IL).",
				answerSummary:
					"QC Jobsite Rentals collects requests from contractors, civil crews, utilities, municipalities, and event producers on both sides of the Mississippi River. Local rental providers follow up about fencing, mats, lights, lifts, and site services in Davenport, Bettendorf, Moline, Rock Island, East Moline, and nearby communities. Cedar Rapids corridor jobsites are covered on the Eastern Iowa pages.",
				ctaLabel: "Request Local Availability",
				highlights: [
					{ value: "5 Core Cities", label: "IA & IL Quad Cities" },
					{ value: "2 Counties", label: "Scott IA & Rock Island IL" },
					{ value: "IA / IL", label: "Bi-State Jobsites" },
					{ value: "Local", label: "Providers Follow Up" },
				],
			},
			specsSection: {
				eyebrow: "SERVICE AREA MATRIX",
				heading: "Iowa & Illinois Jobsites on One Request.",
				subheading:
					"Share the city or ZIP. Local rental partners confirm whether they can serve that jobsite and what they can quote.",
				rows: [
					{
						label: "Davenport, IA",
						value: "Commercial, industrial, and riverfront jobsites",
						note: "Eastern Iowa Industrial Center, I-80/US-61 corridors, downtown commercial builds, and riverfront venues.",
					},
					{
						label: "Bettendorf, IA",
						value: "Commercial corridors and municipal projects",
						note: "I-74 corridor, 53rd Ave & Middle Rd retail/medical sites, sports complexes, and municipal parks.",
					},
					{
						label: "Moline, IL",
						value: "Manufacturing, commercial, and airport-area sites",
						note: "John Deere Rd (IL-5), Quad Cities International Airport area, manufacturing plants, and riverfront sites.",
					},
					{
						label: "Rock Island, IL",
						value: "Civil, utility, and public works jobsites",
						note: "Industrial west-end, municipal water/sewer upgrades, campus construction, and utility rights-of-way.",
					},
					{
						label: "East Moline, IL",
						value: "Heavy industrial and riverfront development",
						note: "IL-92 industrial parks, Bend riverfront developments, warehouse yards, and utility work.",
					},
					{
						label: "Surrounding Communities",
						value: "Eldridge, LeClaire, Silvis, Milan, Coal Valley & nearby corridors",
						note: "Include the site ZIP so a provider can confirm coverage and freight.",
					},
				],
			},
			useCasesSection: {
				eyebrow: "COMBINED QUAD CITIES REQUESTS",
				heading: "Ask About Perimeter, Ground Access & Lighting Together.",
				subheading:
					"One request can cover fencing, mats, and light towers so local providers can quote a combined package.",
				items: [
					{
						title: "Commercial Groundbreaking Bundle",
						description:
							"Perimeter control, muddy entrance aprons, and laydown yard lighting at the start of mobilization.",
						typicalOrder: "600–1,500 lf temp fence + 30 HDPE mats + 2 LED towers",
					},
					{
						title: "Utility & Right-of-Way Response Bundle",
						description:
							"Turf protection and wet-easement access across Davenport, Bettendorf, Moline, and Rock Island, plus night lighting.",
						typicalOrder: "40–100 HDPE mats + trench fence panels + 2–4 LED towers",
					},
					{
						title: "Municipal & Riverfront Event Bundle",
						description:
							"Crowd-control chain-link, turf-safe load-in lanes, and quieter lighting for evening egress.",
						typicalOrder: "800+ lf screened fence + turf mats + hybrid towers",
					},
				],
			},
			localDispatchSection: {
				eyebrow: "LOCAL PROJECT SUPPORT",
				heading: "A Matching Service for Iowa & Illinois Jobsites.",
				body: "Whether you are bidding a Scott County public works project or mobilizing an industrial shutdown in Rock Island County, submit the request here. Local rental companies follow up with availability, paperwork, and pricing.",
				bullets: [
					"Providers confirm weekly and monthly rental cycles.",
					"Insurance documents and account terms come from the rental company you choose.",
					"Questions about this matching service can go to hello@qcjobsiterentals.com.",
				],
			},
			faqs: [
				{
					question: "Which cities are included in Quad Cities rental requests?",
					answer:
						"Requests commonly cover Davenport and Bettendorf in Iowa plus Moline, Rock Island, and East Moline in Illinois—along with nearby communities including Eldridge, LeClaire, Silvis, Milan, and Coal Valley.",
				},
				{
					question: "Do providers charge extra to cross between Iowa and Illinois jobsites?",
					answer:
						"Delivery pricing is set by the rental company. Include the jobsite city or ZIP so they can confirm coverage and any freight.",
				},
				{
					question: "Can I request fencing, ground mats, and light towers together?",
					answer:
						"Yes. Choose Full Site Package or list each item so a local provider can quote a combined request.",
				},
				{
					question: "Can I request equipment outside the immediate Quad Cities metro?",
					answer:
						"Yes. Cedar Rapids, Palo, Marion, Hiawatha, North Liberty, and Iowa City have dedicated coverage pages. For other Eastern Iowa or Western Illinois jobsites, include the site ZIP so providers can confirm coverage.",
				},
			],
			llmsSummary:
				"Quad Cities (IA/IL) rental matching covering Davenport, Bettendorf, Moline, Rock Island, East Moline, Scott County, and Rock Island County. Local providers follow up on fencing, mats, lights, lifts, and site services. Cedar Rapids corridor coverage is listed on separate Eastern Iowa pages.",
		},
		...cedarRapidsCorridorPages,
	],

	footerCta: {
		eyebrow: "REQUEST QUAD CITIES & CEDAR RAPIDS AVAILABILITY",
		heading: "Need Jobsite Equipment on Your Next Quad Cities or Cedar Rapids Job?",
		subheading:
			"Share the jobsite and equipment. A local rental partner may contact you with availability and pricing.",
		ctaLabel: "Request Local Quotes",
	},

	legal: {
		privacy: {
			title: "Privacy Policy",
			effectiveDate: "December 29, 2026",
			sections: [
				{
					heading: "Information We Collect",
					body: "When you submit a request on QC Jobsite Rentals (qcjobsiterentals.com), we collect the name, phone number, email address, jobsite ZIP or city, equipment needed, job timing, and any optional note you provide. We also record basic request attribution such as UTM campaign parameters, referring page, and approximate region or city.",
				},
				{
					heading: "How We Use and Share Your Information",
					body: "We use submitted information to match your request with local rental companies and partners. Those partners may contact you by phone, text, or email about availability and pricing for the equipment you requested. We do not sell your information to unrelated third-party data brokers.",
				},
				{
					heading: "Consent to Be Contacted",
					body: "By submitting the form, you agree that a local rental partner may contact you by phone, text, or email about this request. We store a consent flag and timestamp with the lead.",
				},
				{
					heading: "Data Retention & Removal",
					body: "You may request deletion of your contact information at any time by emailing hello@qcjobsiterentals.com. We remove records promptly upon request.",
				},
			],
		},
		terms: {
			title: "Terms of Service",
			effectiveDate: "December 29, 2026",
			sections: [
				{
					heading: "Matching Service",
					body: "QC Jobsite Rentals is a lead-matching website for Quad Cities and Cedar Rapids corridor jobsites. We do not own, warehouse, or dispatch rental equipment. Local rental companies confirm inventory, pricing, delivery, and contract terms.",
				},
				{
					heading: "Informational Specifications",
					body: "Equipment specifications and typical packages on qcjobsiterentals.com are for planning and quote-request purposes. Final rental pricing, delivery scheduling, and site-specific requirements are confirmed by the rental provider.",
				},
				{
					heading: "Site Conditions & Safety",
					body: "Ground protection mat load capacities depend on underlying soil and subgrade conditions. Customers are responsible for underground utility locates (811) prior to driven fence post installation and for site access clearance during delivery and pickup.",
				},
				{
					heading: "Limitation of Liability",
					body: "Use of this website does not create an equipment reservation or binding rental contract. Any rental agreement is between you and the provider that fulfills the request.",
				},
			],
		},
	},
};
