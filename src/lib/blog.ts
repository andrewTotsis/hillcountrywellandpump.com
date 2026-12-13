export type BlogSection = {
  heading: string;
  body: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  category: 'Costs' | 'Diagnostics' | 'Geology' | 'Maintenance' | 'Buying';
  excerpt: string;
  readTime: string;
  intro: string[];
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'well-depth-texas-hill-country',
    title: 'How Deep Are Wells in the Texas Hill Country?',
    metaTitle: 'How Deep Are Wells in the Texas Hill Country? (2026 Guide)',
    metaDescription:
      'Real well depth ranges by Hill Country county and aquifer — Trinity, Edwards, Hickory, Ellenburger. What to expect in Boerne, Fredericksburg, Dripping Springs and beyond.',
    publishedAt: '2026-04-05',
    updatedAt: '2026-05-10',
    category: 'Geology',
    excerpt:
      'Aquifer depth varies dramatically across the region. Here is what to expect by county and aquifer.',
    readTime: '7 min read',
    intro: [
      'Well depth in the Texas Hill Country is one of the most-asked questions before drilling — and one of the most over-simplified. The honest answer: it depends entirely on which aquifer you are drilling into and where on the formation your property sits.',
      'Across the six counties we work most often — Gillespie, Kendall, Burnet, Blanco, Hays, and Kerr — total well depth varies from about 250 ft to nearly 1,000 ft. This guide breaks down what to realistically expect, county by county, with the geology that explains why.',
    ],
    sections: [
      {
        heading: 'The four aquifers under the Hill Country',
        body: [
          'Most Hill Country wells tap one of four formations: the Trinity, the Edwards, the Ellenburger-San Saba, and the Hickory. Each behaves very differently.',
          'The Trinity is the workhorse — it underlies most of Kendall, Comal, Hays, Blanco, Travis, Burnet, and parts of Gillespie counties. Residential wells into the Trinity typically run 300–700 ft. Yields are reliable but not enormous, and water is hard.',
          'The Edwards aquifer is shallower, faster-recharging, and karstic — heavily fractured limestone. It is mostly tapped where it outcrops along the Balcones escarpment near San Antonio and Austin. Wells can be very productive, but they are also very drought-sensitive.',
          'The Hickory aquifer is the deepest reliable producer in the western Hill Country — Mason, Llano, San Saba, and parts of Gillespie. Hickory wells often run 500–800 ft, sometimes deeper. Water is excellent in volume but commonly carries elevated iron, manganese, and (in some areas) radium that needs treatment.',
          'The Ellenburger-San Saba sits beneath the Hickory in the Llano Uplift area and is occasionally tapped where the Hickory does not produce.',
        ],
      },
      {
        heading: 'Typical well depth by Hill Country area',
        body: [
          'Boerne (Kendall County): Most residential wells fall between 350 and 650 ft into the Trinity. Properties closer to Comfort or out toward Cordillera Ranch can run deeper. Karst features mean two neighbors a quarter mile apart can hit water at very different depths.',
          'Fredericksburg (Gillespie County): Residential wells here typically run 500–800 ft into the Hickory aquifer because the shallow Trinity in this area is thin and unreliable. Properties closer to Stonewall sometimes hit usable water at 350–500 ft.',
          'Dripping Springs (Hays County): The most variable area in the Hill Country. The Trinity contact zone runs through this growth corridor, so depths swing from 300 to 900 ft over short distances. Bell Springs Road, Fitzhugh Road, and the U.S. 290 corridor are all unpredictable without local driller data.',
          'Marble Falls (Burnet County): Generally 300–650 ft into the Trinity, with shallower wells common on the lake side and deeper wells common as you head west toward the Llano Uplift.',
          'Burnet County overall: 300–800 ft depending on which side of the Llano Uplift you sit on. Eastern Burnet County is mostly Trinity. Western and southern areas tap Ellenburger and Hickory.',
          'Blanco County: 350–700 ft into the Trinity is the norm, with ranch wells often a bit deeper for higher yield.',
          'Kerrville and Kerr County: 200–600 ft, mostly Trinity, with some shallow Edwards wells along the Guadalupe River corridor.',
        ],
      },
      {
        heading: 'Why drillers cannot guarantee depth',
        body: [
          'No reputable Texas water well driller will quote a guaranteed depth before drilling. The reason is geological: Hill Country formations are fractured and faulted at small scales, and even an excellent regional report only narrows the range.',
          'What a good driller will do is pull every TDLR-registered driller report within a half-mile radius of your property — usually 5 to 30 nearby wells — and quote a depth range based on the actual recorded results in that section. That gives you a realistic budget envelope, not a single number.',
        ],
      },
      {
        heading: 'Cost implications of depth',
        body: [
          'Drilling cost in the Hill Country is typically billed per foot for the actual drilling work, plus fixed costs for casing, mobilization, and the pump system. Per-foot rates in 2026 commonly fall in the $35–$60 range depending on formation hardness and casing requirements.',
          'A 400-ft Trinity well in Boerne is usually a meaningfully smaller project than an 800-ft Hickory well in Fredericksburg, even though both produce a working residential water supply. That is the single biggest reason cost varies so much across the region.',
          'For a deeper breakdown, see our article on water well cost in Texas.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the deepest well in the Texas Hill Country?',
        a: 'On record, public-supply wells in the Hickory aquifer in Mason and McCulloch counties exceed 1,500 ft. Most residential wells stay under 900 ft because deeper drilling rarely produces a better result for a single household.',
      },
      {
        q: 'Will a deeper well give me better water?',
        a: 'Not automatically. Deeper water is often older and can carry more dissolved minerals — including iron, manganese, and in some Hickory zones, naturally occurring radium. Deeper does not equal cleaner. The right depth is the depth where the formation actually produces.',
      },
      {
        q: 'How do I know how deep my well is?',
        a: 'Every well drilled in Texas since the 1970s should have a TDLR-registered driller report on file. We can pull yours from the public Texas Water Development Board database with just your county and parcel number.',
      },
    ],
    related: ['water-well-cost-texas', 'residential-vs-agricultural-wells', 'no-water-checklist'],
  },
  {
    slug: 'signs-well-pump-failing',
    title: 'Six Signs Your Well Pump Is Failing',
    metaTitle: 'Signs Your Well Pump Is Failing (And What to Do)',
    metaDescription:
      'The six warning signs of a failing well pump — and how to tell whether it is the pump, the pressure tank, the switch, or the wire. Hill Country pump diagnostics.',
    publishedAt: '2026-04-12',
    updatedAt: '2026-05-10',
    category: 'Diagnostics',
    excerpt:
      'The six warning signs that say your pump is on borrowed time — and what to do about each.',
    readTime: '6 min read',
    intro: [
      'A well pump rarely fails without warning. By the time the house goes dry, the pump has usually been telling you something was wrong for weeks or months. Catching the early signs can mean replacing a $40 pressure switch instead of pulling and replacing a $2,500 submersible.',
      'Here are the six symptoms that mean something is going wrong, and what each one usually points to.',
    ],
    sections: [
      {
        heading: '1. Pressure drops fast when you open a faucet',
        body: [
          'Healthy pressure in a residential system holds steady around 40–60 PSI for the first 20–60 seconds of any draw. If your pressure tanks immediately when you turn on a faucet, the most common cause is a waterlogged pressure tank — the air bladder has failed and the tank is not storing pressure.',
          'A waterlogged tank forces the pump to cycle on and off rapidly, and rapid cycling is the number-one reason healthy pumps burn out years early. This is the cheapest problem on the list to fix and the one most likely to save the pump if caught quickly.',
        ],
      },
      {
        heading: '2. Pump runs constantly and will not shut off',
        body: [
          'A pump that runs without ever reaching cut-off pressure usually means one of three things: the pressure switch is stuck or set wrong, there is a leak in the system pulling water faster than the pump can pressurize it, or the pump itself is losing performance.',
          'Diagnosing this in order — switch, leak, pump — is what separates a $50 fix from a full pump pull. Always check the switch and visible pipes before you assume the pump is the problem.',
        ],
      },
      {
        heading: '3. Breaker trips when the pump kicks on',
        body: [
          'A submersible pump motor draws a brief surge of current when it starts. If the breaker trips on that surge, the most likely causes are a failing capacitor or control box (above ground), a damaged downhole splice, or a motor that is starting to short to ground.',
          'A clamp meter reading on each leg of the pump circuit tells the story in about 60 seconds. We carry the most common Franklin and Goulds parts on the truck for that reason.',
        ],
      },
      {
        heading: '4. Air spitting at the faucets',
        body: [
          'Air in the lines almost always means the pump is sucking air at the well — either the water level has dropped below the pump intake (drought, over-pumping, or a neighbor with a bigger pump), or the pump is set too high in the casing, or there is a hole in the drop pipe.',
          'This is the symptom most likely to be confused with a low-water emergency. Sometimes the well is fine and the drop pipe failed; sometimes the well genuinely went dry. The fix is very different.',
        ],
      },
      {
        heading: '5. Cloudy or sandy water',
        body: [
          'Sediment that suddenly appears in your water is a flag for either a failing well screen, a damaged pump bowl pulling sand, or a casing problem letting surface or shallow water in.',
          'This one needs a real diagnostic — water sample, video log if necessary, and a yield/drawdown test. Ignoring it ruins fixtures, kills water heaters, and chews up the pump impellers in months.',
        ],
      },
      {
        heading: '6. Pump cycles every few seconds',
        body: [
          'Short-cycling is the death sentence for any pump. If you can hear your pump click on and off every 5–20 seconds when nothing is running, stop using water and call. Almost always it is a waterlogged pressure tank or a check valve problem; both are inexpensive to fix and ruinous if ignored.',
        ],
      },
      {
        heading: 'What to do if you see one of these signs',
        body: [
          'Note exactly what is happening, when it started, and any recent events — a power surge, a lightning strike, a drought, recent neighborhood drilling. Then submit a request through the form. The more specific you are, the more likely we are to bring the right parts on the first visit.',
          'Most Hill Country pump problems are not actually the pump. About six out of ten calls turn out to be the pressure tank, switch, capacitor, or wiring. That is good news — those are the cheap fixes.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I diagnose a well pump problem myself?',
        a: 'You can safely check the breaker, the pressure switch (with the breaker off), and inspect for visible leaks. Anything below ground — pulling the pump, splicing the downhole wire — is dangerous and almost always voids the equipment warranty.',
      },
      {
        q: 'How long does a well pump last?',
        a: 'A quality submersible in clean Hill Country water lasts 12–20 years. Sandy wells, frequent power surges, or undersized pressure tanks shorten that to 5–8 years.',
      },
      {
        q: 'Is it worth repairing an old pump or should I just replace it?',
        a: 'If the pump is over 15 years old and the motor is the failure point, replacement almost always pencils out — labor to pull and reinstall is the same either way, and a new pump resets the clock. If the pump is under 10 years old, repair the specific failed component.',
      },
    ],
    related: ['water-pressure-troubleshooting', 'no-water-checklist', 'water-well-cost-texas'],
  },
  {
    slug: 'water-well-cost-texas',
    title: 'How Much Does a Water Well Cost in Texas? (2026 Guide)',
    metaTitle: 'Water Well Cost in Texas: 2026 Hill Country Pricing Guide',
    metaDescription:
      'Real itemized cost ranges for drilling, casing, pump, pressure tank, and tie-in in the Texas Hill Country. What changes the price and where most people overpay.',
    publishedAt: '2026-04-19',
    updatedAt: '2026-05-10',
    category: 'Costs',
    excerpt: 'Real itemized cost ranges for drilling, casing, pump, and tank in the Hill Country in 2026.',
    readTime: '8 min read',
    intro: [
      'A complete turnkey residential water well in the Texas Hill Country typically costs $18,000 to $35,000 in 2026, depending mostly on depth, casing requirements, and pump system size. That range covers about 80% of new builds we see.',
      'This article breaks down where each dollar actually goes, what changes the price, and the line items most homeowners do not realize they are paying for.',
    ],
    sections: [
      {
        heading: 'The five main cost components',
        body: [
          '1. Drilling — usually billed per foot. In 2026 the Hill Country range is roughly $35–$60 per foot for the borehole itself, depending on formation hardness and casing requirements. A 400-ft well runs $14,000–$24,000 just for the drilling phase.',
          '2. Surface casing and grouting — required by Texas law and the local groundwater conservation district. Typically $2,000–$5,000 depending on county and depth.',
          '3. Pump and motor — a quality submersible (Franklin, Grundfos, Goulds) sized for residential demand runs $1,200–$3,500 for the pump itself, plus wire, splice kit, torque arrestor, safety rope, and pitless adapter.',
          '4. Pressure tank and controls — a properly sized bladder tank, pressure switch, and gauge run $700–$2,500. Constant-pressure VFD controllers add $1,500–$3,000 but pay back in pump life and water comfort for larger homes.',
          '5. Trenching, electrical, and tie-in — the line from well to house, the electrical to the pump, and the connection to your plumbing. $1,500–$5,000 depending on distance and elevation.',
        ],
      },
      {
        heading: 'Realistic total ranges by area',
        body: [
          'Boerne, Comfort, and Kendall County (Trinity aquifer, 350–650 ft): $19,000–$29,000 turnkey.',
          'Marble Falls and Burnet County (mixed Trinity and Ellenburger, 300–650 ft): $18,000–$28,000 turnkey.',
          'Dripping Springs and Hays County (Trinity, 300–900 ft variable): $20,000–$34,000 turnkey, with significant range because of depth uncertainty.',
          'Fredericksburg and Gillespie County (Hickory aquifer, 500–800 ft): $24,000–$38,000 turnkey. Hickory wells are deeper, so drilling cost is higher; mineral treatment is sometimes additional.',
          'Blanco County and ranch wells (Trinity, 350–700 ft): $19,000–$32,000 turnkey, with ag-sized systems running higher.',
        ],
      },
      {
        heading: 'What changes the price most',
        body: [
          'Total depth — the single biggest variable. Every additional 100 ft adds roughly $4,000–$6,000 to the project.',
          'Casing requirements — some counties require steel casing through the entire fresh-water zone. PVC liner is cheaper but not always allowed.',
          'Pump size and pressure system — a 7 GPM pump for a small home is much cheaper than a 20 GPM constant-pressure system for a 5-bath home with irrigation.',
          'Distance from well to house — long pipe runs add trenching cost and sometimes require a buffer tank.',
          'Granite vs limestone vs sandstone — drilling rates vary by formation hardness, and the Hill Country has all three within a few miles of each other.',
        ],
      },
      {
        heading: 'Where homeowners commonly overpay',
        body: [
          'Oversized pumps. A 20 GPM pump in a 2-bath house cycles too often, wears out faster, and was unnecessary in the first place. Sizing should match real fixture count, not a sales preference.',
          'Cheap pressure tanks. A $300 import-grade tank fails in 3–5 years and ruins the pump on its way out. A quality bladder tank runs $700–$1,200 and lasts 12+ years.',
          'No yield test. Skipping the bail and drawdown test before paying for the pump is the most expensive shortcut in the industry. You learn the well is weak only after you have spent $25,000.',
          'Forgetting financing. Most homeowners qualify for monthly payments rather than a lump sum, often at competitive rates, and never ask.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does well drilling cost per foot in Texas?',
        a: 'Hill Country drilling cost in 2026 typically runs $35–$60 per foot for the borehole. Casing, pump, tank, and tie-in are quoted separately because they vary independently.',
      },
      {
        q: 'Are water wells covered by homeowners insurance?',
        a: 'Generally no for normal wear or pump failure. Lightning strikes and some weather damage may be covered. Replacement of an aging pump or pressure tank is treated as maintenance and is not insurable.',
      },
      {
        q: 'Can I finance a water well in Texas?',
        a: 'Yes. Specialized lenders finance water wells specifically, and many homeowners qualify for terms similar to a home improvement loan. Ask about it in the form notes when you request a quote.',
      },
      {
        q: 'How much does a well pump replacement cost?',
        a: 'A standalone residential pump replacement in the Hill Country typically runs $2,500–$5,500 — pump, wire, parts, and labor to pull and reset the column. Pressure tank replacement is $900–$2,200 separately.',
      },
    ],
    related: ['well-depth-texas-hill-country', 'residential-vs-agricultural-wells', 'signs-well-pump-failing'],
  },
  {
    slug: 'no-water-checklist',
    title: 'No Water at the House? Run This 5-Minute Checklist First',
    metaTitle: 'No Water at the House? 5-Minute Homeowner Checklist',
    metaDescription:
      'Before you submit an emergency request, run this 5-minute homeowner checklist. About a third of no-water calls turn out to be a tripped breaker or a switch.',
    publishedAt: '2026-04-26',
    updatedAt: '2026-05-10',
    category: 'Diagnostics',
    excerpt: 'A 5-minute homeowner checklist before you submit a request — saves time and sometimes the service fee.',
    readTime: '4 min read',
    intro: [
      'When the house goes dry, the first instinct is to call for emergency service. That is sometimes correct — but about one in three no-water calls turns out to be something the homeowner can fix in two minutes once they know where to look.',
      'Run through this short checklist before you submit a request. If the answer is still no water, submit an Urgency 5 request through the form and we will move fast.',
    ],
    sections: [
      {
        heading: 'Step 1 — Check the breaker',
        body: [
          'Find your main electrical panel. Look for the breaker labeled "Well," "Pump," or sometimes "Sub Pump." If it is tripped — sitting in the middle position rather than fully on or off — flip it fully off, then fully on.',
          'If the breaker holds, you may have water back within 30–60 seconds. If it trips again immediately, stop. Tripping breakers usually indicate a real electrical problem, and resetting repeatedly can damage the pump motor.',
        ],
      },
      {
        heading: 'Step 2 — Check the pressure switch',
        body: [
          'Find the pressure switch — usually a small gray box on the pipe near your pressure tank. With the breaker off, you can manually push the contactor lever to test the switch. Switches fail surprisingly often, especially after lightning storms.',
          'If you are not comfortable with this step, skip it. Pressure switches are inexpensive and we replace them frequently — often it is the entire fix.',
        ],
      },
      {
        heading: 'Step 3 — Check the pressure tank',
        body: [
          'Tap the side of your pressure tank with a knuckle. The top third should sound hollow (air); the bottom two-thirds should sound dull (water). If the entire tank sounds dull, the bladder has failed and the tank is waterlogged. That alone can cause no-water symptoms by short-cycling the pump.',
        ],
      },
      {
        heading: 'Step 4 — Look for visible leaks',
        body: [
          'Walk the line from the well to the house if you can. A buried leak between the pump and the pressure tank can drain the system faster than the pump can refill it. Wet patches, soft ground, or unusually green grass in a line from your well are all clues.',
        ],
      },
      {
        heading: 'Step 5 — Check the well cap',
        body: [
          'If your well cap is cracked or sitting loose, surface water can enter and overload the pump. Note the condition but do not remove the cap — it is sealed for a reason and needs proper sanitization if opened.',
        ],
      },
      {
        heading: 'If you still have no water — submit a request',
        body: [
          'When you submit, include: how long you have had no water, anything that happened just before (storm, surge, livestock incident), what your breaker did, and what your pressure gauge reads (if visible). Mark Urgency 5 for true emergencies.',
          'We carry the most common Franklin and Goulds parts on the truck and can usually restore water on the first visit.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I know if my well went dry vs the pump just failed?',
        a: 'Air spitting at the faucets and dropping water table reports in your area both point to a dry well. A clean stop with no air, after years of normal service, more often points to a pump or electrical failure. We can confirm with a downhole sounding in 15 minutes.',
      },
      {
        q: 'Should I keep flipping the breaker until it holds?',
        a: 'No. Resetting a tripping breaker more than twice can burn the pump motor. If the breaker trips again immediately, stop and submit a service request.',
      },
      {
        q: 'Is it safe to drink water that just came back after a no-water episode?',
        a: 'If the system was opened to air or if you suspect contamination, run cold water for 5 minutes and consider a coliform test before drinking. After repairs, we always disinfect the system before sign-off.',
      },
    ],
    related: ['signs-well-pump-failing', 'water-pressure-troubleshooting', 'water-well-cost-texas'],
  },
  {
    slug: 'residential-vs-agricultural-wells',
    title: 'Residential vs Agricultural Wells: What Actually Changes',
    metaTitle: 'Residential vs Agricultural Wells: Cost & System Differences',
    metaDescription:
      'When ag-sized wells make sense, what they cost, and the system differences that matter for cattle, irrigation, and large-acreage Hill Country properties.',
    publishedAt: '2026-05-03',
    updatedAt: '2026-05-10',
    category: 'Buying',
    excerpt: 'When ag-sized makes sense, what it costs, and the system differences that matter.',
    readTime: '6 min read',
    intro: [
      'A residential well and an agricultural well share the same basic anatomy — borehole, casing, pump, tank, electrical. Beyond that, they are sized for very different worlds. Getting the sizing wrong is one of the more expensive mistakes in rural water.',
      'Here is what actually changes between a 4-bedroom-home well and a working ranch well, and how to know which one your property needs.',
    ],
    sections: [
      {
        heading: 'How residential wells are sized',
        body: [
          'Residential wells are sized for fixture count and peak demand. A typical Hill Country home with 2–3 bathrooms, a washing machine, and a hose bib has a peak demand of 8–12 gallons per minute (GPM) sustained for 10–15 minutes — for a long shower or a dishwasher cycle.',
          'A 7–10 GPM submersible pump with a properly sized pressure tank handles that load comfortably. Larger homes with 4+ baths or any irrigation usually move to 15–20 GPM and a constant-pressure VFD controller.',
        ],
      },
      {
        heading: 'How agricultural wells are different',
        body: [
          'Agricultural wells are sized for sustained demand over hours, not minutes. A working cow needs about 15 gallons per day. A 50-head herd is 750 gallons per day baseline, and that doubles in summer.',
          'Irrigation is the bigger driver. Hay or pasture irrigation can demand 25–50 GPM continuously for hours. Vineyards, orchards, and livestock combined can put a small ranch over 5,000 gallons per day.',
          'That changes the entire system. The pump goes to 20–40 GPM. The pressure system shifts from a residential bladder tank to a buffer storage tank — often 1,500–5,000 gallons — with a separate booster pump feeding the irrigation. The electrical service jumps from 30 amp to 50–60 amp dedicated. The well casing is typically larger diameter to accept the bigger pump.',
        ],
      },
      {
        heading: 'When you actually need an ag well',
        body: [
          'Cattle, horses, or other livestock above 5–10 head — most household wells will keep up with a few animals. Past that, sustained demand becomes a problem.',
          'Hay or pasture irrigation, even partial — irrigation demand is the single biggest reason a well that worked fine for the house suddenly cannot keep up.',
          'A vineyard, orchard, or organized food production operation — almost always needs ag-sized water.',
          'A second home, casita, or ADU on the same property — some of these can be on the same residential well; others need a buffered system.',
        ],
      },
      {
        heading: 'Cost difference',
        body: [
          'A residential turnkey system in the Hill Country runs $18,000–$32,000. An ag-capable system on the same property runs $28,000–$60,000+ depending on storage tank size, irrigation infrastructure, and electrical service upgrades.',
          'The good news: many of those costs (drilling, casing, ag-sized pump) overlap. The added cost is mostly storage tank, irrigation pump, and trenching. If you are planning to expand into ag use over time, sizing the original well bigger is usually cheaper than re-drilling.',
        ],
      },
      {
        heading: 'What to do before deciding',
        body: [
          'Be honest about your real demand. List every use: household, livestock, irrigation, ADU, future plans. Compute peak GPM and total daily gallons.',
          'Ask the driller for a yield test before you commit to the pump. A 30 GPM ag well is irrelevant if the formation only produces 12 GPM — yield decides everything.',
          'Plan for storage. Even a strong ag well benefits from buffer storage so the pump runs in long cycles instead of short ones — that is the difference between a 20-year pump and a 6-year one.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I upgrade a residential well to an agricultural well later?',
        a: 'Sometimes. If the borehole and casing diameter can accept a larger pump, you can upgrade the pump, electrical, and add storage without re-drilling. If the casing is too small, a second well is sometimes cheaper than retrofitting.',
      },
      {
        q: 'How many gallons per day does a Hill Country ranch need?',
        a: 'A working cow drinks ~15 gallons per day; a horse ~10–15. Add household use (~150 gallons per person per day) and irrigation. A typical 25-acre Hill Country ranch with a small herd and household use lands around 1,500–3,000 gallons per day.',
      },
      {
        q: 'Do agricultural wells need different permits in Texas?',
        a: 'Permitting is by the local groundwater conservation district. Some districts allow higher production for ag use; some require additional registration when production exceeds residential thresholds. We handle the permitting either way.',
      },
    ],
    related: ['water-well-cost-texas', 'well-depth-texas-hill-country', 'water-pressure-troubleshooting'],
  },
  {
    slug: 'water-pressure-troubleshooting',
    title: 'Water Pressure Troubleshooting for Hill Country Wells',
    metaTitle: 'Water Pressure Troubleshooting Guide for Well Owners',
    metaDescription:
      'Why your water pressure dropped — and how to tell whether it is the pressure tank, the switch, the pump, or scale buildup. Hill Country well diagnostics.',
    publishedAt: '2026-05-10',
    updatedAt: '2026-05-10',
    category: 'Diagnostics',
    excerpt: 'Why your pressure dropped — and how to tell the tank from the pump from the switch.',
    readTime: '6 min read',
    intro: [
      'Pressure problems are the most common service call in well systems, and also the most misdiagnosed. Most homeowners assume "weak pressure means the pump is dying." Sometimes that is right. Most of the time it is one of three other things — and they are all cheaper to fix.',
      'Here is a structured way to think about pressure problems before you spend money on the wrong fix.',
    ],
    sections: [
      {
        heading: 'Symptom 1 — Pressure used to be strong, now it is weak everywhere',
        body: [
          'If pressure is low at every fixture in the house and used to be normal, the order of likely causes is: pressure switch out of adjustment, waterlogged pressure tank, then pump losing performance. That is the ranking by frequency, and it is also the ranking by repair cost.',
          'Read your pressure gauge. If it cycles between 30 and 50 PSI when it should be 40 and 60, the switch is set wrong or failing. Adjustment is a 5-minute fix.',
        ],
      },
      {
        heading: 'Symptom 2 — Pressure drops fast then slowly recovers',
        body: [
          'Open a faucet. If pressure drops to almost nothing in the first 10 seconds and slowly climbs back as the pump runs, you have a waterlogged pressure tank. The bladder failed and the tank is no longer storing pressurized water — the pump has to do all the work in real time.',
          'A waterlogged tank also short-cycles the pump, which is the number-one reason healthy pumps die early. Replace the tank, save the pump.',
        ],
      },
      {
        heading: 'Symptom 3 — Pressure is low at one fixture only',
        body: [
          'If the rest of the house is fine but one shower or faucet is weak, the well system is not the problem. The likely causes are an aerator clogged with sediment, a partially closed shutoff valve under the fixture, or scale buildup in the supply line to that fixture.',
          'Hill Country water is hard, and scale builds up over years. Often a fixture replacement or supply-line flush is the entire fix.',
        ],
      },
      {
        heading: 'Symptom 4 — Pressure is fine in winter, weak in summer',
        body: [
          'Seasonal pressure drops usually point to one of two things: irrigation demand exceeding pump output, or a dropping water table during dry months that lowers the pump submergence and reduces effective output.',
          'The fix depends on which it is. If the formation produces enough but the pump cannot keep up with combined demand, a constant-pressure VFD controller often solves it. If the water table is dropping, the pump may need to be set deeper or the well may need to be deepened.',
        ],
      },
      {
        heading: 'Symptom 5 — Pressure is good but flow is weak',
        body: [
          'Pressure (PSI) and flow (GPM) are not the same. A house can show 50 PSI on the gauge but still feel weak when two faucets are open. That is usually a pump or formation that cannot sustain GPM, not a pressure problem at all.',
          'A drawdown test — open the system, time how long it takes to drop pressure under sustained load — tells you whether the pump can keep up with real-world demand.',
        ],
      },
      {
        heading: 'When to call',
        body: [
          'Anything that involves pulling the pump or splicing downhole wire is a service call. Anything above ground — switch, gauge, tank — can usually be diagnosed remotely with a few clear photos and gauge readings.',
          'Submit a request with your symptoms, gauge reading, and any recent events. We will tell you what to expect before the truck rolls.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What should my well pressure be?',
        a: 'Most Hill Country residential systems run on a 40/60 PSI switch — pump kicks on at 40, off at 60. Larger homes sometimes run 50/70. Constant-pressure VFD systems hold steady at a target like 60 PSI.',
      },
      {
        q: 'How do I know if my pressure tank is bad?',
        a: 'Tap the side of the tank: the top third should sound hollow, the bottom two-thirds should sound full. If the entire tank sounds full, the bladder has failed. Also: if the pump cycles every 10–20 seconds with light use, the tank is shot.',
      },
      {
        q: 'Can I just turn up the pressure switch?',
        a: 'You can adjust within the range your pump and tank are rated for, but turning up the cut-off above the tank rating risks rupturing the bladder, and exceeding the pump rating shortens its life. Adjustment helps when the switch drifts; it does not fix the underlying cause of weak pressure.',
      },
    ],
    related: ['signs-well-pump-failing', 'no-water-checklist', 'water-well-cost-texas'],
  },
];

export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
