import { destinationsList } from './destinations.js';
import { experiencesData } from './experiences.js';
import { travelStylesData } from './travelStyles.js';

export const BRAND_FACTS = {
  name: 'Dune Explorer',
  url: 'https://duneexplorer.com',
  email: 'info@duneexplorer.com',
  phone: '+91 99506 20566',
  whatsapp: '+91 99506 20566',
  city: 'Jaipur',
  region: 'Rajasthan',
  country: 'India',
  yearsOperating: '20+',
  responseWindow: '24 hours',
  destinationsCount: destinationsList.length,
  experiencesCount: experiencesData.length,
  stylesCount: Object.keys(travelStylesData).length,
};

export const ROUTE_SEO_SNAPSHOTS = {
  '': {
    h1: 'Luxury Rajasthan Tours and Custom Rajasthan Tour Packages',
    lead: `Dune Explorer is a family-run luxury tour operator in Jaipur with ${BRAND_FACTS.yearsOperating} years on the ground across Rajasthan. We craft private Rajasthan tour packages with Taj and Oberoi palace stays, secluded luxury desert camps in Jaisalmer, tiger and leopard safaris, and Toyota Innova Crysta chauffeurs across ${BRAND_FACTS.destinationsCount} destinations, with custom quotes delivered in ${BRAND_FACTS.responseWindow}.`,
    links: [
      { label: 'Explore 6 luxury Rajasthan destinations & packages', to: '/destinations' },
      { label: 'Compare 7-day, 10-day & 14-day Rajasthan tour packages', to: '/7-day-rajasthan-luxury-tour' },
      { label: 'Book a luxury desert camp in Jaisalmer', to: '/luxury-jaisalmer-desert-camps' },
      { label: 'Golden Triangle with Rajasthan luxury tour', to: '/golden-triangle-with-rajasthan-luxury-tour' },
      { label: 'Compare Rajasthan luxury tour costs ($360 to $1,400+/day)', to: '/luxury-rajasthan-tour-cost' },
      { label: 'Request a custom itinerary in 24 hours', to: '/plan-journey' },
    ],
    table: {
      caption: 'Dune Explorer Rajasthan Private Tour Tiers and Daily Rates (USD)',
      headers: ['Tier', 'Daily Rate (Per Person)', 'Included Stays & Transport', 'Recommended Route'],
      rows: [
        [
          'Boutique Heritage Luxury',
          '$360 - $540 / day',
          '4-star & 5-star heritage havelis, private AC SUV, licensed city guides, Jaisalmer desert camp',
          '/destinations',
        ],
        [
          'Grand Royal Palace Tier',
          '$700 - $1,100 / day',
          'Taj Lake Palace, Rambagh Palace, Umaid Bhawan Palace, Toyota Innova Crysta/Fortuner, Lake Pichola boat',
          '/rajasthan-palace-hotel-itinerary',
        ],
        [
          'Ultra-Bespoke Signature',
          '$1,400+ / day',
          'Royal Suites, Aman-i-Khas or SUJAN Jawai tented safaris, Jaipur sunrise balloon, 24/7 concierge',
          '/luxury-rajasthan-tour-cost',
        ],
      ],
    },
    faqs: [
      {
        q: 'How much does a private luxury Rajasthan tour cost with Dune Explorer?',
        a: 'Private custom Rajasthan tours range from $360 to $540 per person per day for Boutique Heritage Luxury, $700 to $1,100 per person per day for Grand Royal Palace stays (Taj and Oberoi properties), and $1,400+ per day for Ultra-Bespoke Signature suites and safaris.',
      },
      {
        q: 'How do I book a custom Rajasthan itinerary?',
        a: 'Submit your preferred travel dates, group size, and destinations on /plan-journey or contact +91 99506 20566. Our Jaipur specialists return an itemized itinerary and quote within 24 hours with zero obligation.',
      },
      {
        q: 'Does Dune Explorer work through third-party agencies or operate directly?',
        a: 'Dune Explorer operates directly on the ground from Jaipur, Rajasthan, giving international guests direct access to palace hotel rates, vetted English-speaking chauffeurs, and licensed local historians without overseas agency markups.',
      },
    ],
  },

  destinations: {
    h1: 'Places to Visit in Rajasthan and Custom Tour Destinations',
    lead: `Looking for the best places to visit in Rajasthan on private Rajasthan tours and India tours? Dune Explorer connects ${BRAND_FACTS.destinationsCount} core royal hubs: Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore, and Pushkar with a dedicated Toyota Innova Crysta chauffeur, heritage palaces, and zero-commission city historians.`,
    links: [
      { label: 'Jaipur luxury palace stays & Amber Fort', to: '/destination/jaipur' },
      { label: 'Udaipur Lake Pichola palace hotels', to: '/destination/udaipur' },
      { label: 'Jodhpur Mehrangarh Fort & Blue City', to: '/destination/jodhpur' },
      { label: 'Jaisalmer Golden Fort & luxury desert camp stays', to: '/luxury-jaisalmer-desert-camps' },
      { label: 'Ranthambore & Jawai private wildlife safaris', to: '/jawai-leopard-safari-rajasthan' },
      { label: 'Golden Triangle + Rajasthan tour packages', to: '/golden-triangle-with-rajasthan-luxury-tour' },
      { label: 'Plan a multi-city Rajasthan route', to: '/plan-journey' },
    ],
    table: {
      caption: '6 Core Rajasthan Destinations by Stay Duration and Landmark Hotels',
      headers: ['Destination', 'Recommended Stay', 'Signature Landmarks', 'Featured Luxury Properties'],
      rows: destinationsList.map((d) => [
        `${d.name} (${d.subtitle})`,
        d.duration,
        d.highlights.join(', '),
        d.luxuryHotels.map((h) => h.name).join(', '),
      ]),
    },
    faqs: [
      {
        q: 'Which Rajasthan cities are best for a first 10-day trip?',
        a: 'First-time visitors typically combine Jaipur (3-4 days), Jodhpur (2-3 days), Jaisalmer (2-3 days), and Udaipur (3-4 days), optionally adding 2 days in Ranthambore for Bengal tiger safaris.',
      },
      {
        q: 'Are transfers between Jaipur, Jodhpur, Jaisalmer, and Udaipur included?',
        a: 'Yes. Every multi-city itinerary includes a dedicated air-conditioned SUV (Toyota Innova Crysta or Fortuner), highway tolls, state permits, fuel, and vetted driver accommodation.',
      },
    ],
  },

  experiences: {
    h1: 'Private Rajasthan Experiences, Desert Camps and Tiger Safaris',
    lead: `Dune Explorer curates ${BRAND_FACTS.experiencesCount} signature Rajasthan experiences across royal palaces, Thar Desert dunes, and Ranthambore wildlife reserves. All safaris, Lake Pichola solar-boat charters, and heritage walks are arranged privately for your party.`,
    links: [
      { label: 'Royal Jaipur heritage experience (3 Days)', to: '/experience/royal-jaipur-forts-palaces' },
      { label: 'Jaisalmer Desert Safari experience (2 Days)', to: '/experience/jaisalmer-desert-safari' },
      { label: 'Udaipur Luxury & Wellness experience (4 Days)', to: '/experience/udaipur-luxury-wellness' },
      { label: 'Ranthambore Wildlife & Safari', to: '/experience/ranthambore-wildlife-safari' },
      { label: 'Customize your private experiences', to: '/plan-journey' },
    ],
    table: {
      caption: 'Curated Private Rajasthan Experiences by Category and Duration',
      headers: ['Experience', 'Category', 'Duration', 'Highlights'],
      rows: experiencesData.map((e) => [
        e.title,
        e.type,
        e.duration,
        (e.mustExperience || []).slice(0, 4).join(', '),
      ]),
    },
    faqs: [
      {
        q: 'Are Rajasthan desert camps and tiger safaris private or shared?',
        a: 'Dune Explorer books private 4x4 Gypsy jeeps in Ranthambore (never 20-seat Canter buses) and private secluded desert camp experiences in Khuri and Bherwa away from crowded commercial Sam Sand Dunes camps.',
      },
    ],
  },

  'plan-journey': {
    h1: 'Plan Your Custom Rajasthan Itinerary in 24 Hours',
    lead: 'Request a custom private Rajasthan itinerary from our Jaipur specialists and receive an itemized day-by-day route and quote within 24 hours. Every proposal pairs handpicked heritage or palace hotels with a dedicated English-speaking chauffeur and licensed local historians.',
    links: [
      { label: 'View transparent daily tour cost tiers', to: '/luxury-rajasthan-tour-cost' },
      { label: 'Browse the 6 destinations', to: '/destinations' },
      { label: 'Check the best month to visit Rajasthan', to: '/best-time-to-visit-rajasthan' },
      { label: 'Contact our concierge directly', to: '/contact' },
    ],
    table: {
      caption: 'How Our 4-Step Bespoke Rajasthan Planning Process Works',
      headers: ['Step', 'What You Share', 'What Dune Explorer Delivers', 'Timeline'],
      rows: [
        ['1. Trip Brief', 'Travel dates, group size, pace, hotel tier', 'Assigned senior specialist in Jaipur', 'Same day'],
        ['2. Route & Quote', 'Preferred cities, wildlife or desert interests', 'Day-by-day itinerary & itemized USD quote', 'Within 24 hours'],
        ['3. Refinements', 'Hotel swaps, pacing, anniversary/honeymoon notes', 'Updated room categories & private permits', 'Flexible revisions'],
        ['4. Confirmation', 'Deposit per Payment Policy', 'Guaranteed suites, Ranthambore permits & chauffeur', 'Upon approval'],
      ],
    },
    faqs: [
      {
        q: 'Do I have to pay to receive a custom Rajasthan itinerary and quote?',
        a: 'No. Requesting a personalized itinerary on /plan-journey is complimentary, and no deposit is collected until you approve the final route and hotel selection.',
      },
    ],
  },

  guides: {
    h1: 'Luxury Rajasthan Tour Packages, Itineraries and Travel Guides',
    lead: 'Explore 18 detailed Rajasthan planning guides by our Jaipur team: 7-day, 10-day, and 14-day luxury Rajasthan tour packages, Golden Triangle extensions, luxury desert camps in Jaisalmer, Jawai vs Ranthambore safaris, safety and driver tipping rules, palace reviews, and international flight planning.',
    links: [
      { label: '7-Day Luxury Rajasthan Tour Package', to: '/7-day-rajasthan-luxury-tour' },
      { label: '10-Day Luxury Rajasthan Itinerary', to: '/10-day-luxury-rajasthan-itinerary' },
      { label: '14-Day Grand Rajasthan Tour Package', to: '/14-day-grand-rajasthan-luxury-itinerary' },
      { label: 'Golden Triangle With Rajasthan Luxury Tour', to: '/golden-triangle-with-rajasthan-luxury-tour' },
      { label: 'Luxury Desert Camp in Jaisalmer Guide', to: '/luxury-jaisalmer-desert-camps' },
      { label: 'Jawai Leopard vs Ranthambore Tiger Safari', to: '/jawai-leopard-safari-rajasthan' },
      { label: 'Safety, Tipping & Zero-Scam Driver Standards', to: '/rajasthan-private-driver-safety-tipping-guide' },
      { label: 'Plan a Custom Journey', to: '/plan-journey' },
    ],
    table: {
      caption: 'Complete Rajasthan Luxury Travel Guide Directory',
      headers: ['Guide Topic', 'Key Decisions Covered', 'Target Travelers'],
      rows: [
        ['10-Day Luxury Rajasthan Itinerary', 'Delhi/Jaipur -> Jodhpur -> Jaisalmer -> Ranakpur -> Udaipur route', 'First-time visitors'],
        ['Luxury Rajasthan Tour Cost', '3 tiers from $360/day to $1,400+/day + hotel & guide breakdown', 'Budget planners'],
        ['Best Time to Visit Rajasthan', 'Month-by-month weather, Ranthambore openings & festival dates', 'Seasonal planners'],
        ['Palace Hotels Guide', 'Taj Lake Palace, Rambagh Palace, Umaid Bhawan, Suryagarh rates', 'Heritage stay guests'],
        ['Ranthambore Tiger Safari Guide', 'Zones 1-10, Oct-Jun season, Aman-i-Khas & Oberoi Vanyavilas', 'Wildlife travelers'],
        ['Country Packages (US, UK, AU, JP)', 'Non-stop flights, Indian e-Visa, USD/local currency planning', 'International guests'],
      ],
    },
  },

  'luxury-rajasthan-tour-cost': {
    h1: 'How Much Does a Luxury Rajasthan Tour Cost Per Person?',
    lead: 'A private luxury Rajasthan tour costs $360 to $540 per person per day for restored boutique heritage havelis, $700 to $1,100 per person per day for Grand Royal Palace stays (Taj and Oberoi properties), and $1,400+ per day for ultra-bespoke signature safaris and suites.',
    offerRange: { lowPrice: '360', highPrice: '1400', priceCurrency: 'USD', name: 'Luxury Rajasthan Tour (Per Person Daily Rate)' },
    links: [
      { label: 'Design your custom quote', to: '/plan-journey' },
      { label: 'Compare Rajasthan palace hotel rates', to: '/rajasthan-palace-hotel-itinerary' },
      { label: 'Check off-peak savings by month', to: '/best-time-to-visit-rajasthan' },
      { label: 'Explore Jaipur, Udaipur, Jodhpur stays', to: '/destinations' },
    ],
    table: {
      caption: 'Luxury Rajasthan Cost Breakdown by Trip Component (USD)',
      headers: ['Component', 'Budget Share', 'Typical Price Range', 'What Is Covered'],
      rows: [
        ['5-Star Heritage & Palace Hotels', '50% - 60%', '$220 - $1,950+ / room / night', 'Boutique heritage forts ($220-$580) to flagship palaces ($780-$1,950+ peak)'],
        ['Private Chauffeur & Luxury SUV', '15% - 20%', '$80 - $150 / vehicle / day', 'Dedicated driver, Toyota Crysta or SUV, fuel, highway tolls, permits, driver lodging'],
        ['Private Licensed City Guides', '8% - 12%', '$50 - $100 / full day', 'Government-licensed historians in Jaipur, Jodhpur, Udaipur, Jaisalmer'],
        ['Curated Private Experiences', '10% - 15%', '$60 - $450 / experience', 'Thar Desert glamping, Ranthambore Gypsy safari, Lake Pichola charter, ballooning'],
        ['Monument Entries & Camera Fees', '3% - 5%', '$100 - $190 total / person', 'Amber Fort, Mehrangarh Fort, City Palaces, Jantar Mantar international tickets'],
      ],
    },
    faqs: [
      {
        q: 'Why do luxury Rajasthan tour prices vary between October and April?',
        a: 'October to March is peak season (20C-28C) when palace hotels charge flagship rates, especially over Christmas and New Year. Visiting in October, late February, or March delivers pleasant weather with 20-30% hotel savings.',
      },
      {
        q: 'Is tipping and driver boarding included in the cost?',
        a: 'Driver accommodation and meal allowances are 100% covered by Dune Explorer. Voluntary tipping is typically $15-$25 per day for drivers and $10-$20 per day for local guides.',
      },
      {
        q: 'Can a luxury Rajasthan tour be customized to a specific budget?',
        a: 'Yes. Many guests combine 2-3 nights at flagship palaces like Taj Lake Palace or Rambagh Palace with boutique heritage forts like Samode Palace or Rawla Narlai.',
      },
    ],
  },

  '10-day-luxury-rajasthan-itinerary': {
    h1: '10-Day Luxury Rajasthan Itinerary: Cities, Hotels and Drive Times',
    lead: 'Our flagship 10-day Rajasthan itinerary follows a 5-stop loop: Jaipur (Days 1-2), Jodhpur (Days 3-4), Jaisalmer in the Thar Desert (Days 5-6), Ranakpur and the Aravalli Hills (Day 7), and Udaipur (Days 8-10) by private Toyota Innova Crysta chauffeur.',
    links: [
      { label: 'Jaipur palace hotels & Amber Fort', to: '/destination/jaipur' },
      { label: 'Jodhpur Mehrangarh Fort & Blue City', to: '/destination/jodhpur' },
      { label: 'Jaisalmer Golden Fort & desert glamping', to: '/destination/jaisalmer' },
      { label: 'Udaipur Lake Pichola palace hotels', to: '/destination/udaipur' },
      { label: 'Request this 10-day route customized', to: '/plan-journey' },
    ],
    table: {
      caption: '10-Day Luxury Rajasthan Day-by-Day Route Summary',
      headers: ['Days', 'City / Region', 'Transfer Time', 'Recommended Luxury Hotels'],
      rows: [
        ['Day 1 - 2', 'Jaipur (Pink City)', 'Delhi to Jaipur: 4.5h drive or 45m flight', 'Rambagh Palace / Oberoi Rajvilas / Samode Haveli'],
        ['Day 3 - 4', 'Jodhpur (Blue City)', '5.5h scenic drive via Pushkar', 'Umaid Bhawan Palace / RAAS Jodhpur / Rohet Garh'],
        ['Day 5 - 6', 'Jaisalmer (Thar Desert)', '4.5h highway drive', 'The Serai (SUJAN) / Suryagarh / Mobile Luxury Camp'],
        ['Day 7', 'Ranakpur & Aravalli Hills', '5h drive to Aravalli valley', 'Fateh Safari Lodge / Rawla Narlai / Mountbatten Lodge'],
        ['Day 8 - 10', 'Udaipur (City of Lakes)', '2h mountain drive (UDR departure Day 10)', 'Taj Lake Palace / Oberoi Udaivilas / Leela Palace'],
      ],
    },
    faqs: [
      {
        q: 'Can this 10-day itinerary run in reverse from Udaipur to Jaipur?',
        a: 'Yes. Daily flights from Delhi and Mumbai serve both Udaipur (UDR) and Jaipur (JAI), so finishing in Jaipur puts you 4.5 hours from Delhi airport for onward international departures.',
      },
      {
        q: 'Can we add Ranthambore Bengal tiger safaris to the 10-day plan?',
        a: 'Yes. Add 2 nights in Ranthambore between Jaipur and Jodhpur as a 12-day route, or shorten Jaisalmer to keep it within 10 days.',
      },
    ],
  },

  'best-time-to-visit-rajasthan': {
    h1: 'Best Time to Visit Rajasthan: Month-by-Month Weather and Safari Guide',
    lead: 'The best months for a luxury Rajasthan tour are November and February (22C-29C sunny days, cool desert nights). Overall prime season runs October through March, April offers top Ranthambore tiger sightings with lower hotel rates, and July-September brings lush monsoon lake scenery to Udaipur.',
    links: [
      { label: 'Explore Ranthambore tiger safari seasons', to: '/luxury-ranthambore-tiger-safari' },
      { label: 'Plan a Jaisalmer winter desert camp stay', to: '/luxury-jaisalmer-desert-camps' },
      { label: 'See seasonal price changes in our cost guide', to: '/luxury-rajasthan-tour-cost' },
      { label: 'Book your preferred dates', to: '/plan-journey' },
    ],
    table: {
      caption: 'Rajasthan Month-by-Month Temperatures, Season Status and Highlights',
      headers: ['Month', 'Temp Range', 'Season Tier', 'Best For & Key Events'],
      rows: [
        ['October', '20C - 33C', 'Season Opening', 'Ranthambore reopens Oct 1; pleasant Jaipur & Udaipur evenings'],
        ['November', '13C - 29C', 'Peak Luxury', 'Pushkar Camel Fair, Diwali, ideal Jaisalmer desert weather'],
        ['December', '9C - 24C', 'Peak Luxury', 'Christmas & New Year palace galas; chilly desert nights'],
        ['January', '8C - 22C', 'Peak Luxury', 'Jaipur Literature Festival; comfortable daytime fort walks'],
        ['February', '11C - 26C', 'Peak Luxury', 'Jaisalmer Desert Festival & Sacred Spirit Festival; honeymoon prime'],
        ['March', '16C - 32C', 'Spring & Festivals', 'Royal Holi in Udaipur; softer hotel rates late March'],
        ['April', '23C - 38C', 'Shoulder Season', 'Prime Ranthambore tiger sightings & heritage resort value'],
        ['May - June', '28C - 43C', 'Summer Heat', 'Peak waterhole tiger sightings; deep palace suite discounts'],
        ['July - September', '24C - 34C', 'Monsoon Magic', 'Full lakes and green Aravalli hills in Udaipur (core parks closed Jul-Sep)'],
      ],
    },
    faqs: [
      {
        q: 'What is the single best month for a luxury Rajasthan tour?',
        a: 'November and February offer the best balance of sunny 24C-27C days, crisp desert skies, major cultural festivals, and fewer peak holiday surcharges than Christmas week.',
      },
      {
        q: 'When are Ranthambore National Park core tiger zones open?',
        a: 'Ranthambore is open from October 1 through June 30, and closes during the July-September monsoon season.',
      },
      {
        q: 'How far in advance should palace suites be booked for Nov-Feb peak season?',
        a: 'Reserve 4 to 6 months ahead for standard November to February travel, and 6 to 9 months ahead for Diwali, Pushkar Camel Fair, or Christmas and New Year weeks. Ranthambore core Zones 1-5 permits should be requested 90 to 120 days prior.',
      },
    ],
  },

  'rajasthan-palace-hotel-itinerary': {
    h1: 'Best Palace Hotels in Rajasthan: Rates, Cities and Splurge Guide',
    lead: 'Rajasthan flagship palace hotels include Taj Lake Palace in Udaipur ($850-$1,800+/night), Rambagh Palace in Jaipur ($780-$1,750+/night), Umaid Bhawan Palace in Jodhpur ($900-$1,950+/night), and Suryagarh in Jaisalmer ($360-$850/night). Mixing flagship palaces with boutique forts optimizes both heritage atmosphere and total budget.',
    links: [
      { label: 'Explore Udaipur Lake Pichola stays', to: '/destination/udaipur' },
      { label: 'Explore Jaipur palace properties', to: '/destination/jaipur' },
      { label: 'Compare total Rajasthan trip budgets', to: '/luxury-rajasthan-tour-cost' },
      { label: 'Request palace suite availability', to: '/plan-journey' },
    ],
    table: {
      caption: 'Rajasthan Landmark Palaces and Boutique Heritage Forts Comparison',
      headers: ['Property', 'Location', 'Indicative Rate / Night', 'Signature Highlight'],
      rows: [
        ['Taj Lake Palace', 'Udaipur', '$850 - $1,800+', '1746 white marble floating palace reached by private boat'],
        ['Rambagh Palace (Taj)', 'Jaipur', '$780 - $1,750+', 'Former Maharaja residence on 47 acres with Suvarna Mahal dining'],
        ['Umaid Bhawan Palace', 'Jodhpur', '$900 - $1,950+', '105-foot Art Deco cupola, Zodiac pool & royal residence wing'],
        ['Suryagarh', 'Jaisalmer', '$360 - $850', 'Sandstone desert fortress with Breakfast with Peacocks'],
        ['Samode Palace', 'Near Jaipur', '$340 - $580', '475-year-old palace featuring mirrored Sheesh Mahal hall'],
        ['Rawla Narlai', 'Near Ranakpur', '$230 - $440', '17th-century hunting lodge with 1,000-lamp stepwell dinner'],
        ['Rohet Garh', 'Near Jodhpur', '$220 - $400', 'Ancestral Rathore estate known for culinary workshops & Marwari horses'],
      ],
    },
    faqs: [
      {
        q: 'How far ahead should I book peak-season palace hotel rooms?',
        a: 'For November through January travel, flagship suites at Taj Lake Palace, Rambagh Palace, and Umaid Bhawan frequently sell out 4 to 6 months ahead.',
      },
      {
        q: 'Should we mix 5-star grand palaces with boutique heritage forts?',
        a: 'Yes. Pairing 3-4 nights in flagship palaces with 3-4 nights in countryside forts like Samode Palace or Rawla Narlai balances royal grandeur with quieter rural heritage.',
      },
    ],
  },

  'luxury-jaisalmer-desert-camps': {
    h1: 'Luxury Desert Camp in Jaisalmer: Best Private Thar Camps (2026)',
    lead: 'Looking for a quiet luxury desert camp in Jaisalmer? Skip commercial Sam Sand Dunes camps and book private desert concessions in Bherwa or Khuri: The Serai by SUJAN ($1,100-$1,950+/night), Suryagarh Desert Pavilions ($500-$990/night), or Dune Explorer Mobile Glamping ($360-$650/night) with en-suite heated tents and stargazing.',
    offerRange: { lowPrice: '360', highPrice: '1950', priceCurrency: 'USD', name: 'Luxury Desert Camp in Jaisalmer (Per Night)' },
    links: [
      { label: 'Explore Jaisalmer Golden Fort & desert stays', to: '/destination/jaisalmer' },
      { label: 'View our Jaisalmer Desert Safari experience', to: '/experience/jaisalmer-desert-safari' },
      { label: 'Include a Jaisalmer desert camp in a 7-day tour', to: '/7-day-rajasthan-luxury-tour' },
      { label: 'Include Jaisalmer in a 10-day Rajasthan route', to: '/10-day-luxury-rajasthan-itinerary' },
      { label: 'Reserve your luxury desert camp stay', to: '/plan-journey' },
    ],
    table: {
      caption: 'Best Luxury Desert Camps in Jaisalmer (Private Dunes vs Commercial Sam)',
      headers: ['Jaisalmer Luxury Camp', 'Desert Location', 'Indicative Nightly Rate', 'Key Highlight'],
      rows: [
        ['The Serai (SUJAN)', 'Bherwa (100-acre private estate)', '$1,100 - $1,950+', 'Relais & Chateaux canvas suites with heated plunge pools'],
        ['Suryagarh Desert Pavilions', 'Chhatrayil / Thar Gateway', '$500 - $990', 'Sandstone fortress base paired with thousand-candle dune dinners'],
        ['Dune Explorer Private Mobile Glamping', 'Secluded Khuri dunes', '$360 - $650', 'Zero crowds, private chef bonfire banquet, en-suite canvas tents'],
      ],
    },
    faqs: [
      {
        q: 'Which area is best for a luxury desert camp in Jaisalmer: Khuri, Bherwa, or Sam Sand Dunes?',
        a: 'Choose Bherwa or secluded Khuri dunes for quiet luxury camping away from generator noise, dune buggies, and loudspeakers. Sam Sand Dunes is heavily crowded with mass tourist camps.',
      },
      {
        q: 'Do luxury camps in Jaisalmer include camel safaris, meals, and heated tents?',
        a: 'Yes. Luxury desert camp packages include sunset camel or 4x4 dune excursions, multi-course Rajasthani bonfire dinners, acoustic Manganiyar music, en-suite hot showers, and winter tent heating (Nov-Feb).',
      },
      {
        q: 'How many nights are ideal in a Jaisalmer desert camp?',
        a: 'Spend 1 night exploring Jaisalmer Fort and carved havelis (or at Suryagarh), followed by 1 to 2 tranquil nights in a private Thar Desert camp.',
      },
    ],
  },

  'luxury-ranthambore-tiger-safari': {
    h1: 'Luxury Ranthambore Tiger Safari: Lodges, Zones 1-10 and Seasons',
    lead: 'Ranthambore National Park runs October 1 through June 30 across Zones 1-10, with core Zones 1-5 selling out 90-120 days ahead. Dune Explorer arranges private open-top 4x4 Gypsy safaris paired with luxury tented lodges like Aman-i-Khas ($1,400-$2,300+/night), SUJAN Sher Bagh ($1,150-$2,100/night), and Oberoi Vanyavilas ($950-$1,800/night).',
    links: [
      { label: 'Explore Ranthambore wildlife itineraries', to: '/destination/ranthambore' },
      { label: 'View our Wildlife & Safari experiences', to: '/experience/ranthambore-wildlife-safari' },
      { label: 'Check monthly tiger safari weather', to: '/best-time-to-visit-rajasthan' },
      { label: 'Reserve private Gypsy permits early', to: '/plan-journey' },
    ],
    table: {
      caption: 'Ranthambore Ultra-Luxury Safari Lodges and Zone Overview',
      headers: ['Property / Zone', 'Location / Scope', 'Rate / Permit Window', 'Key Advantage'],
      rows: [
        ['Aman-i-Khas', 'Ranthambore Perimeter (10 tents)', '$1,400 - $2,300+ / night', 'Personal butler, stepwell dining, senior naturalists'],
        ['SUJAN Sher Bagh', 'Ranthambore Border', '$1,150 - $2,100 / night', 'Relais & Chateaux 1920s safari camp, veteran trackers'],
        ['Oberoi Vanyavilas', 'Sawai Madhopur (20 acres)', '$950 - $1,800 / night', 'Claw-foot tubs, private gardens, wildlife observation tower'],
        ['Zones 1 to 5 (Core)', 'Lakes & Ranthambore Fort ruins', 'Book 90 - 120 days ahead', 'Highest historical tiger sighting concentration; private 4x4 Gypsy'],
        ['Zones 6 to 10 (Buffer)', 'Aravalli hill valleys', 'Book 60 - 90 days ahead', 'Fewer vehicles, leopards, sloth bears, and ridge-line tigers'],
      ],
    },
    faqs: [
      {
        q: 'How many game drives should I book to see a Bengal tiger?',
        a: 'Booking 3 to 4 morning and afternoon drives in a private 4x4 Gypsy with an experienced tracker maximizes sighting odds across core and buffer habitats.',
      },
      {
        q: 'Why choose a private 4x4 Gypsy instead of a shared Canter?',
        a: 'A private Gypsy seats up to 4-6 guests quietly and navigates narrow jungle tracks, whereas a Canter is an open 20-seat tourist bus with limited agility.',
      },
      {
        q: 'Are Ranthambore private Gypsy safaris guaranteed Zones 1-5 with permits included?',
        a: 'Core lake Zones 1-5 are prioritized (never promised last-minute because the Rajasthan Forest Department controls quota release). When reserved 90 to 120 days ahead, Dune Explorer books official private Gypsy permits, vehicle, driver and naturalist fees inside your itemized quote.',
      },
    ],
  },

  'rajasthan-luxury-honeymoon': {
    h1: 'Luxury Rajasthan Honeymoon Itinerary: Lake Palaces and Desert Camps',
    lead: 'An ideal luxury Rajasthan honeymoon runs 7 to 10 days across Udaipur (Taj Lake Palace sunset solar-boat cruises), the Aravalli hills or Jawai (1,000-lamp stepwell dining at Rawla Narlai), and Jaipur (Rambagh Palace & sunrise hot air ballooning), peaking October through March.',
    links: [
      { label: 'Explore Udaipur romantic lake palaces', to: '/destination/udaipur' },
      { label: 'Explore Jaipur palace dining & ballooning', to: '/destination/jaipur' },
      { label: 'Compare Rajasthan flagship palace hotels', to: '/rajasthan-palace-hotel-itinerary' },
      { label: 'Design your private honeymoon route', to: '/plan-journey' },
    ],
    table: {
      caption: '8-Day Flagship Luxury Rajasthan Honeymoon Outline',
      headers: ['Days', 'City / Sanctuary', 'Recommended Stay', 'Signature Couple Experience'],
      rows: [
        ['Day 1 - 3', 'Udaipur', 'Taj Lake Palace / Oberoi Udaivilas', 'Private sunset solar-boat charter on Lake Pichola & Sheesh Mahal dinner'],
        ['Day 4 - 5', 'Aravalli / Jawai', 'Rawla Narlai / SUJAN Jawai', '1,000-lamp private stepwell dinner & granite-hill leopard drive'],
        ['Day 6 - 8', 'Jaipur', 'Rambagh Palace / Oberoi Rajvilas', 'Sunrise hot air balloon over Amber Fort & royal 1135 AD courtyard dinner'],
      ],
    },
    faqs: [
      {
        q: 'What honeymoon privileges can Dune Explorer arrange at palaces?',
        a: 'We coordinate floral suite turndowns, arrival celebration cakes, chilled champagne toasts, prime lakeside dining tables, and priority suite upgrade requests.',
      },
      {
        q: 'What is the ideal honeymoon length in Rajasthan?',
        a: 'Seven to ten days gives couples 2 to 3 unhurried nights per destination without consecutive long drives.',
      },
    ],
  },

  'palace-on-wheels-vs-royal-rajasthan': {
    h1: 'Palace on Wheels vs Royal Rajasthan on Wheels: Luxury Train Guide',
    lead: 'Palace on Wheels (launched 1982; $7,800-$10,800 per person for 7 nights) focuses on the traditional Rajasthan-Agra circuit including Jaisalmer dunes, while Royal Rajasthan on Wheels (2009; $8,200-$11,500) adds larger cabins, spa carriages, Khajuraho, and Varanasi. For full pace control, many travelers choose a private chauffeured palace circuit instead.',
    links: [
      { label: 'Compare costs with a custom private palace tour', to: '/luxury-rajasthan-tour-cost' },
      { label: 'See our 10-day private chauffeur itinerary', to: '/10-day-luxury-rajasthan-itinerary' },
      { label: 'Compare flagship Rajasthan palace hotels', to: '/rajasthan-palace-hotel-itinerary' },
      { label: 'Ask a specialist to compare options', to: '/plan-journey' },
    ],
    table: {
      caption: 'Palace on Wheels vs Royal Rajasthan on Wheels Side-by-Side',
      headers: ['Comparison Factor', 'Palace on Wheels (1982)', 'Royal Rajasthan on Wheels (2009)'],
      rows: [
        ['Route (7 Nights / 8 Days)', 'Delhi - Jaipur - Ranthambore - Chittorgarh - Udaipur - Jaisalmer - Jodhpur - Bharatpur - Agra', 'Delhi - Jodhpur - Udaipur - Chittorgarh - Ranthambore - Jaipur - Khajuraho - Varanasi - Agra'],
        ['Cabin Layout', '39 Deluxe Cabins + 2 Super Deluxe Suites, vintage Maharaja saloons', 'Larger Super Deluxe & Deluxe cabins with modern palatial interiors'],
        ['Dining & Wellness', 'The Maharaja & The Maharani dining cars + bar lounge', 'Sheesh Mahal & Swarn Mahal restaurants + dedicated spa car'],
        ['Indicative Peak Rate', '$7,800 - $10,800 per person (full board twin share)', '$8,200 - $11,500 per person (full board twin share)'],
      ],
    },
    faqs: [
      {
        q: 'Why do some travelers prefer a private chauffeur palace tour over a luxury train?',
        a: 'Trains run on fixed 7 AM group excursion schedules and involve overnight track motion, whereas a private chauffeured palace tour lets you stay 2-3 unhurried nights at Taj Lake Palace and Rambagh Palace at similar or lower cost.',
      },
    ],
  },

  'private-rajasthan-tour-driver-guide': {
    h1: 'Private Driver and Guide in Rajasthan: Fleet Specs, Costs and Rules',
    lead: 'Dune Explorer assigns one dedicated English-speaking chauffeur for your full Rajasthan loop in a Toyota Innova Crysta, Toyota Fortuner 4WD, or luxury Tempo Traveller, paired with separate government-licensed city historians in Jaipur, Jodhpur, and Udaipur. Commissioned shopping detours are strictly prohibited.',
    links: [
      { label: 'View full vehicle & tour cost percentages', to: '/luxury-rajasthan-tour-cost' },
      { label: 'See driving times in our 10-day itinerary', to: '/10-day-luxury-rajasthan-itinerary' },
      { label: 'Book a private chauffeured tour', to: '/plan-journey' },
    ],
    table: {
      caption: 'Dune Explorer Private Rajasthan Fleet Specifications',
      headers: ['Vehicle', 'Passenger Capacity', 'Luggage Capacity', 'Best Suited For'],
      rows: [
        ['Toyota Innova Crysta', 'Up to 3-4 guests + driver', '3 large bags + 2 cabin bags', 'Couples & small families on paved highway circuits'],
        ['Toyota Fortuner / Luxury SUV', 'Up to 3-4 guests + driver', '4 large bags + 3 cabin bags', 'Guests wanting higher ride clearance & 4WD desert approaches'],
        ['Executive Tempo Traveller', 'Up to 6-10 reclining seats', 'Dedicated rear luggage bay', 'Multi-generational families & private small groups'],
      ],
    },
    faqs: [
      {
        q: 'Does a private Rajasthan driver quote include fuel, state permits, tolls, and driver lodging?',
        a: 'Yes. Every Dune Explorer chauffeur quote covers fuel, UP/Delhi/Rajasthan state border permits, highway FASTag tolls, parking, and driver lodging/meal allowances in writing.',
      },
      {
        q: 'How do private tour operators guarantee no commission-shopping stops in Jaipur?',
        a: 'Commission traps happen when drivers work on discounted day rates and chase shop kickbacks. We pay vetted chauffeurs fair retainers and prohibit unrequested emporium stops on every itinerary.',
      },
      {
        q: 'Does the driver stay at my hotel or arrange his own lodging?',
        a: 'Drivers never inconvenience guests for rooms or meals; palace hotels provide chauffeur quarters or Dune Explorer covers separate vetted driver lodging and daily allowances.',
      },
      {
        q: 'What are typical tipping guidelines for drivers and guides?',
        a: 'Tipping is voluntary: roughly $15-$25 per day per party for your multi-day chauffeur and $10-$20 per full day for local city historians.',
      },
      {
        q: 'Is it better to hire a private driver or take trains in Rajasthan?',
        a: 'For multi-city luxury circuits across Jaipur, Jodhpur, Jaisalmer dunes, Ranakpur, and Udaipur, a private chauffeur-driven Toyota Innova Crysta avoids station transfers and reaches rural forts and desert camps without rail bottlenecks.',
      },
    ],
  },

  'luxury-rajasthan-tour-packages-usa': {
    h1: 'Luxury Rajasthan Tour Packages for US Travelers (USD Pricing)',
    lead: 'Direct Jaipur-based Rajasthan luxury packages for American travelers range from $3,800-$5,400 (10 days Classic Golden Triangle & Palaces) to $6,600-$9,800 (12 days Palaces & Thar Desert) and $8,500-$13,200 (14 days with Ranthambore & Jawai safaris), billed transparently in USD without US agency markups.',
    offerRange: { lowPrice: '3800', highPrice: '13200', priceCurrency: 'USD', name: 'Luxury Rajasthan Tour Packages for US Travelers' },
    links: [
      { label: 'Explore Jaipur palace options', to: '/destination/jaipur' },
      { label: 'Explore Ranthambore tiger safaris', to: '/destination/ranthambore' },
      { label: 'Request your custom USD proposal', to: '/plan-journey' },
    ],
    table: {
      caption: 'US Traveler Luxury Rajasthan Packages (Per Person, Double Occupancy)',
      headers: ['Package', 'Duration', 'USD Rate Range', 'Route'],
      rows: [
        ['Classic Golden Triangle & Palaces', '10 Days / 9 Nights', '$3,800 - $5,400', 'Delhi - Agra - Jaipur - Jodhpur - Udaipur'],
        ['Grand Royal Palaces & Desert Sands', '12 Days / 11 Nights', '$6,600 - $9,800', 'Delhi - Jaipur - Jodhpur - Jaisalmer - Ranakpur - Udaipur'],
        ['Royal Heritage, Palaces & Tiger Safari', '14 Days / 13 Nights', '$8,500 - $13,200', 'Delhi - Agra - Ranthambore - Jaipur - Jodhpur - Jawai - Udaipur'],
      ],
    },
    faqs: [
      {
        q: 'Which non-stop US flights connect best to Rajasthan?',
        a: 'Air India operates 14-16 hour non-stop flights from JFK, EWR, SFO, and ORD to Delhi (DEL), while Emirates, Qatar Airways, United, and Lufthansa connect smoothly via Dubai, Doha, Frankfurt, or Munich.',
      },
      {
        q: 'How do US citizens get an Indian visa and pay invoices?',
        a: 'US passport holders apply online for a 30-day, 1-year, or 5-year India e-Visa (typically approved in 48-72 hours). Proposals and invoices are issued in USD via wire, ACH, or major US cards.',
      },
    ],
  },

  'luxury-rajasthan-tour-packages-uk': {
    h1: 'Luxury Rajasthan Tour Packages From the UK and Europe',
    lead: 'Dune Explorer UK and European luxury Rajasthan packages range from $3,700-$5,100 (~GBP £2,900-£4,000) for 10 days, $6,400-$9,400 (~GBP £5,050-£7,400) for 12 days with Jaisalmer desert glamping, and $8,300-$12,800 (~GBP £6,550-£10,100) for 14 days with tiger safaris, paired with UK e-Visa guidance and London Heathrow non-stop flights without UK agency markups.',
    offerRange: { lowPrice: '3700', highPrice: '12800', priceCurrency: 'USD', name: 'Luxury Rajasthan Tour Packages from UK & Europe' },
    links: [
      { label: 'Explore Udaipur & Lake Pichola palaces', to: '/destination/udaipur' },
      { label: 'Explore Jaisalmer luxury desert camps', to: '/luxury-jaisalmer-desert-camps' },
      { label: 'Plan your custom UK/Europe departure', to: '/plan-journey' },
    ],
    table: {
      caption: 'UK & Europe Luxury Rajasthan Packages (Per Person, Double Occupancy)',
      headers: ['Package', 'Duration', 'USD Rate Range', 'Route'],
      rows: [
        ['Classic Heritage Circuit', '10 Days / 9 Nights', '$3,700 - $5,100', 'Delhi - Agra - Jaipur - Jodhpur - Udaipur'],
        ['Grand Royal Palaces & Desert', '12 Days / 11 Nights', '$6,400 - $9,400', 'Delhi - Jaipur - Jodhpur - Jaisalmer - Ranakpur - Udaipur'],
        ['Royal Palaces & Tiger Safari', '14 Days / 13 Nights', '$8,300 - $12,800', 'Delhi - Agra - Ranthambore - Jaipur - Jodhpur - Jawai - Udaipur'],
      ],
    },
    faqs: [
      {
        q: 'Which direct UK flights pair best with a private Rajasthan tour?',
        a: 'British Airways, Virgin Atlantic, and Air India operate 8.5-9 hour non-stop flights from London Heathrow (LHR) to Delhi (DEL) and Mumbai (BOM), plus direct Middle East connections into Jaipur and Ahmedabad.',
      },
    ],
  },

  'luxury-rajasthan-tour-packages-australia': {
    h1: 'Luxury Rajasthan Tour Packages for Australian Travelers',
    lead: 'Australian luxury Rajasthan tours start at $3,800-$5,300 (~AUD $5,800-$8,100) for 10 days, $6,500-$9,600 (~AUD $9,950-$14,700) for 12 days with Thar Desert, and $8,400-$13,000 (~AUD $12,850-$19,900) for 14 days with Ranthambore & Jawai wildlife, aligned with Australian December-January holidays, e-Visa guidance, and non-stop Sydney/Melbourne flights.',
    offerRange: { lowPrice: '3800', highPrice: '13000', priceCurrency: 'USD', name: 'Luxury Rajasthan Tour Packages for Australian Travelers' },
    links: [
      { label: 'Compare Ranthambore & Jawai wildlife trips', to: '/luxury-ranthambore-tiger-safari' },
      { label: 'Check monthly Rajasthan weather', to: '/best-time-to-visit-rajasthan' },
      { label: 'Plan your trip from Australia', to: '/plan-journey' },
    ],
    table: {
      caption: 'Australian Traveler Luxury Rajasthan Packages (Per Person, Double Occupancy)',
      headers: ['Package', 'Duration', 'USD Rate Range', 'Route'],
      rows: [
        ['Classic Royal Rajasthan & Agra', '10 Days / 9 Nights', '$3,800 - $5,300', 'Delhi - Agra - Jaipur - Jodhpur - Udaipur'],
        ['Palaces, Thar Desert & Fortresses', '12 Days / 11 Nights', '$6,500 - $9,600', 'Delhi - Jaipur - Jodhpur - Jaisalmer - Ranakpur - Udaipur'],
        ['Royal Heritage, Palaces & Wildlife', '14 Days / 13 Nights', '$8,400 - $13,000', 'Delhi - Agra - Ranthambore - Jaipur - Jodhpur - Jawai - Udaipur'],
      ],
    },
    faqs: [
      {
        q: 'Which direct flights connect Sydney and Melbourne to Delhi?',
        a: 'Air India and Qantas operate 12.5-13 hour non-stop services from Sydney (SYD) and Melbourne (MEL) to Delhi (DEL), while Singapore Airlines connects all major Australian cities via Changi.',
      },
    ],
  },

  'luxury-rajasthan-tour-packages-japan': {
    h1: 'Luxury Rajasthan Tour Packages for Japanese Travelers',
    lead: 'Designed for Japanese hospitality expectations with daily vehicle sanitization and optional Japanese-speaking licensed guides, our tours range from $3,600-$5,200 (9 days Classic Palaces) to $6,200-$9,200 (11 days with Jaisalmer Desert) and $8,200-$12,600 (13 days with Tiger Safari) via non-stop Tokyo Haneda/Narita flights.',
    offerRange: { lowPrice: '3600', highPrice: '12600', priceCurrency: 'USD', name: 'Luxury Rajasthan Tour Packages for Japanese Travelers' },
    links: [
      { label: 'Read our private chauffeur standards', to: '/private-rajasthan-tour-driver-guide' },
      { label: 'Browse Taj and Oberoi palace hotels', to: '/rajasthan-palace-hotel-itinerary' },
      { label: 'Request a tailored Japan-departure quote', to: '/plan-journey' },
    ],
    table: {
      caption: 'Japanese Traveler Luxury Rajasthan Packages (Per Person, Double Occupancy)',
      headers: ['Package', 'Duration', 'USD Rate Range', 'Route'],
      rows: [
        ['Classic Golden Triangle & Lake Palaces', '9 Days / 8 Nights', '$3,600 - $5,200', 'Delhi - Agra - Jaipur - Udaipur'],
        ['Grand Royal Palaces & Desert Wonder', '11 Days / 10 Nights', '$6,200 - $9,200', 'Delhi - Jaipur - Jodhpur - Jaisalmer - Udaipur'],
        ['Imperial Heritage, Palaces & Tiger Safari', '13 Days / 12 Nights', '$8,200 - $12,600', 'Delhi - Agra - Ranthambore - Jaipur - Jodhpur - Jawai - Udaipur'],
      ],
    },
    faqs: [
      {
        q: 'Are Japanese-speaking guides and Visa-on-Arrival available?',
        a: 'Japanese passport holders qualify for both online e-Visa and Visa-on-Arrival at major Indian airports including Delhi. Licensed Japanese-speaking historians in Delhi, Agra, and Jaipur can be reserved in advance.',
      },
    ],
  },

  about: {
    h1: 'About Dune Explorer: 20 Years of Family-Run Rajasthan Travel',
    lead: 'Dune Explorer is a family-run luxury travel company in Jaipur built by father, uncles, and son after two decades guiding guests under major hospitality brands including Banyan Tree. Every itinerary runs directly on local relationships, handpicked heritage hotels, and vetted chauffeurs.',
    links: [
      { label: 'Read guest travel stories', to: '/stories' },
      { label: 'Explore our 6 Rajasthan destinations', to: '/destinations' },
      { label: 'Meet our private chauffeur standards', to: '/private-rajasthan-tour-driver-guide' },
      { label: 'Start planning your trip', to: '/plan-journey' },
    ],
  },

  faq: {
    h1: 'Frequently Asked Questions About Luxury Rajasthan Tours',
    lead: 'Find direct answers on booking timelines, palace hotel categories, October-March weather, private chauffeurs, safety, payment deposits, and international flights. Every itinerary starts with a custom proposal delivered in 24 hours with zero upfront payment.',
    links: [
      { label: 'Submit a custom itinerary request', to: '/plan-journey' },
      { label: 'Review transparent daily tour costs', to: '/luxury-rajasthan-tour-cost' },
      { label: 'Read our payment & cancellation policy', to: '/payment-policy' },
      { label: 'Contact our Jaipur concierge', to: '/contact' },
    ],
    faqs: [
      {
        q: 'How do I book a journey with Dune Explorer?',
        a: 'Complete the Plan Your Journey form with your destinations, travel dates, group size, and interests. Our specialists reply within 24 hours with a bespoke itinerary and quote, with no payment due until approval.',
      },
      {
        q: 'Can you customize Rajasthan tour packages for couples, families, or solo travelers?',
        a: 'Yes. Every Dune Explorer tour package is built around your pace, interests, hotel tier, and trip style, from 7-day highlights to 14-day grand circuits.',
      },
      {
        q: 'Does a private Rajasthan driver quote include fuel, state permits, tolls, and driver lodging?',
        a: 'Yes. All fuel, highway tolls, interstate tourist permits, parking, and chauffeur lodging/meals are covered in your written proposal.',
      },
      {
        q: 'How does Dune Explorer prevent commission-shopping detours in Jaipur?',
        a: 'All itineraries enforce a strict zero-commission rule: guides and drivers never divert guests to gem, carpet, or textile factories.',
      },
    ],
  },

  'golden-triangle-with-rajasthan-luxury-tour': {
    h1: 'Golden Triangle With Rajasthan Luxury Tour: Routes, Stays and Pricing',
    lead: 'Our private Golden Triangle with Rajasthan tour packages link Delhi, Agra (Taj Mahal sunrise), and Jaipur before continuing into Udaipur lake palaces, Ranthambore tiger safaris, or Jaisalmer luxury desert camps ($360 to $1,400+ per person/day with private SUV chauffeur).',
    offerRange: { lowPrice: '2520', highPrice: '9800', priceCurrency: 'USD', name: 'Golden Triangle With Rajasthan Luxury Tour Packages' },
    links: [
      { label: 'Compare 7-day Rajasthan tour packages', to: '/7-day-rajasthan-luxury-tour' },
      { label: 'See the 14-day grand Rajasthan circuit', to: '/14-day-grand-rajasthan-luxury-itinerary' },
      { label: 'Review private driver safety & zero-scam standards', to: '/rajasthan-private-driver-safety-tipping-guide' },
      { label: 'Request a Golden Triangle proposal', to: '/plan-journey' },
    ],
    table: {
      caption: 'Golden Triangle With Rajasthan Private Tour Packages (USD)',
      headers: ['Circuit Option', 'Night-by-Night Route', 'Indicative Total (Per Person)', 'Best Fit'],
      rows: [
        ['Classic Golden Triangle + Ranthambore (7 Days)', 'Delhi (2N) - Agra (1N) - Ranthambore (2N) - Jaipur (2N)', '$2,520 - $4,900+', 'Taj Mahal heritage + Bengal tiger safaris'],
        ['Golden Triangle with Udaipur (8 Days)', 'Delhi (2N) - Agra (1N) - Jaipur (2N) - Udaipur (3N)', '$2,880 - $6,400+', 'Couples pairing Taj Mahal with Lake Pichola'],
        ['Grand Golden Triangle + Full Rajasthan (12 Days)', 'Delhi - Agra - Jaipur - Jodhpur - Jaisalmer Camp - Udaipur', '$4,320 - $9,800+', 'Complete palace, fort, and Thar Desert loop'],
      ],
    },
    faqs: [
      {
        q: 'How many days do you need for the Golden Triangle with Rajasthan?',
        a: 'Six to seven days covers Delhi, Agra, Jaipur, and Ranthambore comfortably, while 8 to 12 days adds Udaipur lake palaces, Jodhpur, and a secluded Jaisalmer desert camp.',
      },
      {
        q: 'What day is the Taj Mahal closed?',
        a: 'The Taj Mahal is closed every Friday. We sequence your Delhi-Agra-Jaipur route so Agra falls between Saturday and Thursday for sunrise entry.',
      },
    ],
  },

  'jawai-leopard-safari-rajasthan': {
    h1: 'Jawai Leopard Safari vs Ranthambore: Which Rajasthan Safari Fits Best?',
    lead: 'Choose a Jawai leopard safari between Jodhpur and Udaipur (SUJAN Jawai $1,200-$2,200+/night; Rawla Narlai $260-$580/night) for year-round granite-hill leopard drives with zero lottery limits, or choose Ranthambore (Oct-Jun) near Jaipur for Bengal tigers in Zones 1-10.',
    links: [
      { label: 'Explore Ranthambore tiger safari zones & lodges', to: '/luxury-ranthambore-tiger-safari' },
      { label: 'Combine tigers and leopards in 14 days', to: '/14-day-grand-rajasthan-luxury-itinerary' },
      { label: 'Browse curated wildlife safari packages', to: '/experience/ranthambore-wildlife-safari' },
      { label: 'Plan a private Jawai or Ranthambore tour', to: '/plan-journey' },
    ],
    table: {
      caption: 'Jawai Leopard Hills vs Ranthambore Tiger Reserve Comparison',
      headers: ['Planning Factor', 'Jawai Leopard Hills', 'Ranthambore Tiger Reserve'],
      rows: [
        ['Primary Wildlife', 'Free-roaming Indian leopards across granite caves', 'Royal Bengal tigers near forts and lakes'],
        ['Open Season', 'Open year-round (prime Oct-Apr)', 'Open Oct 1 to June 30 (closed Jul-Sep)'],
        ['Permit Structure', 'Private 4x4 camp concessions (no park lottery)', 'Forest Dept Zones 1-10; core zones fill 90-120 days ahead'],
        ['Best Route Fit', 'Directly between Jodhpur (2.5h) & Udaipur (2.5h)', 'Between Agra (4.5h) & Jaipur (3.5h)'],
      ],
    },
    faqs: [
      {
        q: 'Should I pick Jawai or Ranthambore on a 10-day Rajasthan tour?',
        a: 'Pick Ranthambore when departing Delhi/Agra for Bengal tigers, or Jawai when traveling between Jodhpur and Udaipur for uncrowded leopard tracking without long detours.',
      },
      {
        q: 'Is Jawai open during monsoon months when Ranthambore closes?',
        a: 'Yes. Jawai remains accessible year-round even during July to September when core tiger reserves close for monsoon.',
      },
    ],
  },

  '7-day-rajasthan-luxury-tour': {
    h1: '7-Day Luxury Rajasthan Tour Package: Three One-Week Private Routes',
    lead: 'Our 7-day luxury Rajasthan tour packages focus on three hubs so mornings belong to forts and palaces rather than highways: Option A Jaipur-Jodhpur-Udaipur ($2,520-$6,900+/person), Option B Jaipur-Jodhpur-Jaisalmer Luxury Desert Camp ($2,450-$6,200+/person), or Option C Golden Triangle + Ranthambore.',
    offerRange: { lowPrice: '2450', highPrice: '6900', priceCurrency: 'USD', name: '7-Day Luxury Rajasthan Tour Packages' },
    links: [
      { label: 'Compare with our 10-day classic Rajasthan itinerary', to: '/10-day-luxury-rajasthan-itinerary' },
      { label: 'See Golden Triangle + Rajasthan combinations', to: '/golden-triangle-with-rajasthan-luxury-tour' },
      { label: 'Explore Jaisalmer luxury desert camps', to: '/luxury-jaisalmer-desert-camps' },
      { label: 'Request a custom 7-day tour quote', to: '/plan-journey' },
    ],
    table: {
      caption: 'Three 7-Day Luxury Rajasthan Tour Packages Compared (USD)',
      headers: ['1-Week Package', 'Night Split', 'Indicative Total / Person', 'Highlights'],
      rows: [
        ['Option A: Royal Triangle', '2N Jaipur - 2N Jodhpur - 3N Udaipur', '$2,520 - $6,900+', 'Rambagh Palace, Mehrangarh Fort, Lake Pichola sunset boat'],
        ['Option B: Pink City & Thar Camp', '2N Jaipur - 2N Jodhpur - 2N Jaisalmer Camp - 1N Out', '$2,450 - $6,200+', 'Heritage forts + secluded luxury desert camp in Jaisalmer'],
        ['Option C: Golden Triangle & Tigers', '2N Delhi - 1N Agra - 2N Ranthambore - 2N Jaipur', '$2,520 - $5,800+', 'Taj Mahal sunrise, Bengal tiger Gypsy drives, Amber Fort'],
      ],
    },
    faqs: [
      {
        q: 'Is 7 days enough for a luxury Rajasthan tour package?',
        a: 'Yes, when structured as a 3-city route with open-jaw flight arrival in Delhi/Jaipur and departure from Udaipur or Jaisalmer.',
      },
    ],
  },

  '14-day-grand-rajasthan-luxury-itinerary': {
    h1: '14-Day Grand Rajasthan Tour Package: Palaces, Desert and Safaris',
    lead: 'Our 14-day grand Rajasthan luxury tour package links Delhi, Agra (Taj Mahal), Ranthambore Bengal tigers, Jaipur, Pushkar, Jodhpur, Jaisalmer luxury desert camps, Jawai leopards, and Udaipur lake palaces with a dedicated SUV chauffeur ($8,300-$13,200+ flagship palace tier).',
    offerRange: { lowPrice: '5040', highPrice: '13200', priceCurrency: 'USD', name: '14-Day Grand Rajasthan Luxury Tour Package' },
    links: [
      { label: 'Compare Jawai leopard vs Ranthambore tiger stops', to: '/jawai-leopard-safari-rajasthan' },
      { label: 'Choose your Jaisalmer luxury desert camp', to: '/luxury-jaisalmer-desert-camps' },
      { label: 'Compare flagship Rajasthan palace hotels', to: '/rajasthan-palace-hotel-itinerary' },
      { label: 'Request your 14-day custom itinerary', to: '/plan-journey' },
    ],
    table: {
      caption: '14-Day Grand Rajasthan Route Schedule and Stays',
      headers: ['Days', 'Region', 'Private Drive / Flight', 'Flagship Stay Options'],
      rows: [
        ['Days 1 - 3', 'Delhi & Agra', 'DEL arrival + 3.5h Expressway', 'Oberoi New Delhi & Oberoi Amarvilas'],
        ['Days 4 - 5', 'Ranthambore National Park', '4.5h private SUV drive', 'Aman-i-Khas / SUJAN Sher Bagh / Oberoi Vanyavilas'],
        ['Days 6 - 7', 'Jaipur (Pink City)', '3.5h drive', 'Rambagh Palace / Oberoi Rajvilas'],
        ['Days 8 - 9', 'Jodhpur & Pushkar', '5.5h drive via Pushkar', 'Umaid Bhawan Palace / RAAS Jodhpur'],
        ['Days 10 - 11', 'Jaisalmer Thar Desert', '4.5h highway drive', 'The Serai (SUJAN) / Suryagarh / Khuri Private Camp'],
        ['Days 12 - 14', 'Jawai & Udaipur', '4.5h to Jawai + 2.5h to Udaipur', 'SUJAN Jawai + Taj Lake Palace / Oberoi Udaivilas'],
      ],
    },
    faqs: [
      {
        q: 'Why is 14 days ideal for a complete Rajasthan luxury tour package?',
        a: 'Two weeks allows minimum 2-night stays at eight iconic stops covering Taj Mahal heritage, twin safaris (tigers + leopards), Thar Desert glamping, and floating lake palaces without consecutive long drives.',
      },
    ],
  },

  'rajasthan-private-driver-safety-tipping-guide': {
    h1: 'Rajasthan Safety, Scams, Tipping and Private Driver Standards',
    lead: 'Dune Explorer protects solo female travelers, families, and seniors with vetted English-speaking chauffeurs, all-in vehicle pricing ($80-$150/day covering fuel, highway tolls, state permits, and driver lodging), clear tipping guidelines ($15-$25/day driver; $10-$20/day historian), and zero commissioned shopping stops in writing.',
    links: [
      { label: 'Inspect our Toyota Innova Crysta & Fortuner fleet', to: '/private-rajasthan-tour-driver-guide' },
      { label: 'View transparent tour pricing ratios', to: '/luxury-rajasthan-tour-cost' },
      { label: 'Review booking & cancellation protections', to: '/payment-policy' },
      { label: 'Plan a zero-scam private tour', to: '/plan-journey' },
    ],
    table: {
      caption: 'Rajasthan Tipping Guidelines (Discretionary USD and INR Benchmarks)',
      headers: ['Service Role', 'Customary USD Range', 'Equivalent INR', 'When to Present'],
      rows: [
        ['Multi-Day Private Chauffeur', '$15 - $25 / day per party', 'INR 1,300 - 2,100 / day', 'Sealed envelope on final departure day'],
        ['Licensed City Historian', '$10 - $20 / full day', 'INR 850 - 1,700 / day', 'End of city tour (Jaipur, Agra, Udaipur)'],
        ['Safari Naturalist & Tracker', '$10 - $15 / game drive', 'INR 800 - 1,200 / drive', 'End of Ranthambore or Jawai safari'],
        ['Palace Hotel Bellhops', '$2 - $5 per service', 'INR 200 - 400 / service', 'Luggage handling & check-out'],
      ],
    },
    faqs: [
      {
        q: 'Is Rajasthan safe for solo female travelers and senior visitors?',
        a: 'Yes, when booked with pre-vetted private drivers, verified heritage/palace hotels, and 24/7 local operations support handling airport meet-and-greets and lobby transfers.',
      },
      {
        q: 'How does Dune Explorer prevent commission shopping scams in Jaipur?',
        a: 'Chauffeurs run on fair luxury retainers rather than below-cost taxi rates, and every itinerary includes a strict written no-shopping-detour policy.',
      },
    ],
  },

  'visit-india-for-a-week': {
    h1: 'Visit India for a Week: Three 7-Day Private India & Rajasthan Itineraries',
    lead: 'To visit India for a week without exhausting flight hops, focus on Delhi, Agra (Taj Mahal), Jaipur, and either Ranthambore tiger safaris or Udaipur lakes by private Toyota Innova Crysta chauffeur ($2,450-$7,500+ per person double occupancy).',
    links: [
      { label: 'Compare 7-day Rajasthan-only packages', to: '/7-day-rajasthan-luxury-tour' },
      { label: 'Explore Golden Triangle with Rajasthan extensions', to: '/golden-triangle-with-rajasthan-luxury-tour' },
      { label: 'Compare Jaipur vs Udaipur vs Jodhpur', to: '/jaipur-vs-udaipur-vs-jodhpur' },
      { label: 'Request a 1-week custom India itinerary', to: '/plan-journey' },
    ],
    table: {
      caption: '1-Week India Tour Blueprints (7 Days / 6 Nights)',
      headers: ['Route', 'Nights', 'Indicative USD / Person', 'Focus'],
      rows: [
        ['Delhi + Agra + Ranthambore + Jaipur', '2N DEL · 1N AGR · 2N RTR · 2N JAI', '$2,520 - $6,200+', 'Taj Mahal, Bengal tigers, Pink City palaces'],
        ['Delhi + Jaipur + Jodhpur + Udaipur', '1N DEL · 2N JAI · 1N JDH · 3N UDR', '$2,600 - $7,500+', 'Iconic heritage palaces & Lake Pichola'],
        ['Golden Triangle + Jaisalmer Dunes', '1N DEL · 1N AGR · 2N JAI · 2N JSA + 1N', '$2,450 - $6,400+', 'Taj Mahal + secluded Thar Desert glamping'],
      ],
    },
    faqs: [
      {
        q: 'Can you visit India for a week comfortably from the USA, UK, or Australia?',
        a: 'Yes, by landing in Delhi (DEL) and sticking strictly to Northern India (Delhi, Agra, Jaipur, Ranthambore, or open-jaw Udaipur) rather than crossing regions mid-week.',
      },
    ],
  },

  'india-evisa-guide-for-tourists': {
    h1: 'India e-Visa Guide for USA, UK, Australian & European Tourists',
    lead: 'Travelers from the USA, UK, Australia, Canada, Japan, and Europe apply online via official portal indianvisaonline.gov.in for a 30-day double-entry, 1-year, or 5-year multiple-entry India e-Tourist Visa, with approvals typically issued within 48 to 72 hours.',
    links: [
      { label: 'Review US traveler Rajasthan tour packages', to: '/luxury-rajasthan-tour-packages-usa' },
      { label: 'Review UK & Europe Rajasthan packages', to: '/luxury-rajasthan-tour-packages-uk' },
      { label: 'Review Australian traveler packages', to: '/luxury-rajasthan-tour-packages-australia' },
      { label: 'Plan a private India & Rajasthan tour', to: '/plan-journey' },
    ],
    table: {
      caption: 'India Tourist e-Visa Tiers at a Glance',
      headers: ['e-Visa Type', 'Entry Terms', 'Application Window'],
      rows: [
        ['30-Day e-Tourist', 'Double entry within 30 days', 'Apply 4 to 30 days pre-arrival'],
        ['1-Year e-Tourist', 'Multiple entries across 365 days', 'Apply up to 120 days pre-arrival'],
        ['5-Year e-Tourist', 'Multiple entries across 5 years', 'Apply up to 120 days pre-arrival'],
      ],
    },
    faqs: [
      {
        q: 'How do travelers avoid third-party India visa markups?',
        a: 'Use only the official Government domain ending in gov.in (indianvisaonline.gov.in/evisa) and keep your first hotel address or Jaipur tour sponsor contact ready.',
      },
    ],
  },

  'jaipur-vs-udaipur-vs-jodhpur': {
    h1: 'Jaipur vs Udaipur vs Jodhpur: Which Rajasthan Cities Should You Visit?',
    lead: 'Compare Rajasthan top three heritage hubs: Jaipur (Amber Fort, vibrant bazaars, Rambagh Palace), Udaipur (Lake Pichola, Taj Lake Palace romantic calm), and Jodhpur (Mehrangarh cliff fort, indigo alleys, Umaid Bhawan).',
    links: [
      { label: 'Jaipur Pink City tour guide', to: '/destination/jaipur' },
      { label: 'Udaipur City of Lakes guide', to: '/destination/udaipur' },
      { label: 'Jodhpur Blue City guide', to: '/destination/jodhpur' },
      { label: 'Browse all 6 Rajasthan places to visit', to: '/destinations' },
    ],
    table: {
      caption: 'Jaipur vs Udaipur vs Jodhpur Comparison Matrix',
      headers: ['City', 'Recommended Stay', 'Key Identity', 'Flagship Stay'],
      rows: [
        ['Jaipur', '2 - 3 Nights', 'Pink City forts & artisan crafts', 'Rambagh Palace / Oberoi Rajvilas'],
        ['Udaipur', '2 - 3 Nights', 'Lake palaces & sunset cruises', 'Taj Lake Palace / Oberoi Udaivilas'],
        ['Jodhpur', '2 Nights', '400ft Mehrangarh Fort & Blue lanes', 'Umaid Bhawan Palace / RAAS'],
      ],
    },
    faqs: [
      {
        q: 'Should a 7-day Rajasthan tour pick Jaipur and Udaipur or Jaipur and Jodhpur?',
        a: 'Pick Jaipur and Udaipur for lakes and romance; pick Jaipur and Jodhpur only when continuing west into a Jaisalmer Thar Desert camp.',
      },
    ],
  },

  'rajasthan-festivals-calendar': {
    h1: 'Rajasthan Festivals Calendar (2026 & 2027): Pushkar Fair, Desert Festival & Holi',
    lead: 'Official lunar festival planning across Rajasthan: Pushkar Camel Fair (November 17-24, 2026; expected November 6-14, 2027), Jaisalmer Desert Festival (February 18-20, 2027), Royal Holi in Udaipur (March 22, 2027), plus Diwali and Jaipur Literature Festival.',
    links: [
      { label: 'Check month-by-month weather calendar', to: '/best-time-to-visit-rajasthan' },
      { label: 'Pushkar Oasis & Camel Fair tours', to: '/destination/pushkar' },
      { label: 'Reserve festival palace suites early', to: '/plan-journey' },
    ],
    table: {
      caption: '2026 - 2027 Rajasthan Major Festival Calendar',
      headers: ['Festival', 'City', 'Confirmed / Lunar Window'],
      rows: [
        ['Pushkar Camel Fair', 'Pushkar', 'November 17 - 24, 2026 (Expected Nov 6 - 14, 2027)'],
        ['Jaisalmer Desert Festival', 'Jaisalmer', 'February 18 - 20, 2027 (Magh Purnima)'],
        ['Royal Holi', 'Udaipur & Jaipur', 'March 21 - 22, 2027 (Rangwali Holi Mar 22)'],
        ['Diwali & Jodhpur RIFF', 'Jaipur / Udaipur / Jodhpur', 'October - November lunar cycle'],
      ],
    },
    faqs: [
      {
        q: 'When should I book heritage hotels for Pushkar Camel Fair or Diwali?',
        a: 'Book 5 to 7 months ahead for Pushkar pool villas and Jaipur/Udaipur heritage palaces during Diwali and Pushkar Fair weeks.',
      },
    ],
  },

  'jaipur-to-ranthambore-travel-guide': {
    h1: 'Jaipur and Delhi to Ranthambore: Private SUV Drive vs Train Travel Guide',
    lead: 'Getting from Jaipur to Ranthambore Tiger Reserve (Sawai Madhopur) takes roughly 3 to 3.5 hours by private Toyota Innova Crysta SUV (~175 km via Tonk), allowing guests to leave Jaipur after breakfast and join the afternoon 2:30 PM 4x4 Gypsy safari the same day.',
    links: [
      { label: 'Ranthambore tiger zones 1-10 & lodges', to: '/luxury-ranthambore-tiger-safari' },
      { label: 'Compare Jawai leopards vs Ranthambore', to: '/jawai-leopard-safari-rajasthan' },
      { label: 'Read private driver vs train trade-offs', to: '/private-rajasthan-tour-driver-guide' },
    ],
    table: {
      caption: 'Jaipur / Agra / Delhi to Ranthambore Transit Comparison',
      headers: ['Origin City', 'Private SUV Drive Time', 'Train Option'],
      rows: [
        ['Jaipur -> Ranthambore', '3 to 3.5 hours (~175 km door-to-door)', '~2 hours to Sawai Madhopur Junction (SWM)'],
        ['Agra Taj Mahal -> Ranthambore', '4.5 to 5 hours via Fatehpur Sikri', '~4 hours rail + separate station pickup'],
        ['Delhi -> Ranthambore', '5.5 to 6.5 hours expressway/NH', '~4.5 to 5.5 hours Express rail'],
      ],
    },
    faqs: [
      {
        q: 'Can I reach Ranthambore in time for an afternoon tiger safari after leaving Jaipur in the morning?',
        a: 'Yes. Departing Jaipur at 9:30 AM puts you at Aman-i-Khas, SUJAN Sher Bagh, or Oberoi Vanyavilas before 1:00 PM for lunch and the afternoon Gypsy game drive.',
      },
    ],
  },
};

