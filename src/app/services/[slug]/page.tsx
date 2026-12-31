import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Button } from '@/components/Button/Button';
import { RecommendedProducts, RecommendedData } from '@/components/RecommendedProducts/RecommendedProducts';
import styles from './page.module.css';

// Starting-price line shown under the H1 (services without a fixed
// starting price are omitted rather than given an invented number)
const startingPrices: Record<string, string> = {
  'tv-mounting-san-mateo': 'TV mounting starts at $190',
  'ceiling-fan-installation-san-mateo': 'Ceiling fan installation starts at $190',
  'ceiling-fan-installation-burlingame': 'Ceiling fan installation starts at $190',
  'faucet-replacement-san-mateo': 'Faucet replacement starts at $190',
  'garbage-disposal-installation-san-mateo': 'Garbage disposal installation starts at $150',
  'garbage-disposal-installation-burlingame': 'Garbage disposal installation starts at $150',
  'light-fixture-installation-san-mateo': 'Light fixture installation starts at $190',
  'toilet-installation-san-mateo': 'Toilet installation starts at $230',
  'appliance-installation-san-mateo': 'Appliance installation starts at $190',
  'appliance-installation-burlingame': 'Appliance installation starts at $190',
  'furniture-assembly-san-mateo': 'Furniture assembly from $100/hr',
  'art-installation-san-mateo': 'Art & mirror installation from $100/hr',
  'water-treatment-installation-san-mateo': 'Water filter installation starts at $190',
  'window-ac-installation-san-mateo': 'Window AC installation starts at $230',
};

