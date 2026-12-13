export type Service = {
  slug: string;
  name: string;
  short: string;
  hero: string;
  symptoms?: string[];
  process?: { title: string; body: string }[];
  trust?: string[];
  faqs: { q: string; a: string }[];
  meta: { title: string; description: string };
};

export const SERVICES: Service[] = [
  {
    slug: 'well-drilling',
    name: 'Well Drilling',
    short: 'New residential and ranch well drilling across the Texas Hill Country.',
    hero:
      'From limestone-heavy Boerne ridgelines to Fredericksburg granite, we drill wells engineered for the Hill Country aquifer — the right depth, the right casing, the right yield.',
    symptoms: [
      'Building a new home on raw acreage',
      'Existing well went dry or never produced enough',
      'Need a dedicated agricultural or livestock well',
      'Splitting a property and need a second well',
    ],
    process: [
      { title: 'Site evaluation', body: 'On-site visit to evaluate geology, easements, and proximity to septic. We pull regional aquifer data for the Trinity, Edwards, and Hickory.' },
      { title: 'Permits & state filings', body: 'We coordinate TDLR Driller Reports and county groundwater conservation district permits start to finish.' },
      { title: 'Drilling', body: 'Air rotary or mud rotary depending on formation. Steel surface casing, sealed annulus, and PVC liner sized for your demand.' },
      { title: 'Yield test & water sample', body: 'We bail and test gallons-per-minute, then pull a water sample for bacterial and mineral analysis before you commit to a pump.' },
    ],
    trust: [
      'Work performed by licensed Texas drillers',
      'Code-compliant casing and grouting',
      'Honest go/no-go before you spend on a pump',
      'Written yield test results',
    ],
    faqs: [
      { q: 'How deep are wells in the Texas Hill Country?', a: 'Most Hill Country wells fall between 250 and 700 feet. Fredericksburg and Mason area wells (Hickory aquifer) often run 500–800 ft. Boerne and Comfort wells (Trinity aquifer) commonly land 350–650 ft. Dripping Springs varies the most — anywhere from 300 to 900 ft.' },
      { q: 'How long does drilling take?', a: 'On-site drilling is typically 1–3 days. The full project, from permit to pump install, usually runs 2–4 weeks.' },
      { q: 'Do you guarantee water?', a: 'No reputable driller can guarantee water at a specific depth — geology decides. What we guarantee is honest reporting at every 20 feet so you can stop, continue, or move the rig before you over-spend.' },
      { q: 'How much does well drilling cost per foot in Texas?', a: 'Hill Country drilling cost in 2026 typically runs $35–$60 per foot for the borehole. Casing, pump, tank, and tie-in are quoted separately because they vary independently.' },
    ],
    meta: {
      title: 'Well Drilling Texas Hill Country | Free Estimates',
      description: 'Water well drilling across the Texas Hill Country — Fredericksburg, Boerne, Marble Falls, Dripping Springs. Trinity, Edwards & Hickory aquifer experience.',
    },
  },
  {
    slug: 'water-well-installation',
    name: 'Water Well Installation',
    short: 'Complete turnkey well systems — drill, pump, tank, plumbing, controls.',
    hero:
      'A water well is more than a hole in the ground. We install the full system — submersible pump, pressure tank, controls, and tie-in — so you turn on a faucet and forget the rest exists.',
    symptoms: [
      'New construction needing a complete system',
      'Replacing a 20+ year old system that keeps breaking',
      'Adding livestock or irrigation demand to an existing well',
    ],
    process: [
      { title: 'System sizing', body: 'We size the pump, tank, and pipe to your real fixture count and irrigation demand — not a guess.' },
      { title: 'Pump install', body: 'Stainless submersible (Franklin / Grundfos / Goulds), torque-arrestor, safety rope, splice kit, and 600V wire on a stainless pitless adapter.' },
      { title: 'Pressure tank & controls', body: 'Properly pre-charged bladder tank, quality pressure switch, and a constant-pressure VFD option for homes with multiple bathrooms.' },
      { title: 'Disinfection & startup', body: 'Chlorination, flush, pressure test, and a walkthrough so you know how to read your system.' },
    ],
    trust: [
      'Top-tier Franklin / Grundfos / Goulds equipment',
      'Workmanship guaranteed',
      'Written system specs you keep',
    ],
    faqs: [
      { q: 'How much does a complete water well system cost in Texas?', a: 'A turnkey residential system in the Hill Country typically runs $18,000–$32,000 depending on depth, casing, pump size, and tank. Deep Hickory wells can run higher.' },
      { q: 'Can I finance a well?', a: 'Yes — we partner with lenders who finance water systems specifically. Most homeowners qualify for monthly payments rather than a lump sum.' },
      { q: 'What pump should I use?', a: 'For most Hill Country homes, a 7–15 GPM Franklin or Grundfos submersible is the right size. Larger homes and homes with irrigation use 20+ GPM with constant-pressure VFD controls.' },
    ],
    meta: {
      title: 'Water Well Installation Texas Hill Country',
      description: 'Complete turnkey water well systems — drilling, pump, pressure tank, controls, and startup. Serving Fredericksburg, Boerne, Marble Falls, Dripping Springs.',
    },
  },
  {
    slug: 'well-pump-repair',
    name: 'Well Pump Repair',
    short: 'Fast pump diagnosis and repair — submersible, jet, and booster.',
    hero:
      'When the pump quits, the house quits. We diagnose pump failures in hours, not days, and carry the most common Franklin and Grundfos parts on the truck so we can fix it on the first visit when possible.',
    symptoms: [
      'No water at the faucets',
      'Pump runs constantly and won’t shut off',
      'Pressure drops after a few minutes of use',
      'Breaker trips when the pump kicks on',
      'Air spitting at the faucets',
      'Water is suddenly cloudy or sandy',
    ],
    process: [
      { title: 'Diagnosis', body: 'We test pressure switch, capacitor, control box, amperage draw, and insulation resistance before pulling anything. Most calls don’t need a pull.' },
      { title: 'Pull & inspect', body: 'When the pump must come out, we pull the column, inspect wire, splice, torque arrestor, and pitless adapter — not just the pump.' },
      { title: 'Replace or rebuild', body: 'Stainless replacement when the motor is gone. Often the wire, switch, or tank is the real issue and the pump is fine.' },
      { title: 'Verify', body: 'Pressure test, amp draw on each leg, drawdown, and a written report.' },
    ],
    trust: [
      'Diagnosis before disassembly',
      'Most repairs done on the first visit',
      'Stainless Franklin and Goulds parts on the truck',
      'Written report on every service call',
    ],
    faqs: [
      { q: 'How long does a well pump last?', a: 'A quality submersible in clean Hill Country water lasts 12–20 years. Sandy wells, frequent power surges, or undersized tanks shorten that to 5–8.' },
      { q: 'Can I repair a pump myself?', a: 'You can swap a pressure switch with the breaker off. Anything below ground — pulling the pump, splicing the down-hole wire — is dangerous and almost always voids the equipment warranty.' },
      { q: 'Do you do emergency pump service?', a: 'Yes. Same-day and after-hours calls — we prioritize total no-water households, livestock, and elderly customers.' },
      { q: 'How much does pump replacement cost?', a: 'A standalone residential pump replacement in the Hill Country typically runs $2,500–$5,500 — pump, wire, parts, and labor to pull and reset the column.' },
    ],
    meta: {
      title: 'Well Pump Repair Hill Country TX | Same-Day Service',
      description: 'Same-day well pump repair across Fredericksburg, Boerne, Marble Falls and the Texas Hill Country. Family-run, insured, no-water emergency available.',
    },
  },
  {
    slug: 'emergency-no-water-service',
    name: 'Emergency No-Water Service',
    short: '24/7 no-water emergency response. Submit and we move fast.',
    hero:
      'A house with no water is an emergency. Submit an Urgency 5 request and you skip the queue — we dispatch the same day in most cases, and prioritize households with no other water source, livestock at risk, and elderly residents.',
    symptoms: [
      'House is completely dry',
      'Lost water during a storm or after a power surge',
      'Cattle or livestock have no water',
      'Pump runs but nothing comes out',
    ],
    process: [
      { title: 'Submit Urgency 5', body: 'Mark your form Urgency 5 and tell us what happened — when water stopped, what your breaker did, any storm or surge events. The more specific, the faster we move.' },
      { title: 'Dispatch confirmation', body: 'A real human reviews every emergency request. You will get a confirmed dispatch window — not a queue ticket and a callback hours later.' },
      { title: 'On-site diagnosis', body: 'We diagnose pressure switch, capacitor, control box, amp draw, and insulation resistance before pulling anything. Most no-water calls do not require a pump pull.' },
      { title: 'Restore water', body: 'Truck-stock Franklin and Goulds parts mean most repairs are first-visit. If a pump pull is needed, we schedule it the next morning at the latest.' },
    ],
    trust: [
      'Real human reviews every after-hours request',
      'Same-day dispatch in most of the Hill Country',
      'Full truck stock — most repairs done on the first visit',
      'Transparent emergency dispatch fee, never per-hour gouging',
    ],
    faqs: [
      { q: 'What’s the after-hours emergency rate?', a: 'We charge a single, transparent emergency dispatch fee — never per-hour gouging. You’ll have a confirmed number before we roll a truck.' },
      { q: 'How fast can you be here?', a: 'In most of the Hill Country, 1–4 hours during business hours and same-evening for after-hours emergencies.' },
      { q: 'Can you fix it on the first visit?', a: 'About 70% of no-water emergencies are first-visit fixes — pressure switch, capacitor, pressure tank, or wiring. Pump replacements that require a pull are scheduled the next morning at the latest.' },
      { q: 'What should I check before submitting?', a: 'Check the breaker for the well pump and the pressure switch — those cause about 30% of no-water situations. See our 5-minute homeowner checklist for the full sequence.' },
    ],
    meta: {
      title: 'Emergency No-Water Service Hill Country TX | 24/7',
      description: '24/7 emergency no-water service across the Texas Hill Country. Same-day dispatch. Submit an emergency request and skip the queue. Family-run, insured.',
    },
  },
  {
    slug: 'well-inspections',
    name: 'Well Inspections',
    short: 'Pre-purchase and pre-listing well inspections with written reports.',
    hero:
      'Buying a Hill Country property with a well? Don’t close without an inspection. We test yield, pressure, sanitary seal, and water quality — and you get a written report your lender will accept.',
    symptoms: [
      'Buying a Hill Country home with an existing well',
      'Listing a well-served property and want a clean inspection up front',
      'Refinancing under USDA, VA, or FHA — these loans require well documentation',
      'Inheriting a property with an unknown-condition well',
    ],
    process: [
      { title: 'Visual & sanitary', body: 'Cap, casing height above grade, septic separation, and surface drainage.' },
      { title: 'Yield & drawdown', body: 'Timed flow test to verify the well actually produces what the seller claims.' },
      { title: 'Water quality', body: 'Lab-analyzed bacterial and mineral panel — coliform, nitrates, hardness, iron, manganese.' },
      { title: 'Written report', body: 'Lender-ready PDF, often turned around in 48 hours.' },
    ],
    trust: [
      'State-certified lab water analysis',
      'USDA / VA / FHA compliant report format',
      '48-hour turnaround on most inspections',
      'Independent — we are not paid by the seller’s outcome',
    ],
    faqs: [
      { q: 'How much does a well inspection cost?', a: 'Most residential well inspections run $375–$650 depending on yield test length and water panel scope.' },
      { q: 'Do USDA / VA / FHA loans require a well inspection?', a: 'Yes — and they have specific water quality and separation distance requirements. We provide the exact documentation those programs require.' },
      { q: 'How long is the inspection valid?', a: 'Most lenders accept a well inspection for 60–120 days after the test date. Bacterial test results are typically valid 30–60 days.' },
      { q: 'Should I inspect before listing my house?', a: 'Yes — a pre-listing inspection eliminates the leverage a buyer’s inspection would create. Most sellers recoup the cost in negotiation alone.' },
    ],
    meta: {
      title: 'Well Inspections Hill Country TX | Pre-Purchase Reports',
      description: 'Pre-purchase and pre-listing well inspections across the Texas Hill Country. Yield, pressure, sanitary seal, and lab water testing. Lender-ready PDFs.',
    },
  },
  {
    slug: 'water-testing',
    name: 'Water Testing',
    short: 'Full bacterial, mineral, and metals water analysis.',
    hero:
      'Hill Country water varies hard from one valley to the next. We pull samples and ship them to a state-certified lab so you know exactly what’s in your water — coliform, nitrates, hardness, iron, manganese, arsenic, and more.',
    symptoms: [
      'New homeowner who has never tested a private well',
      'Stains on fixtures or laundry from iron or manganese',
      'Recent flooding, septic work, or nearby construction',
      'Pregnancy or new infant in the household',
      'Unexplained gastrointestinal issues',
    ],
    process: [
      { title: 'Sample collection', body: 'We pull samples directly from your point of use using sterile state-approved bottles and proper hold times.' },
      { title: 'Lab analysis', body: 'Samples ship same-day to a state-certified lab. Standard panel covers coliform, E. coli, nitrates, hardness, iron, manganese. Extended panels add arsenic, radium, and metals.' },
      { title: 'Written report', body: 'Plain-English report explaining each result against EPA limits, including action items if anything is out of range.' },
      { title: 'Treatment recommendation', body: 'If treatment is needed, we recommend specific equipment — not a sales pitch — based on what the test actually shows.' },
    ],
    trust: [
      'State-certified lab analysis',
      'Plain-English results, not a wall of numbers',
      'Treatment recommendations based on data, not commission',
      'Annual reminder service so you don’t forget',
    ],
    faqs: [
      { q: 'How often should I test my well water?', a: 'Annually for bacteria and nitrates. Every 3 years for the full mineral and metals panel. After any flooding event or septic work.' },
      { q: 'My water tastes fine — do I still need testing?', a: 'Yes. Coliform bacteria, nitrates, and arsenic are tasteless and odorless. Taste tells you nothing about what’s actually safe.' },
      { q: 'How much does a water test cost?', a: 'A standard bacterial and nitrate test runs $75–$150. The full mineral and metals panel runs $200–$400. Special panels for radium or specific contaminants are quoted separately.' },
      { q: 'How long do test results take?', a: 'Bacterial results return in 48 hours. The full mineral panel takes 5–10 business days from the lab.' },
    ],
    meta: {
      title: 'Well Water Testing Hill Country TX | Lab-Certified',
      description: 'State-certified water testing for Hill Country wells. Bacterial, mineral, and metals panels. Annual maintenance and post-flood testing.',
    },
  },
  {
    slug: 'rural-water-systems',
    name: 'Rural Water Systems',
    short: 'Multi-tank, off-grid, and large-property water systems.',
    hero:
      'Acreage homes have different water than city homes — long pipe runs, multiple draw points, livestock, and irrigation. We design rural water systems that handle the real load without short-cycling the pump.',
    symptoms: [
      'Long pipe runs (500 ft or more) from well to house',
      'Multiple buildings on one well — main house, casita, barn',
      'Livestock combined with household demand',
      'Off-grid or solar-powered water requirements',
      'Pump short-cycling under combined draw',
    ],
    process: [
      { title: 'Demand mapping', body: 'We catalog every fixture, hose bib, livestock waterer, and irrigation zone, then size for peak GPM and total daily gallons — not estimates.' },
      { title: 'Storage & pressure design', body: 'Buffer storage tanks (1,500–10,000 gal) sized to allow long pump cycles. Booster pumps and constant-pressure controls keep the house steady.' },
      { title: 'Trenching & install', body: 'Properly sized PVC or HDPE for long runs, with cleanouts and isolation valves at every junction so future repairs are simple.' },
      { title: 'Testing under load', body: 'We run all fixtures, livestock, and irrigation simultaneously and document pressure and flow under real-world peak load.' },
    ],
    trust: [
      'Sized for real demand, not brochures',
      'Buffer storage that protects pump life',
      'Documented as-built drawings you keep',
      'Solar and off-grid options on request',
    ],
    faqs: [
      { q: 'I have a 1,500-ft pipe run from the well to the house. Can it work?', a: 'Yes — but it needs the right pipe size, a constant-pressure controller or booster, and sometimes a buffer tank. We’ve done many runs over 2,000 ft.' },
      { q: 'How much does a rural water system cost?', a: 'A complete rural system with buffer storage, booster pump, and long-run trenching typically runs $32,000–$70,000 above the base well. ADUs and irrigation add to that.' },
      { q: 'Can a single well serve a house, casita, and barn?', a: 'Often yes, with proper storage and zoning. The well needs adequate yield, the storage tank handles peak demand, and a booster pump distributes pressure to each building independently.' },
      { q: 'Do you build solar-powered well systems?', a: 'Yes. Solar submersible pumps work well for ranch and remote ag applications where grid power is impractical. We size the array, controller, and storage as a complete system.' },
    ],
    meta: {
      title: 'Rural Water Systems Hill Country TX | Acreage Homes',
      description: 'Rural and off-grid water systems for Texas Hill Country acreage. Long pipe runs, storage tanks, booster pumps, livestock and irrigation tie-ins.',
    },
  },
  {
    slug: 'pressure-tank-replacement',
    name: 'Pressure Tank Replacement',
    short: 'Fast pressure tank diagnosis and same-day replacement.',
    hero:
      'A waterlogged pressure tank is the #1 reason a healthy pump burns out early. We diagnose and replace pressure tanks same-day in most of the Hill Country.',
    symptoms: [
      'Pump cycles on and off every few seconds',
      'Pressure drops fast when you open a faucet',
      'You hear water sloshing inside the tank',
      'Tank feels heavy when tapped (no air pocket)',
      'Visible rust or weeping at the base',
    ],
    process: [
      { title: 'Diagnosis', body: 'Tap test, pressure gauge reading at rest and under load, and pre-charge measurement. Often the tank is salvageable with a re-pressurize; often it isn’t.' },
      { title: 'Drain & remove', body: 'System depressurized, lines drained, old tank cut out and removed.' },
      { title: 'Install & pre-charge', body: 'Quality bladder tank (typically 32–62 gal), properly pre-charged to 2 PSI below pump cut-in. New tank tee, isolation valve, and pressure gauge installed.' },
      { title: 'Test & verify', body: 'Cycle the pump under household demand. Confirm proper draw-down, no leaks, and pump cycle frequency in the safe range.' },
    ],
    trust: [
      'Same-day in most of the Hill Country',
      'Quality bladder tanks (Wellmate, WellRite, Amtrol)',
      'Proper pre-charge — the step cheap installers skip',
      'Replaced tank tee and isolation valve, not just the tank',
    ],
    faqs: [
      { q: 'How long does a pressure tank last?', a: '8–15 years for a quality bladder tank. Cheap tanks fail in 3–5.' },
      { q: 'Can I just re-pressurize it?', a: 'If the bladder is intact, yes. If the bladder is ruptured (most failures), no — it has to be replaced.' },
      { q: 'How much does pressure tank replacement cost?', a: 'A complete pressure tank replacement in the Hill Country runs $900–$2,200 — tank, tee, isolation valve, gauge, pre-charge, and labor.' },
      { q: 'What size pressure tank do I need?', a: 'Most homes use a 32–62 gallon tank. The right size depends on pump GPM and desired cycle frequency. We size for cycle times of 1+ minute, which protects the pump.' },
    ],
    meta: {
      title: 'Pressure Tank Replacement Hill Country TX | Same-Day',
      description: 'Same-day pressure tank replacement across the Texas Hill Country. Quality bladder tanks, proper pre-charge, and pump-life-saving install.',
    },
  },
  {
    slug: 'agricultural-wells',
    name: 'Agricultural Wells',
    short: 'High-yield wells for ranches, livestock, and irrigation.',
    hero:
      'Ag wells are sized different. We drill and equip wells for cattle, vineyards, hay irrigation, and large-acreage ranches — bigger pumps, bigger tanks, and proper electrical for sustained loads.',
    symptoms: [
      'Cattle or livestock above 5–10 head',
      'Hay or pasture irrigation needs',
      'Vineyard, orchard, or organized food production',
      'Adding ag use to a house-sized well that is now strained',
      'Long-run ranch infrastructure with multiple draw points',
    ],
    process: [
      { title: 'Demand calculation', body: 'Cattle: 15 gal/day baseline, 25–30 in summer. Horses: 10–15 gal/day. Hay: 25–50 GPM continuous. We calculate peak GPM and total daily gallons before sizing anything.' },
      { title: 'Yield-first drilling', body: 'Ag wells need proven yield before commitment to the pump. We bail and drawdown-test before equipping the well. If the formation does not produce what you need, you find out before spending on a 30 GPM pump.' },
      { title: 'Pump & storage system', body: 'Ag-sized pump (20–40 GPM), buffer storage (1,500–5,000 gal), separate booster for irrigation, and 50–60 amp dedicated electrical service.' },
      { title: 'Tie-in & testing', body: 'Trough lines, irrigation manifolds, and household feeds tied in with isolation valves. Tested under simultaneous peak load.' },
    ],
    trust: [
      'Yield test before pump commitment',
      'Sized for real ag demand with summer headroom',
      'Buffer storage that protects pump life',
      'Built for 30+ years of sustained service',
    ],
    faqs: [
      { q: 'What yield do I need for cattle?', a: 'A working cow needs about 15 gal/day. We size for peak summer demand plus 30%, with storage to ride through pump cycles.' },
      { q: 'How much does an agricultural well cost?', a: 'Ag-capable systems with buffer storage and ag-sized pumps run $28,000–$60,000+ depending on storage size, irrigation infrastructure, and electrical upgrades. Drilling cost is similar to residential; the system around the well is what scales up.' },
      { q: 'Can I irrigate hay with a well?', a: 'Yes, with proper sizing. Hay irrigation often demands 25–50 GPM continuous, which requires a high-yield formation, ag-sized pump, and usually buffer storage to keep the pump running in long cycles.' },
      { q: 'Do ag wells need different permits in Texas?', a: 'Permitting varies by groundwater conservation district. Some districts allow higher production for ag use; some require additional registration above residential thresholds. We handle the submission either way.' },
    ],
    meta: {
      title: 'Agricultural Wells Hill Country TX | Ranch Irrigation',
      description: 'High-yield agricultural water wells across the Texas Hill Country. Cattle, vineyards, hay irrigation. Sized for real demand, not guesses.',
    },
  },
  {
    slug: 'residential-wells',
    name: 'Residential Wells',
    short: 'Family home wells designed around real fixture count.',
    hero:
      'Residential wells are about reliability — water that just works for a family of 2 to 8 across morning showers, dishwashers, and irrigation. We size for your real life, not a brochure.',
    symptoms: [
      'New construction on a residential lot',
      'Replacing an aging 20+ year old system',
      'Adding a second bathroom or kitchen',
      'Persistent pressure problems on an existing well',
      'Subdivision well that no longer keeps up',
    ],
    process: [
      { title: 'Fixture count', body: 'Bedrooms, baths, dishwasher, washing machine, hose bibs, and any irrigation. We add up real peak GPM, not a marketing-flyer estimate.' },
      { title: 'Drilling or assessment', body: 'New construction: full drill with yield test. Replacement: assess existing well casing and yield before designing the new system.' },
      { title: 'Pump system install', body: 'Right-sized 7–20 GPM submersible, properly sized pressure tank, quality switch, and constant-pressure VFD if your home benefits from it.' },
      { title: 'Walkthrough', body: 'You leave knowing how your system works, where the breaker is, what the gauge should read, and how to spot trouble early.' },
    ],
    trust: [
      'Sized for your real fixture count',
      'Quality Franklin / Grundfos / Goulds equipment',
      'Workmanship guaranteed',
      'Plain-English walkthrough so you actually know your system',
    ],
    faqs: [
      { q: 'What size pump do I need?', a: 'Most Hill Country homes need a 7–15 GPM pump. Houses with 3+ baths or large irrigation often go to 20+ GPM with constant-pressure controls.' },
      { q: 'How much does a residential well cost?', a: 'Most turnkey residential systems in the Hill Country run $18,000–$32,000 — drilling, casing, pump, pressure tank, and tie-in. Deep Hickory wells in the Fredericksburg area run higher.' },
      { q: 'How long does a residential well last?', a: 'A properly cased and grouted well casing lasts 50+ years. Pumps last 12–20 years. Pressure tanks last 8–15 years. Annual maintenance is what gets you to the high end of those ranges.' },
      { q: 'Can I add irrigation to my residential well later?', a: 'Sometimes — depends on the well’s yield and pump capacity. Light landscape irrigation usually works on residential systems. Sustained sprinkler-zone irrigation often needs a system upgrade or buffer storage.' },
    ],
    meta: {
      title: 'Residential Wells Hill Country TX | Family Home Water',
      description: 'Residential water well drilling, install, and repair across the Texas Hill Country. Sized for real family demand. Family-run, insured.',
    },
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
