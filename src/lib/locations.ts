export type Location = {
  slug: string;
  city: string;
  county: string;
  state: 'TX';
  aquifer: string;
  typicalDepth: string;
  geography: string;
  rural: string;
  waterIssues: string[];
  homeownerProblems: string[];
  faqs: { q: string; a: string }[];
  zip: string[];
  meta: { title: string; description: string };
};

export const LOCATIONS: Location[] = [
  {
    slug: 'fredericksburg-tx',
    city: 'Fredericksburg',
    county: 'Gillespie County',
    state: 'TX',
    aquifer: 'Hickory Aquifer (primary), Ellenburger-San Saba (secondary)',
    typicalDepth: '500–800 ft',
    geography:
      'Fredericksburg sits on the western edge of the Hill Country where granite outcrops give way to the Llano Uplift. Wells here punch through limestone caps into the deeper Hickory sandstone — which means longer drills but very dependable yield once you’re in the formation.',
    rural:
      'Most of our Fredericksburg work is on 5–50 acre tracts off Ranch Road 1376, around Stonewall, Cherry Spring, Crabapple, and the wineries along U.S. 290. New construction on raw acreage is the most common request.',
    waterIssues: [
      'High iron and manganese in shallow Hickory wells — staining fixtures',
      'Hard water (often 25+ grains) requiring a softener',
      'Sulfur (rotten-egg) odor in some areas, easily filtered',
    ],
    homeownerProblems: [
      'New build needing a deep-aquifer well',
      'Old hand-dug or shallow well that went dry in drought',
      'Iron-stained sinks and laundry from untreated Hickory water',
      'Vineyard or orchard irrigation demand',
    ],
    faqs: [
      { q: 'How deep are wells in Fredericksburg, TX?', a: 'Most Fredericksburg residential wells run 500–800 ft into the Hickory aquifer. Some properties closer to Stonewall hit good water at 350–500 ft. We pull regional driller reports for your section before quoting.' },
      { q: 'Do I need a permit for a well in Gillespie County?', a: 'Yes. Gillespie County is part of the Hill Country Underground Water Conservation District. Registration and a drilling permit are required, and we handle all of it as part of the project.' },
      { q: 'How much does a well cost in Fredericksburg?', a: 'Because Hickory wells run deeper, complete turnkey systems in Fredericksburg typically range $24,000–$38,000 — drilling, casing, pump, pressure tank, and tie-in included.' },
      { q: 'Why is the water in Fredericksburg so hard?', a: 'The Hickory aquifer is mineral-rich. Calcium hardness in Fredericksburg wells often runs 25–40 grains, which is why softeners are nearly universal here. Iron and manganese also stain fixtures if untreated.' },
      { q: 'Can a Hickory well be radium-tested?', a: 'Yes — and we recommend it. Some Hickory zones in central Texas carry naturally occurring radium that exceeds the EPA threshold. A simple state-certified test confirms whether treatment is needed.' },
      { q: 'How long does well drilling take in Fredericksburg?', a: 'On-site drilling for a Hickory well is typically 3–5 days because of the depth. Full project from permit to pump install runs 3–5 weeks. Permitting through the HCUWCD adds 1–2 weeks.' },
      { q: 'Are vineyard irrigation wells different from residential?', a: 'Yes. Vineyard wells in the Fredericksburg area are typically sized for 20–40 GPM with buffer storage tanks. We design these as agricultural systems with separate booster pumps for drip irrigation.' },
      { q: 'Do USDA loans cover wells in Gillespie County?', a: 'USDA Rural Development loans do cover well construction and replacement on qualifying properties. We provide the documentation lenders require — yield test, water quality panel, and sanitary inspection.' },
    ],
    zip: ['78624', '78671', '78675'],
    meta: {
      title: 'Well Drilling Fredericksburg TX | Hill Country Well & Pump',
      description: 'Water well drilling and pump service in Fredericksburg, TX. Hickory aquifer specialists. Free site visits, financing available, work by licensed drillers.',
    },
  },
  {
    slug: 'marble-falls-tx',
    city: 'Marble Falls',
    county: 'Burnet County',
    state: 'TX',
    aquifer: 'Trinity Aquifer (primary), Ellenburger-San Saba (deep)',
    typicalDepth: '300–650 ft',
    geography:
      'Marble Falls sits on the Highland Lakes between the Llano Uplift and the Edwards Plateau. Geology shifts fast here — you can drill through pink granite on one side of FM 1431 and limestone on the other. Local experience matters.',
    rural:
      'We work the lakefront communities, the high country off Ranch Road 1431 toward Lago Vista, and the rural acreage stretching toward Burnet and Bertram.',
    waterIssues: [
      'Variable depth depending on which side of the Llano Uplift you sit on',
      'Hard water with elevated calcium',
      'Lakefront properties with elevation changes that demand booster pumps',
    ],
    homeownerProblems: [
      'Lake-area homes with city water cutoff considering a private well',
      'Pump replacements on aging 1990s-era systems',
      'Pressure issues on long pipe runs from well to house',
    ],
    faqs: [
      { q: 'Are wells common in Marble Falls?', a: 'Very. Most homes outside city limits — and many inside — are on private wells. The Trinity aquifer is reliable here at 300–650 ft.' },
      { q: 'Can I get same-day pump service in Marble Falls?', a: 'Yes — Marble Falls and Burnet County are in our same-day dispatch zone for pump emergencies during business hours, with same-evening response for after-hours no-water calls.' },
      { q: 'How much does a water well cost in Marble Falls?', a: 'Most turnkey residential systems in the Marble Falls area run $18,000–$28,000 — drilling, casing, pump, pressure tank, and tie-in. Lakefront properties with long pipe runs sometimes add $2,000–$5,000.' },
      { q: 'Why do lakefront homes in Marble Falls need booster pumps?', a: 'Lakefront properties often have significant elevation changes between the well, the house, and outbuildings. A booster pump ensures consistent pressure across that elevation drop without overworking the well pump.' },
      { q: 'Do I need a permit in Burnet County?', a: 'Yes. Burnet County is in the Central Texas Groundwater Conservation District. We handle the registration and permit application as part of the project.' },
      { q: 'What aquifer is under Marble Falls?', a: 'The Trinity is the primary residential aquifer. Some properties on the western side closer to the Llano Uplift draw from the Ellenburger-San Saba below the Trinity. We confirm with TWDB section data before quoting depth.' },
      { q: 'How long does a well pump last in this area?', a: 'A quality submersible in Trinity water lasts 12–20 years. Pumps from the 1990s are often well past their service life — we replace many original installs in this market each year.' },
    ],
    zip: ['78654', '78657'],
    meta: {
      title: 'Well Drilling & Pump Repair Marble Falls TX',
      description: 'Well drilling, pump repair, and emergency service in Marble Falls, TX. Trinity aquifer experience. Same-day dispatch. Free site visits, financing available.',
    },
  },
  {
    slug: 'boerne-tx',
    city: 'Boerne',
    county: 'Kendall County',
    state: 'TX',
    aquifer: 'Trinity Aquifer (Lower & Middle)',
    typicalDepth: '350–650 ft',
    geography:
      'Boerne sits on the Edwards Plateau just north of San Antonio. Wells here punch through Edwards limestone into the Trinity. Karst features mean you can hit fractured bearing zones at very different depths within a quarter mile.',
    rural:
      'Most of our Boerne work is on the rapidly developing acreage along I-10 north, Ranger Creek, Cordillera Ranch, and toward Comfort.',
    waterIssues: [
      'Calcium hardness — almost universal',
      'Occasional hydrogen sulfide in some pockets',
      'Drought-sensitive shallow wells in subdivisions where everyone draws from the same fracture',
    ],
    homeownerProblems: [
      'Subdivision well that drops in summer when neighbors irrigate',
      'New ranch home needing a high-yield ag-capable well',
      'Hard water destroying water heaters and fixtures',
    ],
    faqs: [
      { q: 'How deep are wells in Boerne, TX?', a: 'Most Boerne residential wells fall between 350 and 650 ft into the Trinity. Karst formations mean local experience is critical — we pull TWDB driller reports for your section before drilling.' },
      { q: 'Is the water in Boerne safe to drink?', a: 'Trinity water is generally excellent but extremely hard. Bacterial contamination is rare in deep wells but absolutely possible in old shallow wells. Annual coliform and nitrate testing is recommended.' },
      { q: 'How much is a water well in Boerne?', a: 'Most Boerne turnkey residential systems run $19,000–$29,000 — drilling, casing, pump, pressure tank, and tie-in. Cordillera Ranch and large-acreage properties sometimes go higher with longer pipe runs.' },
      { q: 'Do I need a permit for a well in Kendall County?', a: 'Yes. Kendall County is part of the Cow Creek Groundwater Conservation District. Registration and a drilling permit are required, and we coordinate the entire submission.' },
      { q: 'Why does my Boerne well drop in summer?', a: 'Subdivision wells that share a fracture network can short-cycle each other when neighbors irrigate. A buffer storage tank, a deeper pump set, or moving to a less-stressed zone usually solves it. We diagnose with a drawdown test first.' },
      { q: 'What is the typical pump size for a Boerne home?', a: 'Most Boerne homes run a 7–15 GPM pump. Homes with 3+ baths or any irrigation usually go to 20+ GPM with constant-pressure controls so the pressure stays steady regardless of how many fixtures are open.' },
      { q: 'Can I irrigate my lawn with a Boerne well?', a: 'Yes, but Trinity wells in Kendall County are not unlimited. Sustained heavy irrigation needs a yield test first to confirm the well can handle it without pulling against itself or the neighbors.' },
      { q: 'Do you offer emergency pump service in Boerne?', a: 'Yes. Boerne, Comfort, and the I-10 corridor are in our same-day pump emergency zone with after-hours availability for total no-water situations.' },
    ],
    zip: ['78006', '78015'],
    meta: {
      title: 'Well Drilling Boerne TX | Trinity Aquifer Specialists',
      description: 'Water well drilling, pump install, and emergency service in Boerne, TX. Trinity aquifer experts. Family-run, insured. Free site visits.',
    },
  },
  {
    slug: 'dripping-springs-tx',
    city: 'Dripping Springs',
    county: 'Hays County',
    state: 'TX',
    aquifer: 'Trinity Aquifer (primary), Edwards (some areas)',
    typicalDepth: '300–900 ft',
    geography:
      'Dripping Springs sits on the eastern edge of the Hill Country where the Edwards Plateau drops to the Blackland Prairie. The contact zone makes drilling depths wildly variable — we’ve drilled 320 ft and 870 ft on adjacent properties.',
    rural:
      'We work the explosive growth corridor along U.S. 290 — Caliterra, Belterra, Headwaters, the wineries, and the older acreage tracts off Bell Springs and Fitzhugh Road.',
    waterIssues: [
      'Wide depth variability — driller experience matters more here than almost anywhere',
      'Hard water with calcium and occasional iron',
      'Drought-sensitivity in shallow Trinity wells',
    ],
    homeownerProblems: [
      'New construction on a lot where the seller said “water is shallow”',
      'Existing well dropping with the drought and neighborhood growth',
      'Subdivision home where the HOA well is unreliable',
    ],
    faqs: [
      { q: 'How deep are wells in Dripping Springs, TX?', a: 'Anywhere from 300 to 900 ft. The Trinity contact zone creates dramatic differences over short distances. We pull driller reports for your specific section before quoting so the depth range is realistic, not optimistic.' },
      { q: 'Is Dripping Springs running out of water?', a: 'The shallow Trinity is under heavy demand and yields drop in drought, especially along the U.S. 290 growth corridor. Properly cased deeper wells remain reliable — the formation that produces is sometimes deeper than it used to be.' },
      { q: 'How much does a well cost in Dripping Springs?', a: 'Turnkey residential systems run $20,000–$34,000 in Hays County. The wide range reflects depth uncertainty — Bell Springs Road and Fitzhugh Road in particular can swing $10,000+ between neighboring lots.' },
      { q: 'Do I need a permit for a well in Hays County?', a: 'Yes. Hays Trinity Groundwater Conservation District requires registration, a drilling permit, and meter reporting. We handle the full submission and reporting.' },
      { q: 'Why are wells failing in some Dripping Springs subdivisions?', a: 'Rapid growth pulled water from shared fracture networks faster than the formation recharges in drought. Homes built on shallow wells in the early 2000s now sit above a dropped water table. Re-drilling deeper or moving to a different zone is the common fix.' },
      { q: 'Can I get water tested in Dripping Springs?', a: 'Yes. We pull state-certified samples for bacterial, nitrate, and full mineral panels. Annual testing is strongly recommended in this corridor because of agricultural runoff and the growth-pressure effects on the formation.' },
      { q: 'What aquifer feeds Dripping Springs wells?', a: 'The Trinity aquifer (lower and middle) is the primary producer. Some properties closer to the I-35 transition tap the Edwards. The two behave very differently — the Edwards is faster-recharging but more drought-sensitive.' },
      { q: 'Do you serve Wimberley and Driftwood?', a: 'Yes. Wimberley, Driftwood, Henly, and the Hays County corridor along U.S. 290 are all in our regular service area with same-day dispatch for pump emergencies.' },
    ],
    zip: ['78620'],
    meta: {
      title: 'Well Drilling Dripping Springs TX | Hays County',
      description: 'Water well drilling, pump install, and emergency service in Dripping Springs, TX. Trinity aquifer experience across the U.S. 290 corridor.',
    },
  },
  {
    slug: 'burnet-county-tx',
    city: 'Burnet County',
    county: 'Burnet County',
    state: 'TX',
    aquifer: 'Trinity, Ellenburger-San Saba, Hickory (varies by location)',
    typicalDepth: '300–800 ft',
    geography:
      'Burnet County stretches from the Highland Lakes across to the Llano Uplift. Granite, limestone, and sandstone all play here — well design depends heavily on which side of the county you’re on.',
    rural:
      'We service Burnet, Bertram, Marble Falls, Spicewood, and the lakefront communities along Lake LBJ and Lake Buchanan.',
    waterIssues: [
      'Geology shifts dramatically across the county',
      'Hard water nearly universal',
      'Lakefront elevation changes requiring booster systems',
    ],
    homeownerProblems: [
      'Ranch wells for cattle and hay',
      'Lakefront homes with seasonal pressure issues',
      'Older systems with original 1980s-era pumps still in the ground',
    ],
    faqs: [
      { q: 'What aquifer serves Burnet County?', a: 'It depends on where you sit. Eastern Burnet County is mostly Trinity. Western and southern areas tap Ellenburger-San Saba and Hickory. We confirm with TWDB section data before quoting depth.' },
      { q: 'Do I need a permit in Burnet County?', a: 'Yes. Burnet County is in the Central Texas Groundwater Conservation District. We handle the registration and permitting as part of every project.' },
      { q: 'How deep are wells in Burnet County?', a: 'Residential wells in Burnet County typically run 300–800 ft. Eastern county Trinity wells average 350–550 ft. Western county wells into Ellenburger or Hickory often run 500–800 ft.' },
      { q: 'How much is a well in Burnet County?', a: 'Most turnkey residential systems run $19,000–$32,000 depending on which aquifer and what depth. Ranch wells with ag-sized pumps and storage run higher.' },
      { q: 'Can you drill ag wells in Burnet County?', a: 'Yes — we regularly drill ranch wells for cattle, hay, and small herds across Burnet, Bertram, and Spicewood. These are sized differently than residential wells, with larger pumps and buffer storage.' },
      { q: 'Do you serve Lake Buchanan and Lake LBJ?', a: 'Yes. Lakefront communities along both lakes are in our regular service area. Booster pumps are common in these areas because of elevation changes between the well and the house.' },
      { q: 'How long does it take to drill in Burnet County?', a: 'On-site drilling is typically 1–4 days depending on depth and formation. Full project from permit to pump install runs 2–5 weeks. Granite areas drill slower than limestone.' },
    ],
    zip: ['78611', '78605', '78654', '78657', '78639'],
    meta: {
      title: 'Well Drilling Burnet County TX | All Aquifers',
      description: 'Water well drilling, pump install, and 24/7 service across Burnet County, TX. Trinity, Ellenburger, and Hickory experience. Family-run, insured.',
    },
  },
  {
    slug: 'blanco-county-tx',
    city: 'Blanco County',
    county: 'Blanco County',
    state: 'TX',
    aquifer: 'Trinity Aquifer (primary)',
    typicalDepth: '350–700 ft',
    geography:
      'Blanco County is classic Hill Country — Johnson City, Blanco, Round Mountain, and the rolling ranches between. Limestone-dominant geology, with the Pedernales River cutting across.',
    rural:
      'Most of our Blanco County work is on ranch tracts of 25 to 250 acres, with frequent agricultural and livestock demand on top of household use.',
    waterIssues: [
      'Hard water with calcium',
      'Drought-sensitive shallow wells',
      'Occasional iron staining',
    ],
    homeownerProblems: [
      'New ranch home builds',
      'Wells under siege from drought-driven demand',
      'Agricultural water needs for cattle and hay',
    ],
    faqs: [
      { q: 'How deep are wells in Blanco County?', a: 'Most run 350–700 ft into the Trinity. Ranch wells sometimes go deeper for higher yield. We confirm with neighborhood driller reports before quoting.' },
      { q: 'Are ag wells common in Blanco County?', a: 'Very. Most ranch wells we drill in Blanco County are sized for cattle plus household, with buffer storage and backup. Sustained agricultural demand is the norm here, not the exception.' },
      { q: 'How much does a well cost in Blanco County?', a: 'Residential turnkey systems run $19,000–$32,000. Ranch and ag-sized systems with buffer storage and irrigation tie-ins run $28,000–$50,000+ depending on scope.' },
      { q: 'Do I need a permit in Blanco County?', a: 'Yes. Blanco County is in the Hill Country Underground Water Conservation District. We handle registration and the drilling permit as part of every project.' },
      { q: 'What is the water like in Johnson City and Blanco?', a: 'Trinity water in this area is clean and reliable but very hard — calcium hardness commonly 20–35 grains. Most homes and ranches install a softener at minimum, with iron filtration in pockets where staining shows.' },
      { q: 'Can my old hand-dug well be re-drilled?', a: 'Sometimes the casing can be salvaged, but most often a re-drill is a new well next to the old one. Old hand-dug wells lack proper sanitary seals and often have surface water contamination — re-drilling brings the system up to code.' },
      { q: 'How fast can you respond to a no-water emergency in Blanco County?', a: 'Same-day during business hours in most of Blanco County. After-hours we typically dispatch the same evening for true emergencies — total no-water households, livestock at risk, and elderly residents.' },
    ],
    zip: ['78606', '78636', '78663'],
    meta: {
      title: 'Well Drilling Blanco County TX | Ranch & Residential',
      description: 'Water well drilling, pump install, and emergency service in Blanco County, TX. Ranch and residential. Trinity aquifer. Family-run, insured.',
    },
  },
];

export const getLocation = (slug: string) => LOCATIONS.find((l) => l.slug === slug);
