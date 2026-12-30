import type { HousingSiteConfig } from "../housing-schema.ts";
import { crewLivingTowns } from "./towns.ts";

export const CREW_LIVING_JOBSITE_EQUIPMENT_URL =
	"https://qcjobsiterentals.com/cedar-rapids-jobsite-rentals";

export const cedarRapidsCrewLivingConfig: HousingSiteConfig = {
	template: "housing",
	slug: "cedarrapidscrewliving",
	workerName: "cedarrapidscrewliving",
	primaryDomain: "cedarrapidscrewliving.com",
	customDomains: ["cedarrapidscrewliving.com", "www.cedarrapidscrewliving.com"],
	lastModified: "2026-12-30",
	deploy: {
		d1DatabaseId: "00000000-0000-4000-8000-0000000000c1",
		d1DatabaseName: "crewliving-leads",
		migrationsDir: "./migrations/crewliving",
		leadAlertFrom: "hello@cedarrapidscrewliving.com",
		leadAlertFromName: "Cedar Rapids Crew Living",
	},
	brand: {
		name: "Cedar Rapids Crew Living",
		shortMark: "CR",
		tagline: "Crew housing requests for Cedar Rapids data center workers",
		regionLabel: "Cedar Rapids & nearby towns",
		contactEmail: "hello@cedarrapidscrewliving.com",
		responseSla: "Local housing providers follow up",
	},
	theme: {
		accent: "#c4a35a",
		accentHover: "#a6853d",
		accentInk: "#1b2a24",
		accentOnLight: "#7a5b1e",
		surfaceDark: "#1b3a32",
		surfaceDarkElevated: "#24483e",
	},
	seo: {
		title: "Furnished Crew Housing Cedar Rapids",
		description:
			"Tell us what you need for weekly or monthly crew stays near Cedar Rapids data center sites. Local housing providers may contact you.",
		ogTitle: "Cedar Rapids Crew Housing for Data Center Workers",
		ogDescription:
			"Furnished weekly and monthly stay requests for crews of 1–6. Matching service only; we do not operate housing.",
		ogImagePath: "/brands/cedarrapidscrewliving/og-image.svg",
		canonicalUrl: "https://cedarrapidscrewliving.com",
	},
	crossLinks: [
		{
			label: "Need jobsite equipment? →",
			href: CREW_LIVING_JOBSITE_EQUIPMENT_URL,
		},
	],
	hero: {
		eyebrow: "CEDAR RAPIDS DATA CENTER CREW HOUSING",
		headline: "Furnished rentals and crew housing near Cedar Rapids job sites.",
		subheadline:
			"Out-of-town crews building the Cedar Rapids data center campuses can tell us what they need: weekly or monthly stays, furnished units, utilities, truck or trailer parking, and rooms for 1–6 people. Local housing providers with availability may contact you. We do not own or operate housing.",
		ctaLabel: "Request Housing Follow-Up",
		microcopy:
			"No spam. A local housing provider may contact you about this request if they have availability.",
		metrics: [
			{ value: "1–6", label: "Crew size on the form" },
			{ value: "Weekly", label: "Or monthly stay length" },
			{ value: "17 towns", label: "Cedar Rapids & nearby" },
			{ value: "Local", label: "Providers follow up" },
		],
		highlights: [
			{ label: "Stay type", value: "Furnished weekly or monthly" },
			{ label: "Often requested", value: "Utilities & truck parking" },
			{ label: "Job sites", value: "Big Cedar now · Palo 2027" },
			{ label: "Our role", value: "Matching, not a landlord" },
		],
	},
	leadForm: {
		namePlaceholder: "Your name",
		phonePlaceholder: "Phone",
		emailPlaceholder: "Email",
		notePlaceholder: "Optional note (shift, parking, or other details)",
		employerPlaceholder: "Employer or contractor (optional)",
		stayLengthOptions: ["1–2 weeks", "3–4 weeks", "1–2 months", "3+ months", "Not sure yet"],
		partySizeOptions: ["1", "2", "3", "4", "5", "6", "More than 6"],
		budgetOptions: [
			"Under $1,500 / month",
			"$1,500–$2,000 / month",
			"$2,000–$2,500 / month",
			"$2,500–$3,500 / month",
			"$3,500+ / month",
			"Prefer not to say",
		],
		areaOptions: [
			"Cedar Rapids",
			"Fairfax",
			"Walford",
			"Swisher",
			"Shueyville",
			"Ely",
			"Amana Colonies",
			"North Liberty",
			"Iowa City",
			"Palo",
			"Center Point",
			"Shellsburg",
			"Urbana",
			"Robins",
			"Vinton",
			"Marion",
			"Hiawatha",
			"Open to nearby towns",
		],
		jobSiteOptions: ["QTS / Google Big Cedar", "Google Palo", "Other / unknown"],
		needOptions: ["Truck/trailer parking", "Pets", "Private rooms"],
		consentText:
			"I agree that local housing providers may contact me by phone, text, or email about this request.",
	},
	providerForm: {
		namePlaceholder: "Your name",
		companyPlaceholder: "Company or property name",
		phonePlaceholder: "Phone",
		emailPlaceholder: "Email",
		townsPlaceholder: "Towns or areas you serve",
		notePlaceholder: "Optional note (unit types, parking, pets, or stay length)",
		propertyTypeOptions: [
			"Furnished rental",
			"Extended-stay hotel",
			"RV park / long-term camping",
			"Rooms",
			"Corporate / travel housing",
			"Other",
		],
		consentText: "I agree Cedar Rapids Crew Living may contact me about crew housing leads.",
		ctaLabel: "Send provider interest",
	},
	notFound: {
		title: "Page Not Found | Cedar Rapids Crew Living",
		description:
			"That page is not on Cedar Rapids Crew Living. Browse town pages, the crew housing guide, or the request form.",
		heading: "This page is not available.",
		body: "Use the links below to request crew housing follow-up, read the housing guide, or open a nearby town page.",
	},
	disclaimer:
		"Cedar Rapids Crew Living collects housing requests for data center crews. We do not own, lease, or operate housing. Local housing providers with availability may contact you.",
	sources: [
		{
			label: "Corridor Business: data center boom and housing squeeze",
			href: "https://corridorbusiness.com/data-center-boom-fuels-corridor-jobs-and-a-housing-squeeze/",
		},
		{
			label: "KCRG: data center workers fill Eastern Iowa campgrounds",
			href: "https://www.kcrg.com/2026/06/11/were-practically-full-data-center-workers-fill-eastern-iowa-campgrounds/",
		},
	],
	towns: crewLivingTowns,
	guidePage: {
		slug: "data-center-crew-housing-guide",
		navLabel: "Housing Guide",
		seo: {
			title: "Data Center Crew Housing Guide | Cedar Rapids",
			description:
				"Compare furnished rentals, extended stay, RV camping, and rooms near Cedar Rapids. What to ask, and scams to avoid.",
			ogTitle: "Data Center Crew Housing Guide",
			ogDescription:
				"A practical guide to crew housing options around Cedar Rapids, including questions to ask and common scams.",
		},
		eyebrow: "CREW HOUSING GUIDE",
		headline: "Data center crew housing guide for the Cedar Rapids area.",
		intro:
			"This guide is for out-of-town construction crews who need a place to stay while working Cedar Rapids data center projects. It describes common housing types and questions to ask. It is not a listing of open units, and Cedar Rapids Crew Living does not operate housing.",
		sections: [
			{
				heading: "Furnished rentals",
				body: "A furnished house, apartment, or townhome can work for a crew that wants a kitchen, laundry, and parking for work trucks. Ask whether utilities are included, how many people the lease allows, and whether the furniture is actually in the unit on move-in day.",
				bullets: [
					"Confirm weekly vs monthly terms in writing.",
					"Ask about driveway or off-street parking for trucks and trailers.",
					"Get the deposit, fees, and notice period before you send money.",
				],
			},
			{
				heading: "Extended-stay hotels",
				body: "Extended-stay hotels are often the fastest option for a short mobilization. They usually include furniture and housekeeping on a set schedule. They can cost more than a monthly rental, and truck parking varies by property.",
				bullets: [
					"Ask about weekly rates, occupancy limits, and kitchenettes.",
					"Confirm whether work trucks or trailers are allowed on site.",
					"Get the cancellation policy before the crew travels.",
				],
			},
			{
				heading: "RV parks and long-term camping",
				body: "Some crews use RVs or campers when rentals are tight. Local reporting in 2026 said Eastern Iowa campgrounds were nearly full with data center workers. Ask about hookups, winter rules, and whether long-term stays are allowed.",
				bullets: [
					"Do not assume a park has space because it is listed online.",
					"Confirm electric, water, sewer, and overnight guest rules.",
					"Ask how weather closures or site moves are handled.",
				],
			},
			{
				heading: "Rooms",
				body: "A private or shared room can work for one or two people who do not need a full unit. Clarify kitchen access, quiet hours, parking, and whether the rest of the house is occupied.",
				bullets: [
					"Ask who else lives on site.",
					"Confirm laundry, storage, and overnight guest rules.",
					"Get the weekly or monthly price and what it includes.",
				],
			},
			{
				heading: "What to ask before you commit",
				body: "Housing around an active construction market moves quickly. A complete question list helps you compare options without relying on a verbal promise.",
				bullets: [
					"Exact address or general location, and whether the unit is furnished.",
					"Move-in date, minimum stay, and total cost including utilities and fees.",
					"Parking for trucks or trailers, pet rules, and occupancy limit.",
					"Who holds the deposit and how you get it back.",
				],
			},
			{
				heading: "Scams to avoid",
				body: "Tight markets attract fake listings. Treat pressure to pay immediately, especially by wire, gift card, or crypto, as a warning sign.",
				bullets: [
					"Do not send a deposit before you can verify the owner or manager.",
					"Be wary of prices far below similar stays, or listings that reuse photos.",
					"Avoid anyone who refuses a call, a lease, or a written receipt.",
					"Cedar Rapids Crew Living will not ask you to pay this website for a rental.",
				],
			},
		],
		faqs: [
			{
				question: "Does this guide list available housing?",
				answer:
					"No. It explains common options and questions to ask. Submit a request if you want local housing providers with availability to contact you.",
			},
			{
				question: "Are RV parks a reliable fallback?",
				answer:
					"Some crews use RV parks, but local reporting has said Eastern Iowa campgrounds were nearly full with data center workers. Confirm space directly with the park.",
			},
		],
		llmsSummary:
			"Guide to Cedar Rapids crew housing options: furnished rentals, extended stay, RV/long-term camping, and rooms, plus questions to ask and scams to avoid.",
	},
	providerPage: {
		slug: "for-housing-providers",
		navLabel: "For Providers",
		seo: {
			title: "List Crew Housing | Cedar Rapids Providers",
			description:
				"Landlords, hotels, RV parks, and travel-housing companies can ask to receive Cedar Rapids crew housing leads. No pricing is shown.",
			ogTitle: "For Housing Providers — Cedar Rapids Crew Leads",
			ogDescription:
				"Tell us about your property or rooms. We may contact you about crew housing requests. No rates are published here.",
		},
		eyebrow: "FOR HOUSING PROVIDERS",
		headline: "List your property and ask to receive crew leads.",
		intro:
			"If you are a landlord, property manager, extended-stay hotel, RV park, or corporate/travel housing company with availability around Cedar Rapids, send a short interest form. We may contact you about crew requests that match your area. This page does not show pricing, and submitting the form does not guarantee leads.",
		sections: [
			{
				heading: "Who this is for",
				body: "We sell or share crew housing leads with local housing providers. Typical partners include landlords, property managers, extended-stay hotels, RV parks, and corporate or travel housing companies.",
			},
			{
				heading: "What we need from you",
				body: "Tell us who you are, how to reach you, what kind of stays you offer, and which towns you serve. Do not send guest payment details through this form.",
			},
			{
				heading: "What this is not",
				body: "Cedar Rapids Crew Living does not operate your property, set your rates, or guarantee occupancy. You decide whether to contact a crew and on what terms.",
			},
		],
		faqs: [
			{
				question: "Is there a fee listed on this page?",
				answer:
					"No. This page does not show pricing. If we follow up, any commercial terms are discussed directly.",
			},
			{
				question: "Do I need to have units open today?",
				answer: "You can still send interest if you expect availability. Say so in the note.",
			},
		],
		llmsSummary:
			"Housing providers can submit interest to receive Cedar Rapids crew housing leads. No pricing is shown on the page.",
	},
	privacyPage: {
		slug: "privacy",
		navLabel: "Privacy",
		seo: {
			title: "Privacy Policy | Cedar Rapids Crew Living",
			description:
				"How Cedar Rapids Crew Living collects housing requests and shares them with local housing providers.",
			ogTitle: "Privacy Policy — Cedar Rapids Crew Living",
			ogDescription:
				"Privacy disclosure for crew housing requests, including sharing with local housing providers.",
		},
		eyebrow: "PRIVACY",
		headline: "Privacy policy",
		intro:
			"This policy explains what we collect when you submit a housing or provider form on cedarrapidscrewliving.com.",
		sections: [],
		faqs: [],
		llmsSummary:
			"Privacy policy for Cedar Rapids Crew Living, including sharing housing requests with local housing providers.",
		legal: {
			title: "Privacy Policy",
			effectiveDate: "December 30, 2026",
			sections: [
				{
					heading: "Information we collect",
					body: "When you submit a crew housing request, we collect your name, phone, email, move-in date, length of stay, number of people, budget range, preferred area, job site, optional employer or contractor, needs such as parking or pets, and any note. We also store the page you submitted from, consent, UTM parameters, referrer, and approximate location from the request. Provider interest forms collect contact details, company, property type, towns served, and an optional note.",
				},
				{
					heading: "How we use and share information",
					body: "We use housing requests to match crews with local housing providers, including landlords, property managers, extended-stay hotels, RV parks, and corporate or travel housing companies. Those providers may contact you about availability. We do not operate housing. We do not sell your information to unrelated data brokers.",
				},
				{
					heading: "Consent",
					body: "By submitting a form, you agree that local housing providers may contact you by phone, text, or email about the request. We store a consent flag and timestamp.",
				},
				{
					heading: "Retention and deletion",
					body: "You may request deletion of your contact information by emailing hello@cedarrapidscrewliving.com.",
				},
			],
		},
	},
	faqSection: {
		eyebrow: "CREW HOUSING QUESTIONS",
		heading: "Frequently asked questions",
		items: [
			{
				question: "Do you own or operate housing in Cedar Rapids?",
				answer:
					"No. Cedar Rapids Crew Living collects requests from crews and shares them with local housing providers. Those providers confirm availability and pricing.",
			},
			{
				question: "What kinds of stays can I request?",
				answer:
					"You can ask about furnished weekly or monthly stays, extended-stay hotels, RV or long-term camping, or rooms. Include crew size, parking, pets, and private-room needs.",
			},
			{
				question: "Where are the data center job sites?",
				answer:
					"QTS is building around 6200 76th Ave SW and Google is building at 5800 Edgewood Rd SW, both in southwest Cedar Rapids near The Eastern Iowa Airport. A Google Palo campus is planned at Palo Marsh Rd and Power Plant Rd, with construction expected to start in 2027.",
			},
			{
				question: "Is housing tight right now?",
				answer:
					"Local reporting in 2026 described sharply higher Cedar Rapids rents and RV parks nearly full with data center workers. Search nearby towns as well as the city, and do not assume a specific unit is open.",
			},
			{
				question: "Who will contact me?",
				answer:
					"A local housing provider with availability may contact you by phone, text, or email. We do not guarantee a match.",
			},
		],
	},
	workflowSection: {
		eyebrow: "HOW MATCHING WORKS",
		heading: "Tell us what you need. Local providers follow up.",
		subheading: "This is a request form, not a booking engine. We do not hold rooms or quote rent.",
		steps: [
			{
				number: "01",
				title: "Send your stay details",
				description:
					"Share dates, crew size, preferred town, job site, and needs such as truck parking or pets.",
			},
			{
				number: "02",
				title: "Providers review the request",
				description:
					"Landlords, hotels, RV parks, and travel-housing companies can contact you if they have availability.",
			},
			{
				number: "03",
				title: "You confirm terms directly",
				description:
					"Price, deposit, parking, and house rules come from the provider, not from this website.",
			},
		],
	},
	optionsSection: {
		eyebrow: "COMMON CREW STAYS",
		heading: "What crews usually ask for.",
		subheading:
			"These are request types, not live inventory. A provider confirms what is actually available.",
		items: [
			{
				title: "Furnished weekly or monthly rentals",
				description:
					"Houses or apartments set up for a crew that wants a kitchen, laundry, and a longer stay.",
			},
			{
				title: "Extended-stay hotels",
				description:
					"A faster option for short mobilizations, with furniture and a simpler check-in.",
			},
			{
				title: "RV parks and long-term camping",
				description:
					"Used by some crews when rentals are tight. Confirm hookups and whether space is actually open.",
			},
			{
				title: "Rooms",
				description: "Private or shared rooms for smaller crews who do not need a full unit.",
			},
		],
	},
	footerCta: {
		eyebrow: "REQUEST HOUSING FOLLOW-UP",
		heading: "Need a furnished crew stay near Cedar Rapids?",
		subheading:
			"Share dates, crew size, and preferred towns. Local housing providers with availability may contact you.",
		ctaLabel: "Request Housing Follow-Up",
	},
};
