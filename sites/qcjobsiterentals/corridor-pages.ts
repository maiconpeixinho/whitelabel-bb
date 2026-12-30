import type { ServicePageConfig } from "../schema.ts";

export const cedarRapidsCorridorPages: Array<ServicePageConfig> = [
	{
		slug: "cedar-rapids-jobsite-rentals",
		kind: "service-area",
		navLabel: "Cedar Rapids Jobsite Rentals",
		defaultEquipmentInterest: "Full Site Package",
		seo: {
			title: "Cedar Rapids Jobsite Rentals | QC Jobsite",
			description:
				"Request fencing, mats, lights, lifts, and site services for Cedar Rapids and Big Cedar / 76th Ave SW data center construction.",
			ogTitle: "Cedar Rapids & Big Cedar Jobsite Rental Requests",
			ogDescription:
				"Match with local rental providers for Cedar Rapids jobsites, including Big Cedar Industrial Center construction.",
		},
		hero: {
			eyebrow: "CEDAR RAPIDS · BIG CEDAR INDUSTRIAL CENTER",
			headline: "Cedar Rapids Jobsite Equipment Requests, Including Big Cedar.",
			answerSummary:
				"Request temporary fencing, ground protection mats, light towers, generators, lifts, telehandlers, storage containers, portable toilets, and dumpsters for Cedar Rapids jobsites. That includes data center construction around Big Cedar Industrial Center and 76th Ave SW. Local rental providers follow up with availability and pricing. QC Jobsite Rentals does not own or dispatch equipment.",
			ctaLabel: "Request Cedar Rapids Quotes",
			highlights: [
				{ value: "Cedar Rapids", label: "City & Metro Jobsites" },
				{ value: "76th Ave SW", label: "Big Cedar Construction" },
				{ value: "Linn County", label: "Eastern Iowa Coverage" },
				{ value: "Local", label: "Providers Follow Up" },
			],
		},
		specsSection: {
			eyebrow: "CEDAR RAPIDS REQUEST COVERAGE",
			heading: "City Jobsites and Southwest Data Center Construction.",
			subheading:
				"Share the jobsite ZIP or nearest intersection. Local providers confirm whether they can serve that Cedar Rapids site.",
			rows: [
				{
					label: "Cedar Rapids city jobsites",
					value: "Commercial, municipal, industrial, and utility work",
					note: "Downtown, northeast industrial areas, and neighborhood utility projects.",
				},
				{
					label: "Big Cedar Industrial Center",
					value: "Southwest Cedar Rapids near The Eastern Iowa Airport",
					note: "Includes construction activity around 76th Ave SW.",
				},
				{
					label: "QTS campus area",
					value: "About 6200 76th Ave SW",
					note: "Active data center construction. Include the gate or staging area in the request.",
				},
				{
					label: "Google campus area",
					value: "5800 Edgewood Rd SW",
					note: "Southwest Cedar Rapids construction near the airport corridor.",
				},
				{
					label: "Airport & industrial approaches",
					value: "Wright Brothers Blvd and nearby industrial streets",
					note: "Ask providers about delivery windows and site access rules.",
				},
				{
					label: "Nearby towns",
					value: "Fairfax, Palo, Marion, and Hiawatha",
					note: "Use the dedicated Palo and Marion/Hiawatha pages for those metros.",
				},
			],
		},
		useCasesSection: {
			eyebrow: "COMMON CEDAR RAPIDS REQUESTS",
			heading: "Perimeter, Access, Power & Crew Support.",
			subheading:
				"Data center and commercial sites often need more than one rental category. List everything on one request.",
			items: [
				{
					title: "Southwest construction perimeters",
					description:
						"Temporary fence, privacy screen, and gates around laydown yards and active work zones near 76th Ave SW and Edgewood Rd SW.",
					typicalOrder: "Fence runs, gates, and screened panels as quoted by the provider",
				},
				{
					title: "Mud, turf, and haul-road access",
					description:
						"Ground protection mats for staging, crane pads, and temporary access over soft ground on large industrial sites.",
					typicalOrder: "Mat quantities confirmed after the provider reviews access",
				},
				{
					title: "Night work and crew support",
					description:
						"Light towers, generators, lifts, toilets, dumpsters, and storage containers for long-duration construction.",
					typicalOrder: "A combined package quoted by the local rental company",
				},
			],
		},
		localDispatchSection: {
			eyebrow: "CEDAR RAPIDS MATCHING",
			heading: "Local Providers Confirm What They Can Deliver.",
			body: "Submit the Cedar Rapids jobsite and equipment list. A rental partner serving Linn County can follow up. This website does not own a yard, reserve inventory, or set rental prices.",
			bullets: [
				"Include whether the site is in Cedar Rapids proper or at Big Cedar / 76th Ave SW.",
				"Ask the provider about delivery access, after-hours swaps, and insurance documents.",
				"Palo, Marion/Hiawatha, and Iowa City/North Liberty have their own coverage pages.",
			],
		},
		faqs: [
			{
				question: "Do you rent equipment directly for Cedar Rapids data center sites?",
				answer:
					"No. QC Jobsite Rentals is a matching service. Local rental providers own the equipment and confirm availability, delivery, and pricing for Cedar Rapids and Big Cedar jobsites.",
			},
			{
				question: "Can I request equipment for 76th Ave SW or Edgewood Rd SW?",
				answer:
					"Yes. Include the jobsite address or nearest intersection, the equipment needed, and the start timing so a local provider can confirm access and delivery.",
			},
			{
				question: "What equipment can I request for a Cedar Rapids jobsite?",
				answer:
					"The form includes temporary fencing, ground protection mats, light towers, generators, scissor and boom lifts, telehandlers, storage containers, portable toilets, dumpsters, and a full site package.",
			},
			{
				question: "Is Fairfax included with Cedar Rapids requests?",
				answer:
					"Fairfax is immediately west of Cedar Rapids and close to the Big Cedar construction area. Include the Fairfax ZIP or city so providers can confirm coverage.",
			},
		],
		llmsSummary:
			"Cedar Rapids jobsite rental matching, including Big Cedar Industrial Center and 76th Ave SW data center construction. Local providers follow up on fencing, mats, lights, generators, lifts, telehandlers, containers, toilets, and dumpsters.",
	},
	{
		slug: "palo-jobsite-rentals",
		kind: "service-area",
		navLabel: "Palo Jobsite Rentals",
		defaultEquipmentInterest: "Full Site Package",
		seo: {
			title: "Palo IA Jobsite Rentals | QC Jobsite",
			description:
				"Request jobsite rentals in Palo, Iowa, including the planned Google Palo campus area at Palo Marsh Rd and Power Plant Rd.",
			ogTitle: "Palo, Iowa Jobsite Equipment Requests",
			ogDescription:
				"Match with local rental providers for Palo jobsites and the planned Palo Marsh Rd / Power Plant Rd campus area.",
		},
		hero: {
			eyebrow: "PALO, IOWA · NORTH OF CEDAR RAPIDS",
			headline: "Palo Jobsite Equipment Requests for Local Rental Providers.",
			answerSummary:
				"Request fencing, mats, lights, generators, lifts, and site services for Palo and nearby Linn County jobsites. Google has planned a campus near Palo Marsh Rd and Power Plant Rd, northeast of Palo, with construction expected to start in 2027. Local rental providers follow up with availability and pricing. This site does not own equipment.",
			ctaLabel: "Request Palo Quotes",
			highlights: [
				{ value: "Palo, IA", label: "Town & Nearby Jobsites" },
				{ value: "2027", label: "Planned Palo Campus Start" },
				{ value: "Linn County", label: "North Corridor Coverage" },
				{ value: "Local", label: "Providers Follow Up" },
			],
		},
		specsSection: {
			eyebrow: "PALO REQUEST NOTES",
			heading: "A Small Town Next to a Planned Large Campus.",
			subheading:
				"Palo requests should include the exact site, access road, and whether work is current or still being planned.",
			rows: [
				{
					label: "Palo community jobsites",
					value: "Town, township, and nearby rural sites",
					note: "Include the ZIP or nearest road so providers can confirm delivery.",
				},
				{
					label: "Planned Google Palo campus",
					value: "Palo Marsh Rd & Power Plant Rd",
					note: "Northeast of Palo. Construction is expected to start in 2027.",
				},
				{
					label: "North Cedar Rapids approaches",
					value: "Routes connecting Palo with Cedar Rapids and Hiawatha",
					note: "Ask providers about delivery timing on rural roads.",
				},
				{
					label: "Utility & civil work",
					value: "Power, road, and site-prep projects",
					note: "Mats, fence, lights, and toilets are common requests.",
				},
				{
					label: "Planning vs active work",
					value: "Say whether the start date is firm",
					note: "Providers can quote current jobs separately from 2027 planning.",
				},
				{
					label: "Related coverage",
					value: "Cedar Rapids, Hiawatha, and Marion",
					note: "Use those pages when the jobsite is inside those cities.",
				},
			],
		},
		useCasesSection: {
			eyebrow: "PALO JOBSITE USES",
			heading: "Plan for Access, Perimeter & Temporary Services.",
			subheading:
				"Rural and campus-adjacent sites often need delivery details that city jobsites do not.",
			items: [
				{
					title: "Site prep and early civil work",
					description:
						"Mats, fencing, and dumpsters for clearing, grading, and utility work around Palo.",
					typicalOrder: "Provider confirms quantities after reviewing access",
				},
				{
					title: "Future campus mobilization",
					description:
						"Contractors planning 2027 work can request quotes for fence, power, lifts, and crew services without treating this site as a rental yard.",
					typicalOrder: "Share the expected start window and equipment list",
				},
				{
					title: "Night and remote-site support",
					description:
						"Light towers, generators, toilets, and storage containers for sites with limited existing services.",
					typicalOrder: "Ask providers about fuel, pump-outs, and swap schedules",
				},
			],
		},
		localDispatchSection: {
			eyebrow: "PALO MATCHING",
			heading: "Include the Road, Not Just the Town Name.",
			body: "Palo sits north of Cedar Rapids. A local rental provider can follow up after you share the jobsite, equipment, and timing. QC Jobsite Rentals does not dispatch equipment to Palo or anywhere else.",
			bullets: [
				"Name Palo Marsh Rd, Power Plant Rd, or the actual jobsite address when you have it.",
				"If construction has not started, say the request is for planning.",
				"Cedar Rapids / Big Cedar requests belong on the Cedar Rapids page.",
			],
		},
		faqs: [
			{
				question: "Is the Google Palo campus under construction now?",
				answer:
					"Google has planned a Palo campus at Palo Marsh Rd and Power Plant Rd, northeast of Palo, with construction expected to start in 2027. Current Palo requests can still be submitted for other local jobsites.",
			},
			{
				question: "Can I request rentals for a Palo jobsite before 2027?",
				answer:
					"Yes. Submit the current jobsite and timing. Local providers confirm whether they can serve Palo now.",
			},
			{
				question: "Do you operate a rental yard in Palo?",
				answer:
					"No. This website matches requests with local rental providers. Those companies confirm inventory, delivery, and pricing.",
			},
			{
				question: "Should a Cedar Rapids data center request use the Palo page?",
				answer:
					"Use the Cedar Rapids page for Big Cedar / 76th Ave SW and Edgewood Rd SW. Use this page for Palo and the planned Palo Marsh Rd campus area.",
			},
		],
		llmsSummary:
			"Palo, Iowa jobsite rental matching, including the planned Google Palo campus at Palo Marsh Rd and Power Plant Rd with construction expected in 2027. Local providers follow up; this site does not own equipment.",
	},
	{
		slug: "marion-hiawatha-jobsite-rentals",
		kind: "service-area",
		navLabel: "Marion & Hiawatha Rentals",
		defaultEquipmentInterest: "Full Site Package",
		seo: {
			title: "Marion & Hiawatha Jobsite Rentals | QC",
			description:
				"Request fencing, lifts, mats, and site services for Marion and Hiawatha jobsites on the east and north sides of Cedar Rapids.",
			ogTitle: "Marion and Hiawatha Jobsite Equipment Requests",
			ogDescription:
				"Match with local rental providers for Marion and Hiawatha commercial, industrial, and municipal jobsites.",
		},
		hero: {
			eyebrow: "MARION & HIAWATHA · CEDAR RAPIDS METRO",
			headline: "Marion and Hiawatha Jobsite Equipment Requests.",
			answerSummary:
				"Request temporary fencing, mats, light towers, generators, lifts, telehandlers, containers, toilets, and dumpsters for Marion and Hiawatha. These cities sit on the east and north sides of Cedar Rapids and have their own commercial, industrial, and municipal work. Local rental providers follow up. QC Jobsite Rentals does not own or dispatch equipment.",
			ctaLabel: "Request Marion / Hiawatha Quotes",
			highlights: [
				{ value: "Marion", label: "East Metro Jobsites" },
				{ value: "Hiawatha", label: "North Metro Jobsites" },
				{ value: "Linn County", label: "Cedar Rapids Metro" },
				{ value: "Local", label: "Providers Follow Up" },
			],
		},
		specsSection: {
			eyebrow: "MARION & HIAWATHA COVERAGE",
			heading: "Two Metro Cities, Different Jobsite Patterns.",
			subheading:
				"Name the city and street so a provider can tell a Marion commercial site from a Hiawatha industrial yard.",
			rows: [
				{
					label: "Marion commercial corridors",
					value: "Retail, office, and municipal projects",
					note: "Often need fence, lifts, dumpsters, and toilets on tighter sites.",
				},
				{
					label: "Marion neighborhoods & utilities",
					value: "Street, water, and residential-adjacent work",
					note: "Ask about mats for turf and quieter equipment near homes.",
				},
				{
					label: "Hiawatha industrial parks",
					value: "Warehouse, manufacturing, and contractor yards",
					note: "Common requests include fence, containers, telehandlers, and lights.",
				},
				{
					label: "North-metro road corridors",
					value: "Routes linking Hiawatha with Cedar Rapids and Palo",
					note: "Include gate access and delivery hours.",
				},
				{
					label: "Shared metro crews",
					value: "Contractors working both cities in one week",
					note: "List both cities if the request covers more than one yard.",
				},
				{
					label: "Not a substitute for Big Cedar",
					value: "Southwest data center sites are in Cedar Rapids",
					note: "Use the Cedar Rapids page for 76th Ave SW and Edgewood Rd SW.",
				},
			],
		},
		useCasesSection: {
			eyebrow: "METRO REQUEST EXAMPLES",
			heading: "Match the Package to the City.",
			subheading: "Marion and Hiawatha share a metro, but site constraints are often different.",
			items: [
				{
					title: "Marion commercial build-outs",
					description:
						"Fence, lifts, dumpsters, and portable toilets for occupied corridors and municipal sites.",
					typicalOrder: "Provider confirms sizes after reviewing access and hours",
				},
				{
					title: "Hiawatha industrial yards",
					description:
						"Containers, telehandlers, fence, and light towers for warehouse and contractor sites.",
					typicalOrder: "Share pad space, gate width, and rental duration",
				},
				{
					title: "Utility work across both cities",
					description: "Mats, fence panels, and toilets for street and easement projects.",
					typicalOrder: "Include the street list or ZIP for each stop",
				},
			],
		},
		localDispatchSection: {
			eyebrow: "MARION & HIAWATHA MATCHING",
			heading: "One Request Can Name Both Cities.",
			body: "If a crew is working Marion one day and Hiawatha the next, say so in the note. Local providers confirm coverage. This website does not keep equipment in either city.",
			bullets: [
				"Marion requests often involve tighter commercial sites and public streets.",
				"Hiawatha requests often involve industrial parks and contractor yards.",
				"Cedar Rapids city and Big Cedar jobsites have a separate coverage page.",
			],
		},
		faqs: [
			{
				question: "Are Marion and Hiawatha covered separately from Cedar Rapids?",
				answer:
					"Yes. This page is for Marion and Hiawatha jobsites. Cedar Rapids and Big Cedar construction are covered on the Cedar Rapids page.",
			},
			{
				question: "Can one request cover both Marion and Hiawatha?",
				answer:
					"Yes. List both cities, the equipment, and the timing so a local provider can confirm whether one delivery plan works.",
			},
			{
				question: "Do you have a yard in Marion or Hiawatha?",
				answer:
					"No. QC Jobsite Rentals matches requests with local rental providers who own the equipment.",
			},
			{
				question: "What equipment can Marion or Hiawatha contractors request?",
				answer:
					"Fencing, mats, light towers, generators, scissor and boom lifts, telehandlers, storage containers, portable toilets, dumpsters, or a full site package.",
			},
		],
		llmsSummary:
			"Marion and Hiawatha jobsite rental matching on the east and north sides of Cedar Rapids. Local providers follow up on fencing, lifts, mats, lights, and site services.",
	},
	{
		slug: "iowa-city-north-liberty-jobsite-rentals",
		kind: "service-area",
		navLabel: "Iowa City & North Liberty",
		defaultEquipmentInterest: "Full Site Package",
		seo: {
			title: "Iowa City & North Liberty Rentals | QC",
			description:
				"Request jobsite rentals in Iowa City and North Liberty along the I-380 corridor south of Cedar Rapids.",
			ogTitle: "Iowa City and North Liberty Jobsite Requests",
			ogDescription:
				"Match with local rental providers for Iowa City and North Liberty commercial, campus-adjacent, and civil jobsites.",
		},
		hero: {
			eyebrow: "IOWA CITY & NORTH LIBERTY · I-380 CORRIDOR",
			headline: "Iowa City and North Liberty Jobsite Equipment Requests.",
			answerSummary:
				"Request fencing, mats, lights, generators, lifts, telehandlers, containers, toilets, and dumpsters for Iowa City and North Liberty. These Johnson County cities sit south of Cedar Rapids on the I-380 corridor and have campus-adjacent, commercial, and municipal work of their own. Local rental providers follow up. This site does not own equipment.",
			ctaLabel: "Request Iowa City Quotes",
			highlights: [
				{ value: "Iowa City", label: "Johnson County Seat" },
				{ value: "North Liberty", label: "I-380 Corridor City" },
				{ value: "South of CR", label: "Separate from Big Cedar" },
				{ value: "Local", label: "Providers Follow Up" },
			],
		},
		specsSection: {
			eyebrow: "IOWA CITY & NORTH LIBERTY COVERAGE",
			heading: "A South Corridor With Campus and Commercial Work.",
			subheading:
				"Johnson County jobsites are not the same as Cedar Rapids data center sites. Name the city and ZIP.",
			rows: [
				{
					label: "Iowa City commercial & civil",
					value: "Downtown, corridors, and city projects",
					note: "Often need fence, lifts, dumpsters, and toilets on constrained sites.",
				},
				{
					label: "Campus-adjacent work",
					value: "University-area construction and maintenance",
					note: "Ask providers about delivery windows and site rules.",
				},
				{
					label: "North Liberty commercial growth",
					value: "Retail, office, and municipal projects",
					note: "Sits between Cedar Rapids and Iowa City on I-380.",
				},
				{
					label: "Johnson County utilities",
					value: "Street, water, and easement work",
					note: "Mats and fence panels are common requests.",
				},
				{
					label: "Crews traveling from Cedar Rapids",
					value: "Contractors working both metros",
					note: "Say whether equipment must move between cities.",
				},
				{
					label: "Related coverage",
					value: "Cedar Rapids, Marion, and the Quad Cities",
					note: "Use the page that matches the actual jobsite city.",
				},
			],
		},
		useCasesSection: {
			eyebrow: "SOUTH CORRIDOR REQUESTS",
			heading: "Plan Around Campus Rules and I-380 Travel.",
			subheading:
				"Iowa City and North Liberty jobs often have tighter delivery windows than open industrial yards.",
			items: [
				{
					title: "Iowa City commercial and civic sites",
					description: "Lifts, fence, dumpsters, and toilets for downtown and corridor projects.",
					typicalOrder: "Provider confirms access, hours, and sizes",
				},
				{
					title: "North Liberty retail and municipal builds",
					description: "Fence, mats, lights, and crew services for growing commercial sites.",
					typicalOrder: "Share the pad location and start date",
				},
				{
					title: "Multi-city contractor packages",
					description:
						"Crews working Iowa City and Cedar Rapids can submit separate requests or note both cities.",
					typicalOrder: "Ask providers whether one rental term can cover both metros",
				},
			],
		},
		localDispatchSection: {
			eyebrow: "IOWA CITY & NORTH LIBERTY MATCHING",
			heading: "Johnson County Requests Stay on This Page.",
			body: "Submit the Iowa City or North Liberty jobsite and equipment list. A local rental provider can follow up. QC Jobsite Rentals does not own a Johnson County yard.",
			bullets: [
				"Name Iowa City or North Liberty rather than only “Cedar Rapids area.”",
				"Campus-adjacent sites should include delivery restrictions in the note.",
				"Big Cedar / 76th Ave SW requests belong on the Cedar Rapids page.",
			],
		},
		faqs: [
			{
				question: "Is Iowa City part of the Cedar Rapids data center coverage?",
				answer:
					"Iowa City and North Liberty are on the Eastern Iowa corridor south of Cedar Rapids. They have their own jobsites. Big Cedar construction is covered on the Cedar Rapids page.",
			},
			{
				question: "Can I request lifts and dumpsters for an Iowa City site?",
				answer:
					"Yes. The form includes scissor and boom lifts, dumpsters, and the other listed equipment. Local providers confirm what they can supply.",
			},
			{
				question: "Do you operate equipment in Iowa City or North Liberty?",
				answer:
					"No. This is a matching service. Local rental companies own the equipment and confirm pricing and delivery.",
			},
			{
				question: "Should a North Liberty request use the Cedar Rapids page?",
				answer:
					"Use this page for North Liberty and Iowa City. Use the Cedar Rapids page for Cedar Rapids and Big Cedar / 76th Ave SW.",
			},
		],
		llmsSummary:
			"Iowa City and North Liberty jobsite rental matching along the I-380 corridor south of Cedar Rapids. Local providers follow up on fencing, lifts, mats, lights, and site services.",
	},
];