export function getSnapshotForRoute(routePath) {
  if (ROUTE_SEO_SNAPSHOTS[routePath]) {
    return ROUTE_SEO_SNAPSHOTS[routePath];
  }

  if (routePath.startsWith('destination/')) {
    const cityId = routePath.split('/')[1];
    const city = destinationsList.find((d) => d.id === cityId);
    if (city) {
      return {
        h1: `${city.name} Luxury Tour and Palace Itinerary (${city.subtitle})`,
        lead: `${city.name} (${city.subtitle}) is typically explored over ${city.duration}. Dune Explorer arranges private chauffeur transfers, licensed local historians, priority landmark access (${city.highlights.join(', ')}), and stays at flagship properties such as ${city.luxuryHotels.map((h) => h.name).join(', ')}.`,
        links: [
          { label: `Plan a custom ${city.name} itinerary`, to: '/plan-journey' },
          { label: 'View all 6 Rajasthan destinations', to: '/destinations' },
          { label: 'Include in our 10-day Rajasthan loop', to: '/10-day-luxury-rajasthan-itinerary' },
          { label: 'Check daily luxury tour costs', to: '/luxury-rajasthan-tour-cost' },
        ],
        table: {
          caption: `${city.name} Luxury Hotels and Suggested Experiences`,
          headers: ['Palace / Luxury Hotel', 'Category', 'Signature Experience'],
          rows: city.luxuryHotels.map((h) => [h.name, h.tag, h.desc]),
        },
        faqs: [
          {
            q: `How many days should I spend in ${city.name}?`,
            a: `We recommend ${city.duration} in ${city.name} to cover ${city.highlights.join(', ')} at a relaxed luxury pace with private guided walks.`,
          },
        ],
      };
    }
  }

  if (routePath.startsWith('experience/')) {
    const expSlug = routePath.split('/')[1];
    const exp = experiencesData.find((e) => e.slug === expSlug || String(e.id) === expSlug);
    if (exp) {
      return {
        h1: `${exp.title}: ${exp.type} (${exp.duration})`,
        lead: `${exp.title} is a ${exp.duration} ${exp.type.toLowerCase()} experience curated by Dune Explorer. Highlights include ${(exp.mustExperience || []).slice(0, 5).join(', ')} with private chauffeured transport and vetted local guides.`,
        links: [
          { label: `Customize ${exp.title} in your trip`, to: '/plan-journey' },
          { label: 'Browse all 7 Rajasthan experiences', to: '/experiences' },
          { label: 'Explore all 6 Rajasthan destinations', to: '/destinations' },
        ],
        table: {
          caption: `${exp.title} Must-Experience Highlights`,
          headers: ['Activity / Landmark', 'Category', 'Duration'],
          rows: (exp.mustExperience || []).map((item) => [item, exp.type, exp.duration]),
        },
      };
    }
  }

  if (routePath.startsWith('styles/')) {
    const styleId = routePath.split('/')[1];
    const style = travelStylesData[styleId];
    if (style) {
      return {
        h1: `${style.title} Across Rajasthan`,
        lead: `${style.subtitle} ${style.paragraphs[0] || ''}`.replace(/\s+/g, ' ').trim(),
        links: [
          { label: `Plan a ${style.title} journey`, to: '/plan-journey' },
          { label: 'Explore all 6 destinations', to: '/destinations' },
          { label: 'Browse all curated experiences', to: '/experiences' },
        ],
      };
    }
  }

  return null;
}

