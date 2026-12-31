// City hub + city/service landing pages (draft branch: draft/city-service-pages).
// Prices are Mete's published starting prices; keep in sync with MEMORY / service pages.
// Affiliate links are intentionally NOT duplicated here (Associates appeal pending).

export interface ServiceInfo {
  key: string;
  name: string;
  price: string;
  detail: string;
  existingSlug: string; // existing San Mateo service page for internal linking
}

export const services: Record<string, ServiceInfo> = {
  appliance: {
    key: 'appliance', name: 'Appliance Installation', price: 'Dishwasher from $190 · Washer & dryer pair from $350 · Over-range microwave from $210',
    detail: 'Dishwashers, washers, dryers and over-the-range microwaves, disconnected, reconnected, leveled and leak-checked. The appliance needs to be delivered to your home before the appointment; we do not move or transport appliances.',
    existingSlug: 'appliance-installation-san-mateo',
  },
  water: {
    key: 'water', name: 'Water Filter & RO Installation', price: 'From $190 · $220 if the countertop needs drilling',
    detail: 'Under-sink reverse osmosis and inline filter systems (Waterdrop, iSpring and similar), including the dedicated drinking-water faucet. If your stone countertop has no spare hole, we can drill one — that is the $220 starting price.',
    existingSlug: 'water-treatment-installation-san-mateo',
  },
  faucet: {
    key: 'faucet', name: 'Faucet Replacement', price: 'From $190',
    detail: 'Kitchen and bathroom faucet replacement: old fixture out, mounting surface cleaned, new faucet installed and checked for leaks, including tired shut-off valves under the sink. You supply the faucet you want.',
    existingSlug: 'faucet-replacement-san-mateo',
  },
  tv: {
    key: 'tv', name: 'TV Mounting', price: 'From $190 · $250 with in-wall cable concealment',
    detail: 'Perfectly level TV mounting on drywall, studs or above a fireplace, with optional in-wall cable concealment for a clean floating look. Same-day after-hours installs are available at $300.',
    existingSlug: 'tv-mounting-san-mateo',
  },
  light: {
    key: 'light', name: 'Light Fixture Installation', price: 'From $190',
    detail: 'Chandeliers, pendants, flush mounts and vanity lights, swapped safely on the existing wiring. Tell us the ceiling height when you book — our ladder reaches 10 ft.',
    existingSlug: 'light-fixture-installation-san-mateo',
  },
  disposal: {
    key: 'disposal', name: 'Garbage Disposal Installation', price: 'From $150',
    detail: 'Garbage disposal replacement with watertight drain connections and a leak check, including the dishwasher air-gap connection California code requires.',
    existingSlug: 'garbage-disposal-installation-san-mateo',
  },
  art: {
    key: 'art', name: 'Art & Mirror Installation', price: 'From $100/hr',
    detail: 'Heavy mirrors, oversized art and gallery walls hung level and secure, with hardware matched to your wall type — studs where possible, rated anchors where not.',
    existingSlug: 'art-installation-san-mateo',
  },
  furniture: {
    key: 'furniture', name: 'Furniture Assembly', price: 'From $100/hr',
    detail: 'IKEA, Wayfair and flat-pack furniture assembled correctly and sturdily, with wall anchoring for dressers and bookshelves where kids are in the home.',
    existingSlug: 'furniture-assembly-san-mateo',
  },
};

export interface CityInfo {
  slug: string;
  name: string;
  intro: string;
  neighborhoods: string[];
  housingNote: string;
  faqs: { q: string; a: string }[];
  combos: { service: string; localNote: string }[];
  nearby: string[]; // city slugs
}

