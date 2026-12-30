import type { HousingTownPage } from "../housing-schema.ts";

export const crewLivingTowns: Array<HousingTownPage> = [
	{
		slug: "fairfax",
		name: "Fairfax",
		navLabel: "Fairfax",
		seo: {
			title: "Fairfax Crew Housing Near Cedar Rapids",
			description:
				"Ask local providers about furnished crew housing in Fairfax, just west of Cedar Rapids and close to Big Cedar construction.",
			ogTitle: "Fairfax Crew Housing for Data Center Workers",
			ogDescription:
				"Tell us what you need in Fairfax. Local housing providers with availability may contact you.",
		},
		eyebrow: "FAIRFAX, IOWA · WEST OF CEDAR RAPIDS",
		headline: "Crew housing requests for Fairfax, next to the southwest job sites.",
		intro:
			"Fairfax sits immediately west of Cedar Rapids, close to Big Cedar Industrial Center and The Eastern Iowa Airport. Out-of-town crews often look here because the town is small, the job sites are nearby, and a short local trip can beat a longer commute from farther south. Cedar Rapids Crew Living does not own or operate housing. Tell us what you need and local housing providers with availability may contact you.",
		directionFromBigCedar:
			"From the QTS and Google campuses in southwest Cedar Rapids, Fairfax is generally west, just beyond the airport and 76th Ave SW construction area.",
		directionFromPalo:
			"From the planned Palo campus northeast of Palo, Fairfax is generally south and west, on the far side of Cedar Rapids.",
		housingNotes:
			"Expect a small-town mix of houses, some rentals, and limited hotel inventory compared with Cedar Rapids. Availability changes quickly when crews are in town, so share dates, crew size, and parking needs rather than assuming a specific unit is open.",
		practicalNotes: [
			"Fairfax is a practical base if your shift is at Big Cedar / 76th Ave SW or Edgewood Rd SW.",
			"Ask providers about truck or trailer parking before you commit; residential streets may have limits.",
			"If Fairfax is full, nearby Walford or Cedar Rapids may still have options.",
		],
		faqs: [
			{
				question: "Is Fairfax close to the Cedar Rapids data center sites?",
				answer:
					"Fairfax is immediately west of Cedar Rapids and near the southwest construction area around Big Cedar Industrial Center. Exact drive time depends on the gate, shift, and traffic.",
			},
			{
				question: "Does Cedar Rapids Crew Living have Fairfax rentals?",
				answer:
					"No. We collect housing requests and share them with local housing providers. Those providers confirm availability and pricing.",
			},
		],
		llmsSummary:
			"Fairfax crew housing requests west of Cedar Rapids, near Big Cedar construction. Matching service only; local providers follow up.",
	},
	{
		slug: "walford",
		name: "Walford",
		navLabel: "Walford",
		seo: {
			title: "Walford Crew Housing West of Cedar Rapids",
			description:
				"Request furnished crew housing in Walford, a small town west of Fairfax for crews working Cedar Rapids data center sites.",
			ogTitle: "Walford Crew Housing Requests",
			ogDescription:
				"Share your Walford housing needs. Local providers with availability may contact you.",
		},
		eyebrow: "WALFORD, IOWA · WEST OF FAIRFAX",
		headline: "Walford crew housing requests for crews who want a quieter west-side base.",
		intro:
			"Walford is a small community west of Fairfax, farther from Cedar Rapids than the airport corridor but still in the west-side orbit of the Big Cedar job sites. Crews sometimes look here when closer towns are tight. Housing stock is limited, so a request should include dates, headcount, and whether you need parking for a work truck. We do not list or operate rentals.",
		directionFromBigCedar:
			"From Big Cedar / 76th Ave SW, Walford is generally west, beyond Fairfax.",
		directionFromPalo:
			"From the planned Palo campus, Walford is generally southwest, across the Cedar Rapids metro.",
		housingNotes:
			"Expect mostly houses and rural-edge rentals rather than a large apartment market. Extended-stay hotels are more likely in Cedar Rapids or along busier corridors than in Walford itself.",
		practicalNotes: [
			"Walford can work if you want a smaller town and can accept a longer trip to the job site.",
			"Confirm winter road access and parking with the provider.",
			"Nearby Fairfax and Cedar Rapids are the usual fallbacks if Walford has nothing open.",
		],
		faqs: [
			{
				question: "Is Walford a good base for Big Cedar shifts?",
				answer:
					"Some crews use west-side towns to stay near southwest Cedar Rapids. Whether Walford is practical depends on your shift, vehicle, and what a provider actually has available.",
			},
			{
				question: "Can I request a furnished place in Walford?",
				answer:
					"Yes. Submit the form with Walford as the preferred area. Local providers with availability may contact you.",
			},
		],
		llmsSummary:
			"Walford crew housing requests west of Fairfax. Matching service for data center crews; providers confirm availability.",
	},
	{
		slug: "swisher",
		name: "Swisher",
		navLabel: "Swisher",
		seo: {
			title: "Swisher Crew Housing South of Cedar Rapids",
			description:
				"Ask about furnished crew stays in Swisher, south of Cedar Rapids on the way toward the Iowa City corridor.",
			ogTitle: "Swisher Crew Housing for Traveling Crews",
			ogDescription:
				"Tell local providers what you need in Swisher. This site does not operate housing.",
		},
		eyebrow: "SWISHER, IOWA · SOUTH OF CEDAR RAPIDS",
		headline: "Swisher housing requests for crews looking south of Cedar Rapids.",
		intro:
			"Swisher sits south of Cedar Rapids, between the metro and the North Liberty / Iowa City corridor. Crews who cannot find a place closer to Big Cedar sometimes widen the search in this direction. The town is small, so inventory is limited and a useful request includes move-in date, length of stay, and crew size. Cedar Rapids Crew Living matches requests; it does not own housing.",
		directionFromBigCedar: "From southwest Cedar Rapids job sites, Swisher is generally south.",
		directionFromPalo:
			"From the planned Palo campus, Swisher is generally south, through or around the Cedar Rapids metro.",
		housingNotes:
			"Expect houses and a small-town rental market. Apartments and extended-stay hotels are more common farther south in North Liberty or Iowa City, or back north in Cedar Rapids.",
		practicalNotes: [
			"Swisher is a middle option if you are willing to commute toward either Cedar Rapids or Iowa City.",
			"Share whether you need weekly or monthly terms.",
			"Ask about parking for work trucks before you travel.",
		],
		faqs: [
			{
				question: "Is Swisher closer to Cedar Rapids or Iowa City?",
				answer:
					"Swisher is south of Cedar Rapids and north of the Iowa City corridor. It can work as a compromise base, depending on your job site and shift.",
			},
			{
				question: "Will a Swisher landlord contact me directly?",
				answer:
					"If a local provider has availability that fits your request, they may contact you. We do not guarantee a match.",
			},
		],
		llmsSummary:
			"Swisher crew housing requests south of Cedar Rapids. Local providers may follow up; this site does not operate housing.",
	},
	{
		slug: "shueyville",
		name: "Shueyville",
		navLabel: "Shueyville",
		seo: {
			title: "Shueyville Crew Housing Near Cedar Rapids",
			description:
				"Request crew housing in Shueyville, a small city south of Cedar Rapids near Swisher and North Liberty.",
			ogTitle: "Shueyville Crew Housing Requests",
			ogDescription:
				"Share Shueyville stay details. Local housing providers with availability may contact you.",
		},
		eyebrow: "SHUEYVILLE, IOWA · SOUTH METRO EDGE",
		headline: "Shueyville crew housing requests on the south edge of the metro.",
		intro:
			"Shueyville is a small city south of Cedar Rapids, near Swisher and north of North Liberty. Crews looking beyond Cedar Rapids proper sometimes include it because it sits on the southbound corridor without going all the way to Iowa City. Housing is mostly residential. We collect the request and local providers with availability may contact you.",
		directionFromBigCedar:
			"From Big Cedar in southwest Cedar Rapids, Shueyville is generally south.",
		directionFromPalo:
			"From the planned Palo campus, Shueyville is generally south through the metro.",
		housingNotes:
			"Expect houses and limited small-city rentals. For more apartment or extended-stay inventory, crews often also consider North Liberty, Iowa City, or Cedar Rapids.",
		practicalNotes: [
			"Shueyville can suit crews who want a residential street rather than a hotel corridor.",
			"Include pet and parking needs; many houses have rules a hotel would not.",
			"If Shueyville is full, North Liberty is the next larger market to the south.",
		],
		faqs: [
			{
				question: "Is Shueyville part of the Cedar Rapids housing search?",
				answer:
					"Yes. Many traveling crews search Cedar Rapids first, then nearby towns such as Shueyville when closer options are tight.",
			},
			{
				question: "Does this site show Shueyville listings?",
				answer:
					"No. We do not publish inventory. Submit what you need and providers with availability may contact you.",
			},
		],
		llmsSummary: "Shueyville crew housing requests south of Cedar Rapids. Matching service only.",
	},
	{
		slug: "ely",
		name: "Ely",
		navLabel: "Ely",
		seo: {
			title: "Ely Iowa Crew Housing Near Cedar Rapids",
			description:
				"Ask local providers about crew housing in Ely, southeast of Cedar Rapids, for data center workers who need a furnished stay.",
			ogTitle: "Ely Crew Housing Requests",
			ogDescription:
				"Tell us what you need in Ely. Local housing providers may contact you if they have availability.",
		},
		eyebrow: "ELY, IOWA · SOUTHEAST OF CEDAR RAPIDS",
		headline: "Ely crew housing requests southeast of Cedar Rapids.",
		intro:
			"Ely is a small city southeast of Cedar Rapids. It is not next to Big Cedar, but some crews look here when west-side and central Cedar Rapids options are full. The housing mix is mostly residential. Share your dates and crew size so a provider can tell you whether Ely is realistic for your shift. We do not operate rentals.",
		directionFromBigCedar:
			"From the southwest Cedar Rapids job sites, Ely is generally east and south, across the metro.",
		directionFromPalo:
			"From the planned Palo campus, Ely is generally south and east of Cedar Rapids.",
		housingNotes:
			"Expect houses and a small-town rental market. Hotel and extended-stay inventory is more likely in Cedar Rapids, Marion, or along busier commercial corridors.",
		practicalNotes: [
			"Ely is a wider-radius option, not the closest town to Big Cedar.",
			"Confirm commute expectations with your crew before you lock dates.",
			"Marion and Cedar Rapids are the usual nearby alternatives.",
		],
		faqs: [
			{
				question: "Is Ely close to the data center construction?",
				answer:
					"Ely is southeast of Cedar Rapids. The active Big Cedar campuses are in southwest Cedar Rapids, so the trip crosses the metro. Drive time depends on route and traffic.",
			},
			{
				question: "Can I request a monthly stay in Ely?",
				answer:
					"Yes. Include monthly or weekly length of stay on the form. Providers confirm what they can offer.",
			},
		],
		llmsSummary:
			"Ely crew housing requests southeast of Cedar Rapids. Local providers may follow up.",
	},
	{
		slug: "amana-colonies",
		name: "Amana Colonies",
		navLabel: "Amana Colonies",
		seo: {
			title: "Amana Colonies Crew Housing & RV Stays",
			description:
				"Request crew housing or long-term RV stays around the Amana Colonies, west of Cedar Rapids. Local providers may follow up.",
			ogTitle: "Amana Colonies Crew Housing Requests",
			ogDescription:
				"Share Amana-area housing or RV needs. This site does not own campgrounds or rentals.",
		},
		eyebrow: "AMANA COLONIES · WEST OF CEDAR RAPIDS",
		headline: "Amana Colonies housing and RV requests for traveling crews.",
		intro:
			"The Amana Colonies sit west of Cedar Rapids and have become part of the wider housing search for data center crews. Local reporting has noted strong long-term camping demand in the area. Lodging here can include houses, guest stays, and RV sites, depending on the provider. Cedar Rapids Crew Living does not operate an RV park or rental. Tell us what you need and providers with availability may contact you.",
		directionFromBigCedar:
			"From Big Cedar / southwest Cedar Rapids, the Amana Colonies are generally west.",
		directionFromPalo: "From the planned Palo campus, the Amana Colonies are generally southwest.",
		housingNotes:
			"Expect a mix of small-town lodging, houses, and RV or campground options rather than a large apartment market. Ask specifically about long-term RV rules, hookups, and winter access.",
		practicalNotes: [
			"Say whether you need a furnished unit, a room, or an RV site.",
			"RV parks in Eastern Iowa have been reported nearly full with data center workers; do not assume a site is open.",
			"If Amana is full, Fairfax, Walford, or Cedar Rapids may still be worth requesting.",
		],
		faqs: [
			{
				question: "Are Amana RV parks taking long-term crew stays?",
				answer:
					"Some Eastern Iowa campgrounds have reported being nearly full with data center workers. Submit a request and a provider can confirm current availability. We do not publish open sites.",
			},
			{
				question: "Is Amana close enough for Big Cedar shifts?",
				answer:
					"The Colonies are west of Cedar Rapids. Whether the commute works depends on your shift and vehicle. Ask providers about the location before you travel.",
			},
		],
		llmsSummary:
			"Amana Colonies crew housing and RV stay requests west of Cedar Rapids. Matching service; providers confirm availability.",
	},
	{
		slug: "north-liberty",
		name: "North Liberty",
		navLabel: "North Liberty",
		seo: {
			title: "North Liberty Crew Housing | I-380 Corridor",
			description:
				"Request furnished crew housing in North Liberty, between Cedar Rapids and Iowa City, for weekly or monthly stays.",
			ogTitle: "North Liberty Crew Housing Requests",
			ogDescription:
				"Share North Liberty housing needs. Local providers with availability may contact you.",
		},
		eyebrow: "NORTH LIBERTY, IOWA · I-380 CORRIDOR",
		headline: "North Liberty crew housing requests between Cedar Rapids and Iowa City.",
		intro:
			"North Liberty sits on the I-380 corridor south of Cedar Rapids. It has more apartments and newer residential growth than the small towns around the metro, which is why some crews look here when Cedar Rapids is tight. The tradeoff is a longer trip to Big Cedar. We do not own housing in North Liberty. Submit your dates and local providers may contact you.",
		directionFromBigCedar:
			"From southwest Cedar Rapids, North Liberty is generally south along the I-380 corridor.",
		directionFromPalo:
			"From the planned Palo campus, North Liberty is generally south, past Cedar Rapids.",
		housingNotes:
			"Expect apartments, townhomes, and houses. Extended-stay hotels are more likely here or in Iowa City / Cedar Rapids than in the smallest towns.",
		practicalNotes: [
			"North Liberty can work if you accept a south-corridor commute.",
			"Ask about parking for work trucks; apartment complexes often have rules.",
			"Iowa City is the next larger market farther south.",
		],
		faqs: [
			{
				question: "Is North Liberty a reasonable base for Cedar Rapids data center work?",
				answer:
					"Some crews stay south of Cedar Rapids when closer housing is full. Whether North Liberty works depends on shift times and traffic on I-380.",
			},
			{
				question: "Can I request a furnished apartment in North Liberty?",
				answer:
					"Yes. Note furnished, weekly, or monthly needs on the form. Providers confirm what they actually have.",
			},
		],
		llmsSummary:
			"North Liberty crew housing requests on the I-380 corridor south of Cedar Rapids. Matching service only.",
	},
	{
		slug: "iowa-city",
		name: "Iowa City",
		navLabel: "Iowa City",
		seo: {
			title: "Iowa City Crew Housing for Cedar Rapids Work",
			description:
				"Ask about furnished crew housing in Iowa City for workers commuting to Cedar Rapids data center construction.",
			ogTitle: "Iowa City Crew Housing Requests",
			ogDescription:
				"Share Iowa City stay needs. Local housing providers may contact you. We do not operate rentals.",
		},
		eyebrow: "IOWA CITY · SOUTH OF CEDAR RAPIDS",
		headline: "Iowa City crew housing requests for crews commuting north.",
		intro:
			"Iowa City is the largest city south of Cedar Rapids on this corridor. It has a deeper rental and hotel market than the small towns, which is why some traveling workers look here when Cedar Rapids rents and occupancy are tight. The commute to Big Cedar is longer than staying in Cedar Rapids, Fairfax, or Marion. Cedar Rapids Crew Living does not operate Iowa City housing.",
		directionFromBigCedar:
			"From Big Cedar in southwest Cedar Rapids, Iowa City is generally south.",
		directionFromPalo:
			"From the planned Palo campus, Iowa City is generally south through the Cedar Rapids–Iowa City corridor.",
		housingNotes:
			"Expect apartments, houses, rooms, and hotels. University-area demand is separate from crew demand, so share dates clearly. Furnished monthly options vary by provider.",
		practicalNotes: [
			"Iowa City is a wider search when closer towns are full.",
			"Confirm parking and lease length; some buildings prefer longer terms.",
			"North Liberty is the usual stop between Iowa City and Cedar Rapids.",
		],
		faqs: [
			{
				question: "Do data center crews stay in Iowa City?",
				answer:
					"Some workers look farther out when Cedar Rapids housing is tight. Iowa City is one of those wider-radius options. Commute time depends on the job site and traffic.",
			},
			{
				question: "Does this site list Iowa City apartments?",
				answer:
					"No. We collect requests and share them with local housing providers who may contact you if they have availability.",
			},
		],
		llmsSummary:
			"Iowa City crew housing requests for workers commuting to Cedar Rapids data center construction. Matching service only.",
	},
	{
		slug: "palo",
		name: "Palo",
		navLabel: "Palo",
		seo: {
			title: "Palo Crew Housing Near Planned Google Campus",
			description:
				"Request crew housing in Palo, Iowa, near the planned Google campus at Palo Marsh Rd and Power Plant Rd.",
			ogTitle: "Palo Crew Housing Requests",
			ogDescription:
				"Share Palo housing needs for current work or 2027 planning. Local providers may follow up.",
		},
		eyebrow: "PALO, IOWA · NORTH OF CEDAR RAPIDS",
		headline: "Palo crew housing requests for current stays and 2027 planning.",
		intro:
			"Palo is north of Cedar Rapids. Google has planned a campus at Palo Marsh Rd and Power Plant Rd, northeast of Palo, with construction expected to start in 2027. Crews already working Cedar Rapids also use north-side towns and campgrounds; Pleasant Creek near Palo has been mentioned in local reporting as a place workers have stayed. We do not operate housing or campgrounds. Tell us what you need and providers with availability may contact you.",
		directionFromBigCedar:
			"From Big Cedar in southwest Cedar Rapids, Palo is generally north through or around the city.",
		directionFromPalo:
			"The planned Google Palo campus is northeast of Palo, near Palo Marsh Rd and Power Plant Rd.",
		housingNotes:
			"Expect a small-town market: houses, limited rentals, and nearby camping or RV options. Do not assume a campground has space; Eastern Iowa parks have been reported nearly full.",
		practicalNotes: [
			"Say whether your request is for current Cedar Rapids work or 2027 Palo planning.",
			"Ask providers about RV or long-term camping separately from furnished houses.",
			"Cedar Rapids, Hiawatha, and Robins are nearby alternatives.",
		],
		faqs: [
			{
				question: "Should I look for Palo housing before 2027?",
				answer:
					"If you are already working in Cedar Rapids, Palo can be part of a north-side search now. If you are planning for the Palo campus, say that construction is expected to start in 2027 and share your likely dates.",
			},
			{
				question: "Does Cedar Rapids Crew Living run a campground in Palo?",
				answer:
					"No. We match requests with local housing providers, including RV or long-term camping operators when they choose to follow up.",
			},
		],
		llmsSummary:
			"Palo crew housing requests north of Cedar Rapids, including planning for the Google Palo campus expected to start construction in 2027.",
	},
	{
		slug: "center-point",
		name: "Center Point",
		navLabel: "Center Point",
		seo: {
			title: "Center Point Crew Housing North of Cedar Rapids",
			description:
				"Ask about furnished crew housing in Center Point, north of Cedar Rapids, for weekly or monthly data center stays.",
			ogTitle: "Center Point Crew Housing Requests",
			ogDescription:
				"Share Center Point housing needs. Local providers with availability may contact you.",
		},
		eyebrow: "CENTER POINT, IOWA · NORTH CORRIDOR",
		headline: "Center Point crew housing requests north of Cedar Rapids.",
		intro:
			"Center Point is north of Cedar Rapids, farther out than Hiawatha or Robins. Crews sometimes look here when metro housing is tight and they are willing to drive. The town is small, so a complete request matters: dates, crew size, pets, and truck parking. We do not own Center Point rentals.",
		directionFromBigCedar: "From southwest Cedar Rapids, Center Point is generally north.",
		directionFromPalo:
			"From the planned Palo campus, Center Point is generally northeast or east, depending on the route.",
		housingNotes:
			"Expect houses and a small-town rental market. Hotels are more likely back toward Cedar Rapids or Marion.",
		practicalNotes: [
			"Center Point is a wider north-side search, not the closest town to Big Cedar.",
			"Confirm winter driving and parking with the provider.",
			"Urbana and Robins are other north-side towns crews sometimes include.",
		],
		faqs: [
			{
				question: "Is Center Point close to the Palo campus area?",
				answer:
					"Center Point is in the north corridor. The planned Palo campus is northeast of Palo. Exact drive time depends on the route.",
			},
			{
				question: "Can a crew of several people request a house in Center Point?",
				answer:
					"Yes. Include the number of people and whether you need private rooms. Providers confirm what they have.",
			},
		],
		llmsSummary:
			"Center Point crew housing requests north of Cedar Rapids. Matching service for traveling crews.",
	},
	{
		slug: "shellsburg",
		name: "Shellsburg",
		navLabel: "Shellsburg",
		seo: {
			title: "Shellsburg Crew Housing Northwest of CR",
			description:
				"Request crew housing in Shellsburg, northwest of Cedar Rapids, if closer metro options are full.",
			ogTitle: "Shellsburg Crew Housing Requests",
			ogDescription:
				"Share Shellsburg stay needs. Local housing providers may contact you if they have availability.",
		},
		eyebrow: "SHELLSBURG, IOWA · NORTHWEST CORRIDOR",
		headline: "Shellsburg crew housing requests northwest of Cedar Rapids.",
		intro:
			"Shellsburg is a small Benton County town northwest of Cedar Rapids. It is a wider-radius option for crews who cannot find a place closer to the job sites. Inventory is limited. Share dates and vehicle needs so a provider can tell you whether Shellsburg is realistic. We do not operate housing there.",
		directionFromBigCedar: "From Big Cedar, Shellsburg is generally northwest.",
		directionFromPalo: "From the planned Palo campus, Shellsburg is generally west or northwest.",
		housingNotes:
			"Expect houses and rural-edge rentals. Extended-stay hotels are unlikely in town; look to Cedar Rapids or Vinton for more commercial lodging.",
		practicalNotes: [
			"Shellsburg is for crews willing to search beyond the metro.",
			"Ask about driveway space for trucks or trailers.",
			"Vinton and Urbana are other northwest options.",
		],
		faqs: [
			{
				question: "Why would a Cedar Rapids crew look in Shellsburg?",
				answer:
					"Local reporting has described a tight Cedar Rapids housing market. Some workers widen the search to nearby towns when closer options are full.",
			},
			{
				question: "Does this site guarantee a Shellsburg rental?",
				answer: "No. We pass requests to local providers. They confirm availability and pricing.",
			},
		],
		llmsSummary:
			"Shellsburg crew housing requests northwest of Cedar Rapids. Matching service only.",
	},
	{
		slug: "urbana",
		name: "Urbana",
		navLabel: "Urbana",
		seo: {
			title: "Urbana Iowa Crew Housing Near Cedar Rapids",
			description:
				"Ask local providers about crew housing in Urbana, northwest of Cedar Rapids, for furnished weekly or monthly stays.",
			ogTitle: "Urbana Crew Housing Requests",
			ogDescription:
				"Share Urbana housing needs. Local providers with availability may contact you.",
		},
		eyebrow: "URBANA, IOWA · NORTHWEST OF CEDAR RAPIDS",
		headline: "Urbana crew housing requests northwest of the metro.",
		intro:
			"Urbana sits northwest of Cedar Rapids, between the metro and towns such as Center Point and Vinton. Crews looking north and west sometimes include it when Cedar Rapids, Hiawatha, or Marion are full. Housing is mostly residential. Cedar Rapids Crew Living does not list Urbana rentals.",
		directionFromBigCedar: "From southwest Cedar Rapids, Urbana is generally north and west.",
		directionFromPalo: "From the planned Palo campus, Urbana is generally west.",
		housingNotes:
			"Expect houses and a small-town market. Ask providers about furnished monthly terms; not every house is set up for a short crew stay.",
		practicalNotes: [
			"Urbana can work as a north-west base if the commute fits your shift.",
			"Include pet and parking needs on the form.",
			"Center Point, Shellsburg, and Cedar Rapids are nearby alternatives.",
		],
		faqs: [
			{
				question: "Is Urbana closer to Palo or to Big Cedar?",
				answer:
					"Urbana is northwest of Cedar Rapids. Big Cedar is southwest of the city, and the planned Palo campus is northeast of Palo. Share your job site so providers understand the commute.",
			},
			{
				question: "Can I request housing in Urbana and Cedar Rapids together?",
				answer: "Yes. Choose a preferred area and mention other acceptable towns in the note.",
			},
		],
		llmsSummary:
			"Urbana crew housing requests northwest of Cedar Rapids. Local providers may follow up.",
	},
	{
		slug: "robins",
		name: "Robins",
		navLabel: "Robins",
		seo: {
			title: "Robins Crew Housing North of Cedar Rapids",
			description:
				"Request furnished crew housing in Robins, immediately north of Cedar Rapids, for data center workers.",
			ogTitle: "Robins Crew Housing Requests",
			ogDescription:
				"Share Robins stay needs. Local housing providers with availability may contact you.",
		},
		eyebrow: "ROBINS, IOWA · NORTH OF CEDAR RAPIDS",
		headline: "Robins crew housing requests on the north edge of Cedar Rapids.",
		intro:
			"Robins sits immediately north of Cedar Rapids. It is closer to the city than Center Point or Urbana, which makes it a common next search when central Cedar Rapids is tight. Housing is mostly residential. We do not operate Robins rentals. Tell us what you need and local providers may contact you.",
		directionFromBigCedar:
			"From Big Cedar in southwest Cedar Rapids, Robins is generally north across the city.",
		directionFromPalo:
			"From the planned Palo campus, Robins is generally south or southwest toward Cedar Rapids.",
		housingNotes:
			"Expect houses and a small-city residential market. For hotels, crews often still look in Cedar Rapids, Marion, or Hiawatha.",
		practicalNotes: [
			"Robins is a close north-side alternative to Cedar Rapids proper.",
			"Ask about street parking rules for work trucks.",
			"Hiawatha and Cedar Rapids are adjacent searches.",
		],
		faqs: [
			{
				question: "Is Robins part of Cedar Rapids?",
				answer:
					"Robins is its own city immediately north of Cedar Rapids. Many crews treat it as part of the same metro housing search.",
			},
			{
				question: "Can I request a furnished Robins house for a crew?",
				answer: "Yes. Include crew size, dates, and parking needs. Providers confirm availability.",
			},
		],
		llmsSummary:
			"Robins crew housing requests immediately north of Cedar Rapids. Matching service only.",
	},
	{
		slug: "vinton",
		name: "Vinton",
		navLabel: "Vinton",
		seo: {
			title: "Vinton Crew Housing Northwest of Cedar Rapids",
			description:
				"Ask about crew housing in Vinton, the Benton County seat northwest of Cedar Rapids, for weekly or monthly stays.",
			ogTitle: "Vinton Crew Housing Requests",
			ogDescription:
				"Share Vinton housing needs. Local providers may contact you. We do not operate rentals.",
		},
		eyebrow: "VINTON, IOWA · BENTON COUNTY SEAT",
		headline: "Vinton crew housing requests for crews searching farther northwest.",
		intro:
			"Vinton is the Benton County seat northwest of Cedar Rapids. It is farther from Big Cedar than Fairfax or Marion, but it has more town services than the smallest villages. Crews sometimes look here when the metro is full. Share dates and commute limits so a provider can tell you whether Vinton is practical. We do not own Vinton housing.",
		directionFromBigCedar: "From Big Cedar, Vinton is generally northwest.",
		directionFromPalo: "From the planned Palo campus, Vinton is generally west.",
		housingNotes:
			"Expect houses, some rentals, and a small-city lodging market. Confirm furnished monthly options; availability is not guaranteed.",
		practicalNotes: [
			"Vinton is a wider-radius search for crews who can drive farther.",
			"Ask about truck parking and winter access.",
			"Shellsburg, Urbana, and Cedar Rapids are other northwest or metro options.",
		],
		faqs: [
			{
				question: "Is Vinton too far for Cedar Rapids data center shifts?",
				answer:
					"That depends on your shift and vehicle. Vinton is northwest of Cedar Rapids, so the trip is longer than staying in Fairfax, Marion, or Cedar Rapids. Confirm the commute before you travel.",
			},
			{
				question: "Does this site operate housing in Vinton?",
				answer:
					"No. We match requests with local housing providers who may contact you if they have availability.",
			},
		],
		llmsSummary:
			"Vinton crew housing requests northwest of Cedar Rapids. Matching service for traveling crews.",
	},
	{
		slug: "marion",
		name: "Marion",
		navLabel: "Marion",
		seo: {
			title: "Marion Crew Housing East of Cedar Rapids",
			description:
				"Request furnished crew housing in Marion, Iowa, east of Cedar Rapids, for weekly or monthly data center stays.",
			ogTitle: "Marion Crew Housing Requests",
			ogDescription:
				"Share Marion housing needs. Local providers with availability may contact you.",
		},
		eyebrow: "MARION, IOWA · EAST OF CEDAR RAPIDS",
		headline: "Marion crew housing requests on the east side of the metro.",
		intro:
			"Marion is immediately east of Cedar Rapids and is one of the first cities crews add when Cedar Rapids proper is tight. It has more commercial corridors and lodging than the small towns, while still being inside the metro. Big Cedar is on the opposite side of the city, so plan for a cross-town trip. We do not operate Marion housing.",
		directionFromBigCedar:
			"From southwest Cedar Rapids, Marion is generally east across the metro.",
		directionFromPalo: "From the planned Palo campus, Marion is generally south.",
		housingNotes:
			"Expect apartments, houses, and some hotel or extended-stay options. Ask providers about furnished monthly terms and parking.",
		practicalNotes: [
			"Marion is a close metro alternative to Cedar Rapids.",
			"Hiawatha is the neighboring north-side city.",
			"Share crew size; some apartments limit occupancy.",
		],
		faqs: [
			{
				question: "Is Marion close to the Big Cedar job sites?",
				answer:
					"Marion is in the Cedar Rapids metro, east of the city. The active data center campuses are in southwest Cedar Rapids, so the trip crosses town. Drive time depends on traffic.",
			},
			{
				question: "Can I request Marion and Cedar Rapids together?",
				answer: "Yes. Choose a preferred area and list other acceptable cities in the note.",
			},
		],
		llmsSummary:
			"Marion crew housing requests east of Cedar Rapids. Local providers may follow up.",
	},
	{
		slug: "hiawatha",
		name: "Hiawatha",
		navLabel: "Hiawatha",
		seo: {
			title: "Hiawatha Crew Housing North of Cedar Rapids",
			description:
				"Ask about furnished crew housing in Hiawatha, north of Cedar Rapids, for data center workers who need weekly or monthly stays.",
			ogTitle: "Hiawatha Crew Housing Requests",
			ogDescription:
				"Share Hiawatha housing needs. Local providers may contact you if they have availability.",
		},
		eyebrow: "HIAWATHA, IOWA · NORTH METRO",
		headline: "Hiawatha crew housing requests on the north side of Cedar Rapids.",
		intro:
			"Hiawatha sits north of Cedar Rapids and next to Marion and Robins. Crews looking for metro housing outside Cedar Rapids proper often include it. It is closer to the planned Palo corridor than the southwest Big Cedar campuses, but many workers still treat the whole metro as one search. We do not operate Hiawatha rentals.",
		directionFromBigCedar: "From Big Cedar, Hiawatha is generally north across Cedar Rapids.",
		directionFromPalo:
			"From the planned Palo campus, Hiawatha is generally south toward the metro.",
		housingNotes:
			"Expect houses, some apartments, and commercial corridors with lodging nearby. Confirm furnished monthly availability with the provider.",
		practicalNotes: [
			"Hiawatha is a close north-metro alternative to Cedar Rapids.",
			"Ask about parking for work trucks.",
			"Marion, Robins, and Cedar Rapids are adjacent searches.",
		],
		faqs: [
			{
				question: "Is Hiawatha a good base for Palo or Big Cedar?",
				answer:
					"Hiawatha is on the north side of the Cedar Rapids metro. Big Cedar is southwest of the city. Share your job site so a provider understands the commute.",
			},
			{
				question: "Does Cedar Rapids Crew Living have Hiawatha listings?",
				answer:
					"No. We collect requests and local housing providers with availability may contact you.",
			},
		],
		llmsSummary: "Hiawatha crew housing requests north of Cedar Rapids. Matching service only.",
	},
	{
		slug: "cedar-rapids",
		name: "Cedar Rapids",
		navLabel: "Cedar Rapids",
		seo: {
			title: "Cedar Rapids Crew Housing & Furnished Stays",
			description:
				"Request furnished crew housing in Cedar Rapids for data center workers. Local providers with availability may contact you.",
			ogTitle: "Cedar Rapids Crew Housing Requests",
			ogDescription:
				"Tell us what you need in Cedar Rapids. We match requests with local housing providers.",
		},
		eyebrow: "CEDAR RAPIDS, IOWA · PRIMARY JOBSITE CITY",
		headline: "Cedar Rapids crew housing requests for data center workers.",
		intro:
			"Cedar Rapids is the main city for the current QTS and Google campuses in the southwest, near Big Cedar Industrial Center, 76th Ave SW, Edgewood Rd SW, and The Eastern Iowa Airport. Local reporting has described a tight housing market, with rents rising and many rentals, hotels, and RV sites absorbing crew demand. Cedar Rapids Crew Living does not own or operate housing. Tell us what you need and local housing providers with availability may contact you.",
		directionFromBigCedar:
			"The QTS campus is around 6200 76th Ave SW and the Google campus is at 5800 Edgewood Rd SW, both in southwest Cedar Rapids near the airport.",
		directionFromPalo:
			"From the planned Palo campus northeast of Palo, Cedar Rapids is generally south.",
		housingNotes:
			"Expect the widest mix in the region: furnished houses, apartments, rooms, extended-stay hotels, and some RV options. Availability is not guaranteed. Ask providers about weekly vs monthly terms, utilities, and truck parking.",
		practicalNotes: [
			"Cedar Rapids is the closest large market to the active Big Cedar job sites.",
			"If the city is full, nearby towns on this site are the usual next search.",
			"Read local coverage of the housing squeeze, then submit dates and crew size so providers can respond.",
		],
		faqs: [
			{
				question: "Where are the Cedar Rapids data center campuses?",
				answer:
					"QTS is building around 6200 76th Ave SW and Google is building at 5800 Edgewood Rd SW, both in southwest Cedar Rapids near The Eastern Iowa Airport. A Google Palo campus is planned northeast of Palo, with construction expected to start in 2027.",
			},
			{
				question: "Is Cedar Rapids housing tight for incoming crews?",
				answer:
					"Local reporting in 2026 described sharply higher Cedar Rapids rents and RV parks nearly full with data center workers. That is why many crews search nearby towns as well as the city.",
			},
			{
				question: "Does this site rent Cedar Rapids apartments?",
				answer:
					"No. Cedar Rapids Crew Living is a matching service. Local housing providers confirm availability and pricing.",
			},
		],
		llmsSummary:
			"Cedar Rapids crew housing requests for data center workers near Big Cedar / 76th Ave SW and Edgewood Rd SW. Matching service; local providers follow up.",
	},
];