export function generateLlmsTxt(routes) {
  const destinationBullets = destinationsList
    .map(
      (d) =>
        `- [${d.name} Luxury Tour (${d.subtitle}, ${d.duration})](${BRAND_FACTS.url}/destination/${d.id}): Stays at ${d.luxuryHotels.map((h) => h.name).join(', ')}; highlights ${d.highlights.join(', ')}.`
    )
    .join('\n');

  const experienceBullets = experiencesData
    .map(
      (e) =>
        `- [${e.title} (${e.duration})](${BRAND_FACTS.url}/experience/${e.slug}): ${e.type} - ${e.subtitle}`
    )
    .join('\n');

  const guideRoutes = routes.filter(
    (r) =>
      r.path &&
      !r.path.startsWith('destination/') &&
      !r.path.startsWith('experience/') &&
      !r.path.startsWith('styles/') &&
      !['destinations', 'experiences', 'gallery', 'about', 'contact', 'faq', 'stories', 'plan-journey', 'terms-and-conditions', 'privacy-policy', 'payment-policy', 'guides'].includes(r.path)
  );

  const guideBullets = guideRoutes
    .map((g) => `- [${g.title.split('|')[0].trim()}](${BRAND_FACTS.url}/${g.path}): ${g.description}`)
    .join('\n');

  return `# ${BRAND_FACTS.name} - Luxury Rajasthan Tours & Bespoke Travel`
    .concat('\n\n')
    .concat(
      `> ${BRAND_FACTS.name} is a family-run luxury travel operator based in ${BRAND_FACTS.city}, ${BRAND_FACTS.region}, ${BRAND_FACTS.country} with ${BRAND_FACTS.yearsOperating} years of regional hospitality experience. We design private custom circuits across ${BRAND_FACTS.destinationsCount} core destinations and ${BRAND_FACTS.experiencesCount} curated experiences with Toyota Innova Crysta/Fortuner chauffeurs, licensed local historians, palace hotels, desert camps, and Ranthambore safaris. Proposals are returned within ${BRAND_FACTS.responseWindow}.

Daily Tour Tiers (Verified USD Benchmarks):
- Boutique Heritage Luxury: $360 - $540 per person/day (4-star & 5-star heritage havelis, private SUV, licensed city guides, Jaisalmer desert camp)
- Grand Royal Palace Tier: $700 - $1,100 per person/day (Taj Lake Palace, Rambagh Palace, Umaid Bhawan Palace, Lake Pichola charter, priority monument entry)
- Ultra-Bespoke Signature: $1,400+ per person/day (Presidential Suites, Aman-i-Khas or SUJAN Jawai tented safaris, Jaipur sunrise balloon, 24/7 concierge)

## Core Commercial Pages
- [Home](${BRAND_FACTS.url}/): Overview of luxury Rajasthan circuits, travel styles, and custom itinerary planning
- [Destinations (${BRAND_FACTS.destinationsCount} Royal Cities & Reserves)](${BRAND_FACTS.url}/destinations): Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore, Pushkar
- [Curated Experiences (${BRAND_FACTS.experiencesCount} Programs)](${BRAND_FACTS.url}/experiences): Heritage palaces, desert safaris, tiger tracking, and wellness retreats
- [Travel Guides Hub](${BRAND_FACTS.url}/guides): Planning costs, seasonal calendars, palace reviews, and country packages
- [Plan Your Journey](${BRAND_FACTS.url}/plan-journey): Request a tailored itinerary and itemized quote in ${BRAND_FACTS.responseWindow}
- [FAQ](${BRAND_FACTS.url}/faq): Booking, customization, seasons, driver logistics, and payment answers

## ${BRAND_FACTS.destinationsCount} Rajasthan Destinations
${destinationBullets}

## ${BRAND_FACTS.experiencesCount} Curated Experiences
${experienceBullets}

## In-Depth Travel Guides & Country Packages
${guideBullets}

## Contact & Operations
- [Dune Explorer Official Website](${BRAND_FACTS.url}/): Bespoke luxury Rajasthan tours and itinerary inquiries
- [Contact Concierge & WhatsApp (${BRAND_FACTS.whatsapp})](${BRAND_FACTS.url}/contact): Jaipur operations desk (${BRAND_FACTS.email} | ${BRAND_FACTS.city}, ${BRAND_FACTS.region}, ${BRAND_FACTS.country})
`
    )
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