// SEO Pages Configuration
const servicePages: Record<string, { title: string, description: string, content: string, servicesList?: string[], areasServed?: string[], recommended?: RecommendedData, faqs: { q: string, a: string }[] }> = {
  'tv-mounting-san-mateo': {
    title: 'Professional TV Mounting in San Mateo',
    description: 'Expert TV wall mounting services in San Mateo and the Bay Area. Wire concealment, perfectly level, and safe installation. Call for a free quote.',
    content: 'Are you looking for reliable TV mounting services in San Mateo? Nar Technique specializes in professional, clean, and perfectly level TV installations. Whether you need a standard drywall mount, fireplace mounting, or complex wire concealment, we have the technical expertise to get the job done right the first time.',
    faqs: [
      { q: 'Do you provide the TV mount?', a: 'We can provide high-quality tilting or full-motion mounts for an additional fee, or we can use a mount you have already purchased.' },
      { q: 'Can you hide the wires inside the wall?', a: 'Yes, we offer professional wire concealment services to give your setup a clean, floating appearance.' },
      { q: 'How much does TV mounting cost?', a: 'TV mounting starts at $190. TV mounting with in-wall cable concealment starts at $250.' }

    ],
    recommended: {
      tiers: [
        { label: 'Budget', name: 'Mounting Dream Tilting TV Mount (42–70")', note: 'A sturdy, affordable tilt mount that covers most TVs and keeps the profile slim.', url: 'https://www.amazon.com/dp/B00NHS96PW?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/61rojBqMnUL._AC_SY355_.jpg' },
        { label: 'Mid-Range', name: 'Mounting Dream Full-Motion TV Mount (32–65")', note: 'Swivels and tilts for corner setups and glare control — the mount we install most.', url: 'https://www.amazon.com/dp/B00SFSU53G?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/61Pd7zj64aL._AC_SX569_.jpg' },
        { label: 'Premium', name: 'Sanus Full-Motion TV Mount (42–90")', note: 'Premium build with smooth motion and a 28-inch extension from the wall.', url: 'https://www.amazon.com/dp/B07T9839ZL?tag=nartechniqu0f-20' },
      ],
      extrasTitle: 'Worth Adding',
      extras: [
        { name: 'ECHOGEAR In-Wall Cable Management Kit', note: 'Hides power and HDMI cables inside the wall for a clean, floating look — pairs with our in-wall concealment service.', url: 'https://www.amazon.com/dp/B07H9C1176?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/71PBb5DJIGL._AC_UY218_.jpg' },
      ],
    }
  },
  'ceiling-fan-installation-san-mateo': {
    title: 'Ceiling Fan Installation in San Mateo',
    description: 'Safe and professional ceiling fan installation in San Mateo. Replace old fans or install new ones with expert care.',
    content: 'Upgrade your home\'s comfort and energy efficiency with a new ceiling fan. Nar Technique offers professional ceiling fan installation in San Mateo. We ensure safe wiring, secure mounting to prevent wobbling, and clean installation.',
    faqs: [
      { q: 'Can you install a fan where there is no existing light?', a: 'Yes, but it requires running new wiring and installing a fan-rated junction box, which takes more time than a simple replacement.' },
      { q: 'Do you assemble the fan?', a: 'Yes, full assembly of the new fan is included in our installation service.' },
      { q: 'How much does ceiling fan installation cost?', a: 'Ceiling fan installation starts at $190, final price depends on ceiling height, wiring condition, and fan weight.'}
    ]
  },
  'faucet-replacement-san-mateo': {
    title: 'Faucet/Sink  Replacement in San Mateo',
    description: 'Quick and clean faucet/Sink replacement services in San Mateo for kitchens and bathrooms. Professional handyman plumbing services.',
    content: 'A leaky or outdated faucet can ruin the look of your kitchen or bathroom. We provide fast, reliable, and clean faucet/Sink replacement services in San Mateo. We handle the removal of the old fixture, clean the area, and perfectly install the new one without the premium plumbing costs.',
    faqs: [
      { q: 'Do I need to buy the faucet first?', a: 'Yes, we ask that you purchase the faucet you want, and we will handle the professional installation.' },
      { q: 'What if my shut-off valves are stuck?', a: 'We have the tools and experience to safely handle tricky plumbing situations under the sink.' },
      { q: 'How much does faucet replacement cost in San Mateo?', a: 'Faucet replacement in San Mateo starts at $190, final price depends on faucet type and plumbing condition.'}
    ]
  },
  'garbage-disposal-installation-san-mateo': {
    title: 'Garbage Disposal Installation in San Mateo',
    description: 'Fast garbage disposal replacement and installation in San Mateo. Get your kitchen sink working perfectly again.',
    content: 'Is your garbage disposal jammed, leaking, or making a terrible noise? Nar Technique provides professional garbage disposal replacement in San Mateo. We\'ll swap out your old unit with a new one, ensuring all connections are watertight and secure.',
    faqs: [
      { q: 'Do you haul away the old disposal?', a: 'Yes, we can haul away and dispose of the old unit for your convenience.' },
      { q: 'How long does installation take?', a: 'A standard garbage disposal replacement typically takes about 1-2 hours.' },
      { q: 'How much does garbage disposal installation cost?', a: 'Garbage disposal replacement starts at $150. The final price depends on the disposal model and the condition of the existing plumbing and mounting assembly.' }
    ],
    recommended: {
      tiers: [
        { label: 'Budget', name: 'InSinkErator Badger 5 (1/2 HP)', note: 'A reliable, affordable workhorse for everyday kitchen use.', url: 'https://www.amazon.com/dp/B00004U9JO?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/31O8qA9S62L._SL160_.jpg' },
        { label: 'Mid-Range', name: 'InSinkErator Evolution .75HP (3/4 HP)', note: 'Much quieter than standard models and grinds faster — the sweet spot for most kitchens.', url: 'https://www.amazon.com/dp/B0HK8NWR25?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/31LFQmfgZHL._SL500_.jpg' },
        { label: 'Premium', name: 'InSinkErator Evolution 1HP (1 HP)', note: 'The quietest, most powerful option — built for heavy family use.', url: 'https://www.amazon.com/dp/B0CDMGLWY1?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/31ONGFqbbQL._SL500_.jpg' },
      ],
      note: 'For most kitchens, the mid-range option is the sweet spot — quieter than budget models and strong enough for daily use.',
      extrasTitle: 'Worth Adding While We\'re There',
      extras: [
        { name: 'InSinkErator SinkTop Switch Air Switch Kit', note: 'A countertop push-button switch — run your disposal safely with wet hands, no wall switch needed.', url: 'https://www.amazon.com/dp/B000BQO9XM?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/41gQSIj6YiL.jpg' },
        { name: 'KRAUS Dishwasher Air Gap Kit', note: 'Required by California plumbing code when a dishwasher drains through the disposal — it keeps dirty drain water from flowing back into your dishwasher.', url: 'https://www.amazon.com/dp/B08DG6YS42?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/41EEAF08TsL._SL640_.jpg' },
      ],
    }
  },
  'light-fixture-installation-san-mateo': {
    title: 'Light Fixture Installation in San Mateo',
    description: 'Professional lighting installation for chandeliers, pendants, and flush mounts in San Mateo.',
    content: 'Brighten up your home with our professional light fixture installation services in San Mateo. From elegant dining room chandeliers to modern kitchen pendants, we ensure safe and secure installation of all your lighting fixtures.',
    faqs: [
      { q: 'Can you install heavy chandeliers?', a: 'Yes, but very heavy fixtures may require us to install additional support in the ceiling.' },
      { q: 'Do you change light switches too?', a: 'Yes, we can upgrade your switches to dimmers or smart switches as part of the service.' },
      { q: 'How much does light fixture installation cost?', a: 'Light fixture installation in San Mateo starts at $190, final price depends on fixture type, ceiling height, and existing wiring.' }
    ],
    recommended: {
      heading: 'Worth Adding: A Better Switch',
      intro: 'While your new fixture is going in, upgrading the switch is quick and inexpensive — these are the two upgrades customers ask for most.',
      extrasGroups: [
        {
          items: [
            { name: 'Lutron Maestro LED+ Dimmer Switch', note: 'Smooth, flicker-free dimming for LED bulbs — no neutral wire required.', url: 'https://www.amazon.com/dp/B008X3CHM0?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/41hY5EjU25L._SL500_.jpg' },
            { name: 'Kasa Smart Wi-Fi Light Switch (HS200)', note: 'Control your lights from your phone or with Alexa and Google Home — needs a neutral wire in the switch box.', url: 'https://www.amazon.com/dp/B01EZV35QU?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/611JGGx4DPL._SL1500_.jpg' },
          ],
        },
      ],
    }
  },
  'toilet-installation-san-mateo': {
    title: 'Toilet Installation & Replacement in San Mateo',
    description: 'Professional toilet replacement services in San Mateo. Clean, reliable, and perfectly sealed.',
    content: 'Upgrade your bathroom with a new toilet. We provide professional toilet installation and replacement in San Mateo. We carefully remove the old unit, ensure the flange is in good condition, and install the new toilet with a perfect wax ring seal to prevent any future leaks.',
    faqs: [
      { q: 'Do you dispose of the old toilet?', a: 'Yes, we offer haul-away services for your old toilet.' },
      { q: 'What if the floor underneath is damaged?', a: 'If we discover water damage to the subfloor, we will discuss the best repair options with you before proceeding.' },
       { q: 'How much does toilet replacement cost?', a: 'Toilet replacement in San Mateo starts at $230, final price depends on toilet model and plumbing condition.'}
    ],
    recommended: {
      intro: 'Replacing your toilet is also the perfect time to upgrade to a bidet. These are the options our customers choose most, by budget.',
      tiers: [
        { label: 'Budget', name: 'LUXE Bidet NEO 120 Attachment', note: 'A simple non-electric bidet attachment — no power needed, it installs under your existing toilet seat.', url: 'https://www.amazon.com/dp/B00JG2DETM?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/61efKHI7IRL._AC_SL1500_.jpg' },
        { label: 'Mid-Range', name: 'SmartBidet SB-1000 Electric Bidet Seat', note: 'Heated seat, warm water and a remote control — the most popular full-featured upgrade we see.', url: 'https://www.amazon.com/dp/B0128T2HQK?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/61XRAsit1IL._AC_SL1500_.jpg' },
        { label: 'Premium', name: 'TOTO WASHLET C2', note: 'The premium standard — self-cleaning wand and a premist rinse for a cleaner bowl.', url: 'https://www.amazon.com/dp/B08S4646QQ?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/51AGHoHGNfL.jpg' },
      ],
      note: 'Electric bidet seats need a nearby GFCI outlet. If your bathroom does not have one by the toilet, ask us about your options when booking.',
    }
  },
  'appliance-installation-san-mateo': {
    title: 'Appliance Installation in San Mateo',
    description: 'Expert installation of washers, dryers, dishwashers, and over-the-range microwaves in San Mateo.',
    content: 'Just bought new appliances? Nar Technique provides expert appliance installation in San Mateo. We install dishwashers, washers, dryers, and over-the-range microwaves, ensuring all water, drain, and electrical connections are perfectly secure.',
    faqs: [
      { q: 'Do you install built-in appliances?', a: 'Yes, we install built-in microwaves, dishwashers, and wall ovens.' },
      { q: 'Do you pick up the appliance from the store?', a: 'No, we require the appliance to be delivered to your home prior to our installation appointment.' },
      { q: 'How much does appliance installation cost?', a: 'Dishwasher installation starts at $190. Washer & dryer installation (pair) starts at $350. Over-the-range microwave installation starts at $210.' }

    ],
    recommended: {
      tiers: [
        { label: 'Budget', name: 'Samsung DW80CG4021SR Dishwasher', note: 'A dependable everyday dishwasher at an entry-level price.', url: 'https://www.amazon.com/dp/B0CGKWPSZY?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/4175Vr3qLKL._AC_SX342_.jpg' },
        { label: 'Mid-Range', name: 'Bosch 300 Series Dishwasher (SHE53B75UC)', note: 'Quiet 46 dBA operation with a third rack — the sweet spot for most kitchens.', url: 'https://www.amazon.com/dp/B0BT5SJB1F?tag=nartechniqu0f-20' },
        { label: 'Premium', name: 'Bosch 800 Series Dishwasher (SHX78CM5N)', note: 'Near-silent 42 dBA with CrystalDry — dishes come out spotless and dry.', url: 'https://www.amazon.com/dp/B0BT5MT8KV?tag=nartechniqu0f-20' },
      ],
      note: 'Measure your opening first — most dishwashers are 24 inches wide, but heights vary.',
      extrasTitle: 'Protect Your New Dishwasher — Installation Essentials',
      extrasIntro: 'Most new dishwashers don\'t include a power cord or a water supply line, and California plumbing code requires an air gap. Replacing these inexpensive parts during installation protects your machine — and your kitchen — from leaks and backflow.',
      extras: [
        { name: 'Appliance Pros Universal Dishwasher Power Cord Kit', note: 'Most dishwashers ship without a power cord — this kit includes the cord plus a 6 ft stainless supply hose.', url: 'https://www.amazon.com/dp/B07PX3ZLTQ?tag=nartechniqu0f-20' },
        { name: 'Eastman Braided Stainless Dishwasher Supply Line Kit (6 ft)', note: 'Old supply lines are a common source of leaks. A new braided stainless line is cheap insurance.', url: 'https://www.amazon.com/dp/B00153CN8I?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/51wXfV63EtL.jpg' },
        { name: 'KRAUS Dishwasher Air Gap Kit', note: 'Required by California plumbing code — it prevents dirty drain water from flowing back into your dishwasher.', url: 'https://www.amazon.com/dp/B08DG6YS42?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/41EEAF08TsL._SL640_.jpg' },
      ],
      extrasGroups: [
        {
          title: 'Washer & Dryer Installation Essentials',
          intro: 'Washers and dryers don\'t include cords, hoses or connectors either. Replacing these inexpensive parts at installation time prevents the most common laundry-room leaks.',
          items: [
            { name: 'Whirlpool PT600L Dryer Power Cord (4-Prong, 6 ft)', note: 'Most dryers ship without a power cord. This is the genuine Whirlpool 4-prong cord for modern 14-30 outlets — older homes with 3-slot outlets need the 3-prong version instead.', url: 'https://www.amazon.com/dp/B001AAEGCC?tag=nartechniqu0f-20', image: 'https://images-na.ssl-images-amazon.com/images/I/51WtXKOxW0L.jpg' },
            { name: 'BrassCraft Gas Dryer Connector (5/8 in x 48 in)', note: 'For gas dryers: a new flexible gas connector with an excess-flow safety valve. Old gas connectors should never be reused.', url: 'https://www.amazon.com/dp/B000EYHG6S?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/61qvGBJvRxL._AC_SL128_.jpg' },
            { name: 'Eastman Braided Stainless Washer Hoses (5 ft, Pair)', note: 'Rubber hoses age, bulge and burst. Braided stainless hoses with 90-degree elbows are cheap insurance against a flooded laundry room.', url: 'https://www.amazon.com/dp/B00838JBWO?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/51Vy1wAfXZL._SL500_.jpg' },
            { name: 'Kelaro Steam Dryer Installation Kit', note: 'For steam dryers: the brass Y-connector and hoses that feed water to the dryer, all in one kit.', url: 'https://www.amazon.com/dp/B0749PS9ZH?tag=nartechniqu0f-20' },
          ],
        },
      ],
    }
  },
  'furniture-assembly-san-mateo': {
    title: 'Furniture Assembly in San Mateo',
    description: 'Fast and correct furniture assembly in San Mateo for IKEA, Wayfair, and custom pieces.',
    content: 'Save yourself the weekend headache. We offer professional furniture assembly in San Mateo. Whether it\'s a complex IKEA wardrobe, a Wayfair bed frame, or a heavy desk, we assemble it quickly, correctly, and sturdily.',
    faqs: [
      { q: 'Do you anchor furniture to the wall?', a: 'Yes, for safety, especially with children in the home, we highly recommend and provide wall anchoring for dressers and bookshelves.' },
      { q: 'Do you clean up the packaging?', a: 'We break down all cardboard boxes and organize the trash, leaving your space clean.' },
      { q: 'How much does furniture assembly cost?', a: 'Furniture assembly starts at $100/hour. Contact us for an estimate based on the pieces you need assembled.' }

    ]
  },
  'art-installation-san-mateo': {
    title: 'Art & Mirror Installation in San Mateo',
    description: 'Professional picture hanging, heavy mirror mounting, and gallery wall installation in San Mateo. Level, secure, and clean.',
    content: 'Hanging heavy mirrors or creating the perfect gallery wall requires precision and the right hardware. We offer professional art and mirror installation services in San Mateo. Whether you need to securely anchor a massive mirror or perfectly align a series of frames, we have the tools and expertise to ensure your pieces are safe, level, and beautifully displayed.',
    faqs: [
      { q: 'Can you hang heavy mirrors on drywall?', a: 'Yes, we use specialized heavy-duty anchors designed specifically to hold substantial weight safely in drywall, even without a stud.' },
      { q: 'Do you design gallery walls?', a: 'While we don\'t provide interior design services, if you lay out the arrangement you want, we will measure, level, and hang them perfectly to your specifications.' },
      { q: 'How much does art installation cost?', a: 'Art installation starts at $100 per hour, final price depends on size, weight, and wall type.'}
    ],
    recommended: {
      tiers: [
        { label: 'Budget', name: 'Stepcool 225-Piece Picture Hanging Kit', note: 'Everything for everyday frames in one box — hooks, nails, hanging wire and D-rings.', url: 'https://www.amazon.com/dp/B07MSKMDN2?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/51HYs3pKfaL.jpg' },
        { label: 'Mid-Range', name: 'Hangman French Cleat 18 in', note: 'The professional way to hang heavy mirrors and large art — perfectly level, secure, and still removable.', url: 'https://www.amazon.com/dp/B000VWCY6A?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/31o420SzQhL.jpg' },
        { label: 'Premium', name: 'STAS Cliprail Pro Gallery Hanging System', note: 'A discreet rail system for gallery walls — move and re-level pieces anytime without drilling new holes.', url: 'https://www.amazon.com/dp/B00YQDMOUQ?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/51Ogm24bcNL._AC_SX569_.jpg' },
      ],
      note: 'Heavy mirrors and oversized pieces need hardware matched to your wall type — when in doubt, ask us before ordering.',
    }
  },
  'water-treatment-installation-san-mateo': {
    title: 'Water Treatment System Installation in San Mateo',
    description: 'Expert under-sink water filter and RO system installation and replacement services in San Mateo and the Bay Area.',
    content: 'Ensure your home has access to pure, clean drinking water with professional water treatment system installation in San Mateo. We specialize in cleanly installing under-sink Reverse Osmosis (RO) units, simple inline water filters, and replacing old filtration systems with zero leaks.',
    faqs: [
      { q: 'Do you install Reverse Osmosis (RO) systems?', a: 'Yes, we professionally install under-sink RO systems, including safely drilling holes in countertops for the dedicated drinking water faucet if necessary.' },
      { q: 'Can you replace my old water filter system?', a: 'Absolutely. We can cleanly remove your old system, dispose of it, and install a brand new modern water treatment system.' },
      { q: 'How much does water filter installation cost?', a: 'Water filter installation starts at $190. If the countertop needs to be drilled for the faucet, installation starts at $220.' }

    ],
    recommended: {
      tiers: [
        { label: 'Budget', name: 'Waterdrop G3P600 Reverse Osmosis System', note: 'Tankless 600 GPD RO — the model we install most often.', url: 'https://www.amazon.com/dp/B07P1XFYJP?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/414uNf9apWL.jpg' },
        { label: 'Mid-Range', name: 'Waterdrop G3P800 Reverse Osmosis System', note: 'Faster 800 GPD flow with a better pure-to-drain ratio.', url: 'https://www.amazon.com/dp/B0987FCQQW?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/41km7XborTL.jpg' },
        { label: 'Premium', name: 'Waterdrop X12 Reverse Osmosis System', note: '1200 GPD with alkaline remineralization and a stainless steel smart faucet.', url: 'https://www.amazon.com/dp/B0C7GFMP8Z?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/313i5RxCVhL.jpg' },
      ],
      note: 'If your countertop needs a new faucet hole drilled, mention it when booking — drilling is priced separately.',
    }
  },
  'window-ac-installation-san-mateo': {
    title: 'Window / Portable AC Installation in San Mateo',
    description: 'Professional window and portable air conditioning installation services in San Mateo and the Bay Area. Secure, properly sealed, and efficient cooling setup.',
    content: 'Stay cool during the summer heat with our professional window and portable air conditioning installation services. Installing an AC unit correctly is crucial for both efficiency and safety. We ensure your window unit is securely mounted, perfectly leveled for proper drainage, and tightly sealed to prevent drafts and bugs. For portable units, we correctly vent the exhaust securely through your window.',
    faqs: [
      { q: 'Do you provide the AC unit?', a: 'No, you provide the unit, and we handle the professional installation and sealing.' },
      { q: 'Can you install an AC in a sliding window?', a: 'Yes, we can install AC units in both traditional double-hung windows and horizontal sliding windows, though they require different installation techniques and sealing materials.' },
      { q: 'How much does window AC installation cost?', a: 'Window AC installation starts at $230, final price depends on unit size, window type, and installation complexity.' }
    ]
  },
  'ceiling-fan-installation-burlingame': {
    title: 'Professional Ceiling Fan Installation in Burlingame & San Mateo',
    description: 'Need a ceiling fan installed? Nar Technique provides professional ceiling fan installation in Burlingame, San Mateo and nearby Bay Area communities. Contact us for a quote.',
    content: 'Looking for reliable ceiling fan installation? Nar Technique provides ceiling fan installation and replacement services in Burlingame, San Mateo and surrounding Bay Area communities. Whether you are replacing an existing ceiling fan or installing a new fan in a room, we can help make the installation process simple and convenient. Every installation is different — we assess the existing mounting location and installation requirements before starting the job.',
    servicesList: [
      'Installation of new ceiling fans',
      'Replacement of existing ceiling fans',
      'Removal of old ceiling fans',
      'Installation of ceiling fans with light kits',
      'Assembly and mounting of ceiling fan units',
      'Installation using existing, properly rated electrical connections and fan-support boxes'
    ],
    areasServed: [
      'Burlingame',
      'San Mateo',
      'San Bruno',
      'Millbrae',
      'Foster City',
      'Redwood City',
      'South San Francisco',
      'Nearby Peninsula communities'
    ],
    faqs: [
      { q: 'How much does ceiling fan installation cost?', a: 'Ceiling fan installation starts at $190, final price depends on ceiling height, wiring condition, and fan weight.'},
      { q: 'Can you replace my existing ceiling fan?', a: 'Yes. We can remove an existing ceiling fan and install a replacement when the existing electrical connections and mounting support are suitable.' },
      { q: 'Can you install a ceiling fan where there is currently only a light fixture?', a: 'It depends on the existing electrical box and ceiling support. A standard light fixture box may not be rated to support a ceiling fan. The mounting support and wiring must be evaluated before installation.' },
      { q: 'Do you install ceiling fans with lights?', a: 'Yes. We can assemble and install compatible ceiling fan and light-kit combinations.' },
      { q: 'Do you provide ceiling fan installation in Burlingame and San Mateo?', a: 'Yes. We serve Burlingame, San Mateo and nearby Bay Area communities.' }
    ]
  },
  'smart-home-installation-san-mateo': {
    title: 'Smart Home Device Installation in San Mateo',
    description: 'Professional smart home installation in San Mateo. We set up smart thermostats, video doorbells, smart locks, cameras, and more. Contact Nar Technique for a quote.',
    content: 'Looking for reliable smart home installation in San Mateo? Nar Technique helps homeowners set up and configure a wide range of smart home devices — from smart thermostats and video doorbells to smart locks and security cameras. We handle the physical installation, app setup, and basic network configuration so your devices work from day one.',
    servicesList: [
      'Smart thermostat installation (Nest, Ecobee, Honeywell, and others)',
      'Video doorbell installation (Ring, Nest Hello, Arlo, and others)',
      'Smart lock installation and configuration',
      'Indoor and outdoor security camera installation',
      'Smart light switch and dimmer installation',
      'Smart plug and outlet installation',
      'Basic Wi-Fi and network troubleshooting for smart devices',
      'App setup and device pairing'
    ],
    areasServed: [
      'San Mateo',
      'Burlingame',
      'San Bruno',
      'Millbrae',
      'Foster City',
      'Redwood City',
      'South San Francisco',
      'Nearby Peninsula communities'
    ],
    faqs: [
      { q: 'What smart home devices do you install?', a: 'We install smart thermostats, video doorbells, smart locks, indoor and outdoor security cameras, smart light switches, and smart plugs from most major brands.' },
      { q: 'Do I need to buy the device first?', a: 'Yes. We ask that you purchase the device you want, and we handle the professional installation and configuration.' },
      { q: 'Can you help set up the app and connect the device to Wi-Fi?', a: 'Yes. Basic app setup, device pairing, and Wi-Fi connection are included as part of the installation.' },
      { q: 'Do you install smart thermostats if my current wiring does not have a C-wire?', a: 'Many modern smart thermostats can operate without a C-wire or include an adapter. We will assess your existing wiring before installation.' },
      { q: 'How much does smart home installation cost?', a: 'The cost depends on the type and number of devices and installation requirements. Contact us for a quote.' }
    ]
  },
  'garbage-disposal-installation-burlingame': {
    title: 'Garbage Disposal Installation & Replacement in Burlingame and San Mateo',
    description: 'Need a garbage disposal installed or replaced? Nar Technique offers garbage disposal installation services in Burlingame, San Mateo and nearby Bay Area communities.',
    content: 'Need a new garbage disposal for your kitchen sink? Nar Technique provides garbage disposal installation and replacement services in Burlingame, San Mateo and surrounding Bay Area communities. Whether your existing disposal has stopped working or you are upgrading your kitchen with a new unit, we can help with the installation. We work with common residential garbage disposal units and help ensure that the installation is properly fitted to your existing sink and plumbing connections. You may need a replacement if your disposal is leaking, the motor hums but the unit does not operate properly, the unit frequently jams, you notice persistent unpleasant odors, or you are remodeling your kitchen. Some problems can be resolved without replacing the unit — we can assess the installation and discuss the appropriate solution.',
    servicesList: [
      'New garbage disposal installation',
      'Replacement of existing garbage disposals',
      'Removal of old disposal units',
      'Reconnection of compatible drain connections',
      'Inspection of existing mounting assemblies',
      'Checking for leaks after installation'
    ],
    areasServed: [
      'Burlingame',
      'San Mateo',
      'Millbrae',
      'San Bruno',
      'Foster City',
      'Redwood City',
      'South San Francisco',
      'Nearby Bay Area communities'
    ],
    faqs: [
      { q: 'How much does garbage disposal installation cost?', a: 'Garbage disposal replacement starts at $150. The final price depends on the disposal model and the condition of the existing plumbing and mounting assembly.' },
      { q: 'Can you replace my old garbage disposal?', a: 'Yes. We can remove an existing unit and install a compatible replacement.' },
      { q: 'Do I need to purchase the garbage disposal myself?', a: 'You can provide the unit you want installed. Please share its make and model when requesting a quote.' },
      { q: 'How long does installation take?', a: 'Many straightforward replacement jobs can be completed in one visit. Additional plumbing or electrical work may require more time.' },
      { q: 'Can you install a garbage disposal in a new kitchen sink?', a: 'Yes, provided the sink, mounting assembly, drain configuration and electrical supply are compatible.' }
    ],
    recommended: {
      tiers: [
        { label: 'Budget', name: 'InSinkErator Badger 5 (1/2 HP)', note: 'A reliable, affordable workhorse for everyday kitchen use.', url: 'https://www.amazon.com/dp/B00004U9JO?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/31O8qA9S62L._SL160_.jpg' },
        { label: 'Mid-Range', name: 'InSinkErator Evolution .75HP (3/4 HP)', note: 'Much quieter than standard models and grinds faster — the sweet spot for most kitchens.', url: 'https://www.amazon.com/dp/B0HK8NWR25?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/31LFQmfgZHL._SL500_.jpg' },
        { label: 'Premium', name: 'InSinkErator Evolution 1HP (1 HP)', note: 'The quietest, most powerful option — built for heavy family use.', url: 'https://www.amazon.com/dp/B0CDMGLWY1?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/31ONGFqbbQL._SL500_.jpg' },
      ],
      note: 'For most kitchens, the mid-range option is the sweet spot — quieter than budget models and strong enough for daily use.',
      extrasTitle: 'Worth Adding While We\'re There',
      extras: [
        { name: 'InSinkErator SinkTop Switch Air Switch Kit', note: 'A countertop push-button switch — run your disposal safely with wet hands, no wall switch needed.', url: 'https://www.amazon.com/dp/B000BQO9XM?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/41gQSIj6YiL.jpg' },
        { name: 'KRAUS Dishwasher Air Gap Kit', note: 'Required by California plumbing code when a dishwasher drains through the disposal — it keeps dirty drain water from flowing back into your dishwasher.', url: 'https://www.amazon.com/dp/B08DG6YS42?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/41EEAF08TsL._SL640_.jpg' },
      ],
    }
  },
  'appliance-installation-burlingame': {
    title: 'Professional Appliance Installation in Burlingame & San Mateo',
    description: 'Looking for appliance installation in Burlingame or San Mateo? Nar Technique provides washer, dryer, dishwasher, microwave and other residential appliance installation services.',
    content: 'Need help installing a new home appliance? Nar Technique provides residential appliance installation services in Burlingame, San Mateo and surrounding Bay Area communities. From kitchen appliances to laundry equipment, we help homeowners install and replace appliances with care and attention to detail. We assess the installation area, appliance dimensions and existing connections to help ensure a proper fit. Depending on the appliance and installation conditions, the job may involve removing the existing appliance, positioning and leveling the new unit, connecting compatible water supply and drain lines, connecting approved electrical connections, checking accessible connections for leaks, and testing basic appliance operation. Gas connections, new electrical circuits, permit-required work and other specialized installations must be handled by appropriately licensed professionals where required.',
    servicesList: [
      'Dishwasher installation and replacement',
      'Washing machine installation',
      'Dryer installation',
      'Over-the-range microwave installation',
      'Range hood installation',
      'Refrigerator installation and positioning',
      'Other compatible residential appliance installations'
    ],
    areasServed: [
      'Burlingame',
      'San Mateo',
      'San Bruno',
      'Millbrae',
      'Foster City',
      'Redwood City',
      'South San Francisco',
      'Nearby Peninsula communities'
    ],
    faqs: [
      { q: 'Do you install dishwashers?', a: 'Yes. We provide residential dishwasher installation and replacement when the existing connections and installation conditions are suitable.' },
      { q: 'Can you install an over-the-range microwave?', a: 'Yes. We install compatible over-the-range microwaves. Cabinet dimensions, mounting requirements and required clearances must be checked before installation.' },
      { q: 'Do you install washers and dryers?', a: 'Yes. We provide installation of compatible residential laundry appliances. Electrical, plumbing and venting requirements are assessed before installation.' },
      { q: 'Do you remove old appliances?', a: 'Removal can be included depending on the appliance, access and project requirements. Please mention this when requesting a quote.' },
      { q: 'How much does appliance installation cost?', a: 'Dishwasher installation starts at $190. Washer & dryer installation (pair) starts at $350. Over-the-range microwave installation starts at $210. Final pricing depends on installation complexity and existing connections.' }

    ],
    recommended: {
      tiers: [
        { label: 'Budget', name: 'Samsung DW80CG4021SR Dishwasher', note: 'A dependable everyday dishwasher at an entry-level price.', url: 'https://www.amazon.com/dp/B0CGKWPSZY?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/4175Vr3qLKL._AC_SX342_.jpg' },
        { label: 'Mid-Range', name: 'Bosch 300 Series Dishwasher (SHE53B75UC)', note: 'Quiet 46 dBA operation with a third rack — the sweet spot for most kitchens.', url: 'https://www.amazon.com/dp/B0BT5SJB1F?tag=nartechniqu0f-20' },
        { label: 'Premium', name: 'Bosch 800 Series Dishwasher (SHX78CM5N)', note: 'Near-silent 42 dBA with CrystalDry — dishes come out spotless and dry.', url: 'https://www.amazon.com/dp/B0BT5MT8KV?tag=nartechniqu0f-20' },
      ],
      note: 'Measure your opening first — most dishwashers are 24 inches wide, but heights vary.',
      extrasTitle: 'Protect Your New Dishwasher — Installation Essentials',
      extrasIntro: 'Most new dishwashers don\'t include a power cord or a water supply line, and California plumbing code requires an air gap. Replacing these inexpensive parts during installation protects your machine — and your kitchen — from leaks and backflow.',
      extras: [
        { name: 'Appliance Pros Universal Dishwasher Power Cord Kit', note: 'Most dishwashers ship without a power cord — this kit includes the cord plus a 6 ft stainless supply hose.', url: 'https://www.amazon.com/dp/B07PX3ZLTQ?tag=nartechniqu0f-20' },
        { name: 'Eastman Braided Stainless Dishwasher Supply Line Kit (6 ft)', note: 'Old supply lines are a common source of leaks. A new braided stainless line is cheap insurance.', url: 'https://www.amazon.com/dp/B00153CN8I?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/51wXfV63EtL.jpg' },
        { name: 'KRAUS Dishwasher Air Gap Kit', note: 'Required by California plumbing code — it prevents dirty drain water from flowing back into your dishwasher.', url: 'https://www.amazon.com/dp/B08DG6YS42?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/41EEAF08TsL._SL640_.jpg' },
      ],
      extrasGroups: [
        {
          title: 'Washer & Dryer Installation Essentials',
          intro: 'Washers and dryers don\'t include cords, hoses or connectors either. Replacing these inexpensive parts at installation time prevents the most common laundry-room leaks.',
          items: [
            { name: 'Whirlpool PT600L Dryer Power Cord (4-Prong, 6 ft)', note: 'Most dryers ship without a power cord. This is the genuine Whirlpool 4-prong cord for modern 14-30 outlets — older homes with 3-slot outlets need the 3-prong version instead.', url: 'https://www.amazon.com/dp/B001AAEGCC?tag=nartechniqu0f-20', image: 'https://images-na.ssl-images-amazon.com/images/I/51WtXKOxW0L.jpg' },
            { name: 'BrassCraft Gas Dryer Connector (5/8 in x 48 in)', note: 'For gas dryers: a new flexible gas connector with an excess-flow safety valve. Old gas connectors should never be reused.', url: 'https://www.amazon.com/dp/B000EYHG6S?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/61qvGBJvRxL._AC_SL128_.jpg' },
            { name: 'Eastman Braided Stainless Washer Hoses (5 ft, Pair)', note: 'Rubber hoses age, bulge and burst. Braided stainless hoses with 90-degree elbows are cheap insurance against a flooded laundry room.', url: 'https://www.amazon.com/dp/B00838JBWO?tag=nartechniqu0f-20', image: 'https://m.media-amazon.com/images/I/51Vy1wAfXZL._SL500_.jpg' },
            { name: 'Kelaro Steam Dryer Installation Kit', note: 'For steam dryers: the brass Y-connector and hoses that feed water to the dryer, all in one kit.', url: 'https://www.amazon.com/dp/B0749PS9ZH?tag=nartechniqu0f-20' },
          ],
        },
      ],
    }
  }
};