export const cities: CityInfo[] = [
  {
    slug: 'san-jose', name: 'San Jose',
    intro: 'San Jose is where a large share of our week is spent — dishwasher and laundry installs in Almaden and Evergreen, RO systems in newer Blossom Hill kitchens, and faucet and disposal swaps in the ranch homes around Willow Glen. If it mounts, connects or filters, we have probably installed one on a street near yours.',
    neighborhoods: ['Willow Glen', 'Almaden Valley', 'Evergreen', 'Blossom Hill', 'Cambrian', 'Rose Garden', 'Berryessa', 'West San Jose'],
    housingNote: 'Much of San Jose is post-war ranch housing with original under-sink plumbing: stiff shut-off valves, tired supply lines and disposals at end of life. We check those connections on every kitchen job and tell you before we start if a valve should be replaced while we are under there — it is far cheaper than a second trip.',
    faqs: [
      { q: 'Do you charge extra to come to San Jose?', a: 'No travel surcharge for San Jose jobs. The starting prices on this page are the same prices we quote in San Mateo and Burlingame; the final price depends on the job, not the zip code.' },
      { q: 'How fast can you get to San Jose?', a: 'We are in San Jose most weeks, so same-week appointments are common. Text photos of the job to (650) 740-9472 and we will give you a firm price and the next open slot.' },
    ],
    combos: [
      { service: 'appliance', localNote: 'In San Jose we most often install dishwashers in Willow Glen and Almaden kitchens and washer/dryer pairs in Evergreen and Blossom Hill laundry rooms. Many of these homes still have the original shut-off valves and rubber washer hoses; we recommend braided stainless hoses at install time, because a burst rubber hose is the most common laundry-room flood we see.' },
      { service: 'water', localNote: 'San Jose water is hard enough that under-sink RO is one of our most requested installs here, from tankless Waterdrop units in newer Blossom Hill homes to iSpring systems in Cambrian ranch kitchens. Granite and quartz counters usually need a drilled faucet hole — send us a photo of your sink area and we will confirm whether the $190 or $220 starting price applies.' },
      { service: 'faucet', localNote: 'Faucet replacements in San Jose often come with a surprise under the sink: corroded shut-off valves that no longer close. We carry replacements and can swap tired valves during the same visit, so the new faucet is not held hostage by 40-year-old plumbing.' },
    ],
    nearby: ['sunnyvale', 'fremont', 'san-carlos'],
  },
  {
    slug: 'san-francisco', name: 'San Francisco',
    intro: 'San Francisco jobs are their own discipline: plaster walls in Richmond and Sunset row houses, lath-and-plaster in Marina flats, high ceilings in Pacific Heights, and buildings where the elevator, the loading zone and the HOA rules all have to be planned before the drill comes out. We work in the city every week and plan for all of it.',
    neighborhoods: ['Richmond District', 'Sunset District', 'Marina', 'Pacific Heights', 'Noe Valley', 'Bernal Heights', 'Mission', 'Russian Hill'],
    housingNote: 'Older San Francisco homes often have plaster over lath or wood, which needs different anchors and slower drilling than drywall — and knob-and-tube wiring in some pre-war buildings, which is licensed-electrician scope we will flag honestly rather than touch. For fixtures, tell us your ceiling height: our ladder reaches 10 ft, and many city ceilings are taller.',
    faqs: [
      { q: 'Can you work in condo buildings with HOA rules?', a: 'Yes, regularly. Tell us the building rules when you book — work hours, elevator reservation, insurance certificate — and we will schedule inside them. Text the details to (650) 740-9472.' },
      { q: 'Do you mount TVs on plaster walls?', a: 'Yes. Plaster needs the right anchors and stud finding; we locate structure first and never hang a TV on plaster alone.' },
    ],
    combos: [
      { service: 'light', localNote: 'Dining-room chandeliers and entry pendants are the classic San Francisco fixture job, often in Richmond and Sunset homes with 9–10 ft ceilings. Send a photo of the fixture and the ceiling height; if it is above our 10 ft ladder reach we will tell you straight away instead of wasting your time.' },
      { service: 'tv', localNote: 'TV mounting in San Francisco usually means plaster walls, a fireplace, or both. We find the studs behind the plaster, mount level, and can conceal cables in-wall where the wall construction allows it. In condo buildings we work within HOA hours and elevator rules.' },
      { service: 'appliance', localNote: 'City appliance installs are about access: narrow hallways, stairs, and kitchens where the dishwasher barely fits the opening. Measure the opening and send photos before delivery day — we will confirm the new unit fits and what connection parts you need, so installation day is one visit, not two.' },
    ],
    nearby: ['burlingame', 'belmont', 'san-carlos'],
  },
  {
    slug: 'belmont', name: 'Belmont',
    intro: 'Belmont is close to our Burlingame base, and it shows in the work: RO systems in the hillside homes above Ralston, light fixtures in Carlmont and Hallmark, and a steady stream of kitchen updates in the ranch homes between El Camino and the hills.',
    neighborhoods: ['Carlmont', 'Hallmark', 'Belmont Hills', 'Sterling Downs', 'Homeview', 'Central Belmont'],
    housingNote: 'Belmont mixes 1950s ranch homes on the flat with hillside houses that have steep driveways and stairs to the front door. For appliance work, tell us about access when you book; for water systems, the older flatland homes often have original galvanized-era plumbing under the sink that we check before connecting anything new.',
    faqs: [
      { q: 'How much is RO installation in Belmont?', a: 'Water filter and RO installation starts at $190 in Belmont, or $220 if the countertop needs a new faucet hole drilled. That is the installed price for a standard under-sink system — text a photo of your sink cabinet for a firm quote.' },
      { q: 'Are you local to Belmont?', a: 'We are based in Burlingame, about 15 minutes away, and work in Belmont, San Carlos and Redwood City constantly. No travel surcharge.' },
    ],
    combos: [
      { service: 'water', localNote: 'Under-sink RO is our most requested Belmont job. In Carlmont and Sterling Downs kitchens the question is usually the countertop: granite or quartz without a spare hole means drilling, which is the $220 starting price; a spare soap-dispenser hole means $190. A photo of your sink settles it in one text.' },
      { service: 'light', localNote: 'Belmont fixture work ranges from dining chandeliers in Hallmark to vanity lights in Carlmont bathrooms. Hillside homes sometimes have vaulted ceilings — tell us the height when you book, since our ladder reaches 10 ft.' },
    ],
    nearby: ['san-carlos', 'burlingame', 'hillsborough'],
  },
  {
    slug: 'hillsborough', name: 'Hillsborough',
    intro: 'Hillsborough homes ask for a different standard: heavy mirrors and art that must hang perfectly, high-end appliances that must not be scratched, and work areas left exactly as found. That is the work we are known for on the Peninsula — careful, clean, and quiet about it.',
    neighborhoods: ['Lower Hillsborough', 'Upper Hillsborough', 'Hillsborough Hills', 'Skyfarm', 'De Guigne'],
    housingNote: 'Many Hillsborough homes have stone, tile or wood-paneled walls where a wrong hole is an expensive mistake, and kitchens with panel-ready appliances that need precise leveling to sit flush. We measure twice, protect floors and counters, and confirm placement with you before anything is drilled or connected.',
    faqs: [
      { q: 'Can you hang very heavy mirrors and art?', a: 'Yes — heavy mirrors and oversized pieces are a specialty. We use French cleats and rated hardware matched to the wall, and we confirm exact placement and height with you before drilling.' },
      { q: 'Do you install panel-ready / built-in appliances?', a: 'We install dishwashers, laundry pairs and over-range microwaves including panel-ready models, leveled and aligned with the cabinetry. Send the model number and photos of the opening for a firm quote.' },
    ],
    combos: [
      { service: 'art', localNote: 'In Hillsborough the art is often the most valuable thing in the room. We hang heavy mirrors and large pieces on French cleats or rated anchors, level to the millimeter, and walk the placement with you first — on stone or paneled walls there is no second hole.' },
      { service: 'appliance', localNote: 'Hillsborough appliance installs are usually high-end replacements: panel-ready dishwashers that must sit flush, laundry pairs in finished rooms, microwaves that must align with custom cabinetry. We protect the floors, level precisely, and leak-check every connection before we leave.' },
    ],
    nearby: ['burlingame', 'belmont', 'san-carlos'],
  },
  {
    slug: 'san-carlos', name: 'San Carlos',
    intro: 'San Carlos — the City of Good Living — is prime Nar Technique territory: RO and filter systems in White Oaks and Howard Park kitchens, faucets and disposals in the Eichler-adjacent tracts, and fixture swaps all along Laurel Street\'s neighborhoods.',
    neighborhoods: ['White Oaks', 'Howard Park', 'Clearfield Park', 'Cordes', 'Devonshire', 'Crestview'],
    housingNote: 'A lot of San Carlos housing is 1940s–60s tract homes, many lovingly remodeled once already. The kitchens often have stone counters from that remodel and plumbing that was not touched — so the faucet hole question and the shut-off valve question decide the real price. Photos answer both before we arrive.',
    faqs: [
      { q: 'Do you install water filters in San Carlos?', a: 'Yes, constantly — under-sink RO and inline systems start at $190, or $220 with countertop drilling. Text a photo of the sink area to (650) 740-9472 for a firm price.' },
      { q: 'Can you combine jobs in one visit?', a: 'Yes, and it usually saves you money: a faucet plus a disposal, or a filter plus a shut-off valve, in one trip. List everything in your first text and we will price the bundle.' },
    ],
    combos: [
      { service: 'water', localNote: 'Filter and RO installs are our bread and butter in San Carlos, from White Oaks to Crestview. Tank-type systems, tankless Waterdrop units, replacements of tired old filters — we bring the large plastic housing wrenches these systems need, so the job finishes in one visit.' },
      { service: 'faucet', localNote: 'San Carlos faucet jobs often pair with a disposal or filter in the same under-sink space. Bundling them into one visit is cheaper than two trips, and everything under the sink gets leak-checked together at the end.' },
    ],
    nearby: ['belmont', 'burlingame', 'hillsborough'],
  },
  {
    slug: 'burlingame', name: 'Burlingame',
    intro: 'Burlingame is home base. Nar Technique is based here, which means the fastest scheduling, the easiest same-day slots, and a handyman who probably installed something on your street already — from Lyon Hoag and Burlingame Terrace to the condos along El Camino and Bayshore.',
    neighborhoods: ['Burlingame Terrace', 'Lyon Hoag', 'Easton Addition', 'Burlingame Hills', 'Mills Estates', 'Downtown / Burlingame Avenue'],
    housingNote: 'Burlingame housing runs from 1920s–40s homes near downtown — plaster walls, older plumbing, real wood floors to protect — to newer condos and townhomes with HOA rules. We know both, and being local means small jobs that are not worth a long drive for other handymen are worth it for us.',
    faqs: [
      { q: 'Can you do same-day work in Burlingame?', a: 'Often, yes — we are based here. Same-day after-hours TV installation is $300; for other jobs, text photos to (650) 740-9472 and we will tell you the earliest slot honestly.' },
      { q: 'Do you work in Burlingame condos?', a: 'Yes, including buildings along El Camino and Bayshore. Tell us the HOA work hours and elevator rules when you book.' },
    ],
    combos: [
      { service: 'tv', localNote: 'TV mounting is a same-day possibility in Burlingame because we are already here. Plaster walls in the older homes near downtown, fireplaces in Burlingame Hills, in-wall concealment where the wall allows — and same-day after-hours installs at $300 when the game cannot wait.' },
      { service: 'water', localNote: 'Burlingame kitchens get the full range: tankless RO in remodeled Easton Addition homes, filter replacements in Lyon Hoag, drilled stone counters in the Hills. Being local, we can often fit a filter install between other jobs the same week.' },
    ],
    nearby: ['hillsborough', 'belmont', 'san-francisco'],
  },
  {
    slug: 'fremont', name: 'Fremont',
    intro: 'Fremont is a regular run for us across the Dumbarton: appliance installs in Mission San Jose and Irvington, RO systems in Warm Springs and Ardenwood, and kitchen fixture work in the big tract neighborhoods of Mission and Centerville.',
    neighborhoods: ['Mission San Jose', 'Irvington', 'Warm Springs', 'Ardenwood', 'Centerville', 'Niles', 'Sundale'],
    housingNote: 'Fremont homes are often larger, newer and multi-generational, with heavy daily kitchen and laundry use — which means disposals, dishwashers and washer hoses wear out on schedule. We install for durability: braided stainless lines, air gaps done to code, and connections checked under load.',
    faqs: [
      { q: 'Do you charge travel fees to Fremont?', a: 'No travel surcharge. Starting prices are the same as on the Peninsula; we batch Fremont jobs into regular East Bay days, so scheduling is usually within the same week.' },
      { q: 'Can you install a disposal and dishwasher together?', a: 'Yes — that pairing is common in Fremont kitchens, and California code requires an air gap when the dishwasher drains through the disposal. One visit, both done, everything leak-checked.' },
    ],
    combos: [
      { service: 'appliance', localNote: 'Fremont appliance work is high-volume family kitchens and laundry rooms: dishwashers in Mission San Jose, washer/dryer pairs in Warm Springs and Ardenwood. We replace tired rubber washer hoses with braided stainless at install time — cheap insurance in homes where the laundry runs daily.' },
      { service: 'water', localNote: 'RO systems are extremely popular in Fremont, and we install and replace them across Mission, Irvington and Warm Springs — tankless Waterdrop units, classic tank systems, and full replacements of old filters. Stone counters without a spare hole are the $220 drilled starting price.' },
    ],
    nearby: ['sunnyvale', 'san-jose', 'san-carlos'],
  },
  {
    slug: 'sunnyvale', name: 'Sunnyvale',
    intro: 'Sunnyvale keeps us busy with the practical stuff done well: dishwashers and laundry pairs in the tract homes around Ortega and Ponderosa, faucets in Lakewood and Cherry Chase, and filter systems in kitchens that cook every day.',
    neighborhoods: ['Ortega', 'Ponderosa', 'Lakewood', 'Cherry Chase', 'Birdland', 'Heritage District'],
    housingNote: 'Sunnyvale is mostly 1950s–70s tract housing, much of it remodeled in stages. The pattern we see: new stone counters and cabinets over original under-sink plumbing. Shut-off valves and supply lines are the weak point, and we check them on every kitchen install.',
    faqs: [
      { q: 'How quickly can you come to Sunnyvale?', a: 'We run South Bay days regularly — San Jose, Sunnyvale and Fremont in the same loop — so same-week slots are normal. Text photos for a firm price and the next opening.' },
      { q: 'Do you haul away the old appliance?', a: 'We disconnect and can move the old unit to your driveway or garage for pickup. Haul-away depends on the unit and access — ask when you book and we will price it honestly.' },
    ],
    combos: [
      { service: 'appliance', localNote: 'Dishwasher and laundry installs are our most common Sunnyvale jobs, from Ortega to Lakewood. Stairs and tight laundry closets are the usual complications — send photos of the space and the path to it, and we will confirm the plan before delivery day.' },
      { service: 'faucet', localNote: 'Sunnyvale faucet replacements frequently reveal shut-off valves that have not turned in decades. We can replace them in the same visit, so a simple faucet swap does not turn into a plumbing emergency.' },
    ],
    nearby: ['san-jose', 'fremont', 'san-carlos'],
  },
  {
    slug: 'san-mateo', name: 'San Mateo',
    intro: 'San Mateo is the other half of our home turf — most of our service pages carry its name for a reason. Dishwashers and disposals in Baywood and Aragon, RO systems in Laurelwood and Beresford, TV mounting and fixtures in the condos around Hillsdale and downtown. If you are in San Mateo, you are never far from our next job.',
    neighborhoods: ['Baywood', 'Aragon', 'Beresford', 'Laurelwood', 'Hillsdale', 'Hayward Park', 'Shoreview', 'San Mateo Village'],
    housingNote: 'San Mateo housing spans 1920s–40s homes near downtown and Baywood — plaster walls, older under-sink plumbing, hardwood floors worth protecting — through Eichlers in the Highlands to newer condos with HOA rules. We check shut-off valves and supply lines on every kitchen job and plan building access before we arrive, so the work finishes in one visit.',
    faqs: [
      { q: 'Are you local to San Mateo?', a: 'Yes — Nar Technique is based in neighboring Burlingame and works in San Mateo constantly, which means fast scheduling and no travel surcharge. Text photos of the job to (650) 740-9472 for a firm price.' },
      { q: 'Can you combine several small jobs in one visit?', a: 'Yes, and it usually saves you money: a faucet plus a disposal, a filter plus a shut-off valve, a fixture plus a dimmer. List everything in your first text and we will price the bundle.' },
    ],
    combos: [],
    nearby: ['burlingame', 'foster-city', 'belmont'],
  },
  {
    slug: 'foster-city', name: 'Foster City',
    intro: 'Foster City is five minutes from our Burlingame base across the lagoon, and its planned neighborhoods make for straightforward, satisfying work: RO systems and faucets in Edgewater and Beach Park kitchens, laundry pairs in Shell and Marlin, TV mounting and fixtures in the townhomes and condos along the water.',
    neighborhoods: ['Edgewater', 'Beach Park', 'Shell', 'Marlin', 'Dolphin', 'Harbor'],
    housingNote: 'Foster City was built from the 1960s on, so the housing is more uniform than the older Peninsula towns — but much of it is townhomes and condos with HOA rules on work hours and parking, and original under-sink plumbing that is now at replacement age. Tell us the building rules when you book and we will schedule inside them.',
    faqs: [
      { q: 'Do you charge extra to come to Foster City?', a: 'No travel surcharge — Foster City is one of the closest cities to our Burlingame base. The starting prices on this page are the same prices we quote everywhere.' },
      { q: 'Can you work in Foster City townhomes and condos?', a: 'Yes, regularly. Send the HOA work hours and any parking or elevator rules with your first text to (650) 740-9472 and we will plan around them.' },
    ],
    combos: [],
    nearby: ['san-mateo', 'belmont', 'burlingame'],
  },
  {
    slug: 'redwood-city', name: 'Redwood City',
    intro: 'Redwood City keeps us busy from the hills to the bay: appliance and faucet work in Roosevelt and Friendly Acres, RO systems in Redwood Shores, fixtures and art in Emerald Hills and Farm Hill homes with views worth framing. It is a regular stop on our Peninsula loop, not a special trip.',
    neighborhoods: ['Emerald Hills', 'Farm Hill', 'Redwood Shores', 'Roosevelt', 'Friendly Acres', 'Woodside Plaza', 'Centennial', 'Stambaugh-Heller'],
    housingNote: 'Redwood City mixes older homes near downtown — original plumbing, plaster in places — with hillside houses that have stairs and steep driveways, and the planned streets of Redwood Shores. For appliance work, tell us about access when you book; for kitchen work, a photo under the sink tells us the valve and countertop situation before we arrive.',
    faqs: [
      { q: 'How fast can you get to Redwood City?', a: 'We are in Redwood City and San Carlos most weeks, so same-week appointments are common. Text photos of the job to (650) 740-9472 for a firm price and the next open slot.' },
      { q: 'Do you install water filter and RO systems in Redwood City?', a: 'Yes — under-sink RO and inline systems start at $190, or $220 if the countertop needs a new faucet hole drilled. A photo of your sink area settles which price applies.' },
    ],
    combos: [],
    nearby: ['san-carlos', 'belmont', 'palo-alto'],
  },
  {
    slug: 'palo-alto', name: 'Palo Alto',
    intro: 'Palo Alto homes reward careful work: art and mirrors in Professorville and Crescent Park, fixtures in College Terrace and Old Palo Alto, appliance and faucet installs in Midtown and Barron Park. We bring the same standard as everywhere — measured twice, drilled once, left clean.',
    neighborhoods: ['Professorville', 'Old Palo Alto', 'Crescent Park', 'College Terrace', 'Barron Park', 'Midtown', 'Charleston Meadows', 'Green Acres'],
    housingNote: 'Palo Alto housing ranges from pre-war homes with plaster walls to Eichlers in Green Acres and Greenmeadow — post-and-beam construction where fixture and TV placement has to respect the structure, and radiant-heat slabs you never drill into. We confirm placement with you before anything is mounted, and for fixtures we ask the ceiling height first: our ladder reaches 10 ft.',
    faqs: [
      { q: 'Can you hang art and mirrors in older Palo Alto homes?', a: 'Yes — heavy mirrors, oversized art and gallery walls are a specialty, on plaster or drywall. We match hardware to the wall, confirm exact placement with you, and hang level the first time. Art installation starts at $100/hr.' },
      { q: 'Do you charge travel fees to Palo Alto?', a: 'No travel surcharge. Starting prices are the same as in Burlingame and San Mateo; the final price depends on the job, not the zip code. Text photos to (650) 740-9472 for a firm quote.' },
    ],
    combos: [],
    nearby: ['redwood-city', 'sunnyvale', 'san-jose'],
  },
];

export const cityBySlug = Object.fromEntries(cities.map((c) => [c.slug, c]));