export function generateStaticParams() {
  return Object.keys(servicePages).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const page = servicePages[resolvedParams.slug];
  if (!page) return { title: 'Not Found' };

  return {
    title: `${page.title} | Nar Technique`,
    description: page.description,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const page = servicePages[resolvedParams.slug];

  if (!page) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{page.title}</h1>
        <p className={styles.subtitle}>{page.description}</p>
        {startingPrices[resolvedParams.slug] && (
          <p className={styles.priceLine}>{startingPrices[resolvedParams.slug]}</p>
        )}
        <div className={styles.trustStrip}>
          <span className={styles.trustPart}>
            <span className={styles.trustStars} aria-hidden="true">★★★★★</span>
            <span>5.0 on Thumbtack · 500+ reviews ·</span>
          </span>
          <span className={styles.trustPart}>
            <span>700+ completed jobs</span>
          </span>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.mainContent}>
          <h2>Expert Service You Can Trust</h2>
          <p>{page.content}</p>

          {page.servicesList && (
            <div className={styles.servicesList}>
              <h2>Our Services</h2>
              <ul>
                {page.servicesList.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {page.areasServed && (
            <div className={styles.areasSection}>
              <h2>Areas We Serve</h2>
              <ul>
                {page.areasServed.map((area, index) => (
                  <li key={index}>{area}</li>
                ))}
              </ul>
            </div>
          )}

          {!page.servicesList && (
            <p>At Nar Technique, we understand that inviting someone into your home requires trust. That&apos;s why we prioritize cleanliness, clear communication, and impeccable attention to detail on every single job. We serve San Mateo and the broader Bay Area with premium handyman services designed to make your life easier.</p>
          )}

          {page.recommended && <RecommendedProducts data={page.recommended} />}

          <div className={styles.faqSection}>
            <h2>Frequently Asked Questions</h2>
            {page.faqs.map((faq, index) => (
              <div key={index} className={styles.faqItem}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sidebar}>
          <h3>Ready to book your {page.title.split(' in ')[0].toLowerCase()}?</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
            Contact us today for a free, no-obligation quote. We often have same-day or next-day availability!
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Button href="tel:6507409472" fullWidth>Call: (650) 740-9472</Button>
            <Button href="sms:6507409472" variant="outline" fullWidth>Text Us Photos</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
