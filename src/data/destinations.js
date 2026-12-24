import { imageManifest } from './imageManifest.js';

export const rajasthanOverview = {
  title: "Rajasthan",
  description: "Rajasthan blends timeless beauty, historic forts, grand palaces, and colorful art. Its famed block prints, tie-and-dye, and Zari embroidery showcase a rich textile heritage, while the Aravalli range frames diverse landscapes-from hill stations to desert realms-offering regal, culturally rich experiences."
};

export const destinationsList = [
  {
    id: 'jaipur',
    name: 'Jaipur',
    subtitle: 'The Pink City',
    heroSubtitle: 'Where every street echoes the architectural brilliance of Rajput Maharajas.',
    duration: '3-4 Days',
    images: imageManifest['jaipur'] || [],
    description: 'The colorful capital city known for its signature pink architecture, bustling bazaars, and the magnificent Amer Fort. Experience the royal legacy of the Rajputs in this cornerstone of the Golden Triangle, offering flagship luxury stays in authentic heritage palaces.',
    highlights: ['Amer Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar'],
    history: [
      'Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur was designed as India\'s first planned city according to the ancient principles of Vastu Shastra. In 1876, the entire city was painted a terracotta pink to welcome the Prince of Wales, a tradition of royal hospitality that endures to this day.',
      'Dune Explorer transforms your Jaipur exploration into an intimate royal encounter. Instead of crowded public tours, we provide licensed royal historians who unlock private royal apartments, arranged after-hours access to astronomical marvels, and curate private jeweler consultations with fifth-generation gemstone masters in the old walled city.'
    ],
    luxuryHotels: [
      {
        name: 'The Rambagh Palace (Taj)',
        tag: 'Former Royal Residence of the Maharaja of Jaipur',
        description: 'Voted among the finest luxury hotels worldwide, this former residence of Maharaja Sawai Man Singh II spans 47 acres of manicured Mughal gardens with peacocks roaming freely and butler-attended royal suites.',
        features: ['Royal Maharaja Suites', 'Peacock Garden High Tea', 'Historic Jharokha Dining', 'Jiva Grande Spa']
      },
      {
        name: 'The Oberoi Rajvilas',
        tag: 'Regal Fortress Resort & Luxury Tented Villas',
        description: 'Built in traditional Rajasthani fort architecture with reflecting pools, torchlit courtyards, and luxury air-conditioned tents featuring handcrafted teak floors and freestanding clawfoot bathtubs.',
        features: ['Private Pool Villas', 'Ancient Shiva Temple inside grounds', 'Ayurvedic Royal Massages', 'Torchlit Courtyard Banquets']
      },
      {
        name: 'Sujan Rajmahal Palace',
        tag: 'Contemporary Royal Heritage Boutique',
        description: 'An exclusive boutique palace hotel designed with bespoke wallpapers, pastel art deco glamour, and private dining rooms favored by international royalty and tastemakers.',
        features: ['51 Shades of Pink Dining', 'Polo Heritage Bar', 'Bespoke Royal Decor', 'Private Garden Terraces']
      }
    ],
    transportation: {
      fleet: 'Private Chauffeur-Driven Mercedes-Benz E-Class or Premium Toyota Innova Crysta',
      chauffeur: 'English-speaking, background-verified royal highway chauffeur dedicated to your party throughout your stay.',
      transfers: 'VIP curbside meet-and-greet at Jaipur International Airport (JAI) or Railway Station with luggage handling and chilled refreshments.',
      comfort: 'Complimentary high-speed in-cabin Wi-Fi, chilled mineral water, regional snack baskets, wet towels, and direct navigation around the historic pink quarter.'
    },
    bespokeLuxury: [
      {
        title: 'Private Access to City Palace Chandra Mahal',
        description: 'Exclusive entry to the restricted private residential quarters of the royal family of Jaipur, led by the palace archivist.'
      },
      {
        title: 'Sunrise Elephant or Jeep Journey up Amber Fort',
        description: 'Ascend the legendary sun-drenched ramparts before public hours, followed by a champagne breakfast overlooking Maota Lake.'
      },
      {
        title: 'Master Artisan Block-Printing & Gemology Soiree',
        description: 'Private hands-on atelier visit with national award-winning block print families and private royal jewelry showcases.'
      },
      {
        title: 'Sunset Cocktails on Nahargarh Fort Ramparts',
        description: 'Reserved terrace seating at dusk as the entire Pink City lights up beneath the dramatic Aravalli ridgeline.'
      }
    ],
    favoritePlaces: [
      'Panna Meena Ka Kund (Geometric Stepwell photography)',
      'Hawa Mahal Wind Palace (Morning light from opposite heritage cafe)',
      'Jantar Mantar Sundial (World\'s largest stone astronomical observatory)',
      'Albert Hall Museum (Illuminated at twilight with thousands of migratory pigeons)'
    ],
    uniqueness: {
      title: 'The World\'s Most Intact Planned Heritage Metropolis',
      description: 'Jaipur is a UNESCO World Heritage City where 300-year-old grid city planning, living royal traditions, astrological science, and colorful gemstone bazaars coexist seamlessly within towering rosy fortifications.'
    },
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Royal Splendor & The Walled City',
        morning: 'VIP airport arrival greeting and private chauffeur transfer to your palace hotel. Traditional floral garland and aarti welcome.',
        afternoon: 'Wander through the City Palace museum and enjoy an exclusive walkthrough of the private Chandra Mahal suites.',
        evening: 'Sunset refreshments across from the facade of Hawa Mahal, followed by a private dinner at the palace gardens.'
      },
      {
        day: 'Day 2',
        title: 'Amber Citadel & Ancient Astronomical Marvels',
        morning: 'Private sunrise ascent to the majestic Amber Fort, exploring the mirror-mosaic Sheesh Mahal and hidden royal tunnels.',
        afternoon: 'Private guided exploration of Jantar Mantar observatory and geometric stepwells of Panna Meena Ka Kund.',
        evening: 'Scenic drive to Nahargarh Fort ramparts for panoramic sunset views over Jaipur, followed by candlelit dining.'
      },
      {
        day: 'Day 3',
        title: 'Artisanal Heritage & Royal Leisure',
        morning: 'Private hands-on textile block-printing workshop in Bagru or Sanganer with master artisans.',
        afternoon: 'Curated shopping in Johari and Bapu Bazaars with a dedicated local guide for textiles, blue pottery, and handcrafted jewels.',
        evening: 'Signature Ayurvedic wellness massage at the palace spa followed by a royal farewell dinner with live sitar music.'
      }
    ]
  },
  {
    id: 'udaipur',
    name: 'Udaipur',
    subtitle: 'The City of Lakes',
    heroSubtitle: 'The pinnacle of romantic luxury, framed by shimmering waters and the Aravalli hills.',
    duration: '3-4 Days',
    images: imageManifest['udaipur'] || [],
    description: 'Often called the Venice of the East, Udaipur is set around a series of pristine lakes and framed by the lush Aravalli hills. Home to the majestic City Palace and the iconic floating Taj Lake Palace, it is the pinnacle of romantic luxury travel in India.',
    highlights: ['Lake Pichola', 'City Palace', 'Jag Mandir', 'Sajjangarh Palace'],
    history: [
      'Founded in 1559 by Maharana Udai Singh II as the romantic new capital of the Mewar Kingdom, Udaipur was strategically nestled amongst the rugged Aravalli hills and interconnected lakes to create an invincible sanctuary of royal culture.',
      'Dune Explorer provides unparalleled private access to Udaipur\'s aquatic and architectural beauty. Our guests cruise Lake Pichola on private royal boats with champagne service, explore secret courtyards inside the monumental City Palace before crowds arrive, and dine on floating palace terraces with personal palace butlers.'
    ],
    luxuryHotels: [
      {
        name: 'Taj Lake Palace',
        tag: 'Floating 18th-Century White Marble Island Palace',
        description: 'An iconic floating vision built in 1746 on Lake Pichola. Accessible only by private boat, it offers legendary hospitality, royal butler service, and unrivaled 360-degree views of the City Palace and lake.',
        features: ['Arrive via Royal Speedboat', 'Rooftop Astrologer & Sitar Recitals', 'Jharokha Lake-View Suites', 'Jiva Spa Boat on Lake Pichola']
      },
      {
        name: 'The Oberoi Udaivilas',
        tag: 'Architectural Masterpiece on the Banks of Lake Pichola',
        description: 'Set across 50 acres of gardens and wildlife sanctuary, featuring domes covered in hand-carved gold leaf, labyrinthine swimming pools wrapping around suites, and royal torchlit fountains.',
        features: ['Premier Rooms with Semi-Private Pool Access', 'Private Dinner on Lake Promenade', 'Peacock Sanctuary Walks', 'Kohinoor Suite with Private Pool']
      },
      {
        name: 'The Leela Palace Udaipur',
        tag: 'Modern Royal Splendor with Waterfront Panorama',
        description: 'Perched directly on the lake edge, offering breath-taking waterfront views, exquisite Sheesh Mahal fine dining under starry skies, and private palace courtyards.',
        features: ['Lake-Facing Heritage Suites', 'Private Candlelit Boat Charters', 'Award-Winning Spa by ESPA', 'Sheesh Mahal Fine Dining']
      }
    ],
    transportation: {
      fleet: 'Private Chauffeur Mercedes-Benz E-Class / Luxury Toyota Innova Crysta & Private Lake Boats',
      chauffeur: 'English-speaking private chauffeur with deep local knowledge of heritage alleys and scenic mountain lookouts.',
      transfers: 'Curbside meet-and-assist at Maharana Pratap Airport (UDR) with direct direct transit to hotel or private boat jetty.',
      comfort: 'Complimentary high-speed in-cabin Wi-Fi, chilled mineral water, cold towel service, and private boat transfers across Lake Pichola.'
    },
    bespokeLuxury: [
      {
        title: 'Private Champagne Sunset Cruise on Lake Pichola',
        description: 'Charter an exclusive royal boat with plush cushions and chilled champagne, gliding past Taj Lake Palace and Jag Mandir at golden hour.'
      },
      {
        title: 'Curator-Led City Palace Private Walkthrough',
        description: 'Walk through private mirrored galleries and courtyards with a historian specialized in Mewar dynasty history.'
      },
      {
        title: 'Dinner at Jagmandir Island Palace Ramparts',
        description: 'Private candlelit dinner on the historic 17th-century island palace where Mughal Emperor Shah Jahan once sought royal refuge.'
      },
      {
        title: 'Private Classical Mewari Dance & Miniature Painting Atelier',
        description: 'Intimate evening performance at Bagore Ki Haveli and masterclass with Udaipur\'s premier miniature court painters.'
      }
    ],
    favoritePlaces: [
      'Ambrai Ghat at Twilight (The most breathtaking view of the illuminated City Palace)',
      'Sajjangarh Monsoon Palace (Perched high above clouds on the Aravalli peaks)',
      'Saheliyon Ki Bari (The historic Courtyard of the Royal Maidens with marble fountains)',
      'Gangaur Ghat (Atmospheric lakeside steps filled with morning prayer rituals)'
    ],
    uniqueness: {
      title: 'The World\'s Only Living Floating White Marble Palace',
      description: 'Nowhere else on earth does a four-acre floating marble palace hover upon a desert mountain lake, reflecting five centuries of unbroken Mewari chivalry and artistic majesty.'
    },
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in the Venice of the East & Lake Pichola',
        morning: 'Airport arrival, luxury private chauffeur transfer to Lake Pichola jetty, and private boat transfer to your palace resort.',
        afternoon: 'Settle into your lake-view suite and relax by the marble pools with views of the Aravalli mountain backdrop.',
        evening: 'Private sunset champagne cruise around Lake Pichola, followed by waterfront candlelit dining at Sheesh Mahal.'
      },
      {
        day: 'Day 2',
        title: 'The City Palace Complex & Royal Island Palaces',
        morning: 'Curator-guided exploration of the colossal Udaipur City Palace, marveling at the Crystal Gallery and Mor Chowk peacock mosaics.',
        afternoon: 'Private boat excursion to Jag Mandir island palace for leisure and royal high tea amidst historic marble pavilions.',
        evening: 'Drive up to the Monsoon Palace (Sajjangarh) to witness a sunset over the lakes, followed by a private lakeside banquet.'
      },
      {
        day: 'Day 3',
        title: 'Artisanal Miniature Painting & Historic Gardens',
        morning: 'Stroll through the marble elephant fountains of Saheliyon Ki Bari, followed by a private miniature painting workshop.',
        afternoon: 'Wander through the antique jewelry and silver markets of the old city with your private chauffeur on standby.',
        evening: 'Farewell royal Mewari feast accompanied by private live musicians in a torchlit palace courtyard.'
      }
    ]
  },
  {
    id: 'jodhpur',
    name: 'Jodhpur',
    subtitle: 'The Blue City',
    heroSubtitle: 'Dominating the desert horizon with the unbreached ramparts of Mehrangarh.',
    duration: '2-3 Days',
    images: imageManifest['jodhpur'] || [],
    description: 'Guarded by the imposing Mehrangarh Fort, Jodhpur presents a stunning sea of blue houses stretching out to the horizon. It offers a rugged, authentic luxury experience featuring boutique heritage hotels and spectacular desert vistas.',
    highlights: ['Mehrangarh Fort', 'Umaid Bhawan Palace', 'Jaswant Thada', 'Clock Tower'],
    history: [
      'Founded in 1459 by Rao Jodha, Jodhpur served as the warlord capital of the Marwar Kingdom. Perched atop a sheer 400-foot cliff, Mehrangarh Fort remains one of the largest and most magnificent fortifications in Asia, celebrated by Rudyard Kipling as "the work of giants."',
      'With Dune Explorer, you experience Jodhpur from royal heights. We secure private access to the Maharaja\'s personal vintage car collection at Umaid Bhawan, host private sundowners overlooking the blue-washed brahmin rooftops, and take you into Bishnoi tribal sanctuaries for wildlife encounters.'
    ],
    luxuryHotels: [
      {
        name: 'Umaid Bhawan Palace (Taj)',
        tag: 'One of the World\'s Largest Private Royal Residences',
        description: 'Built between 1928 and 1943 by Maharaja Umaid Singh, this golden-yellow sandstone art deco palace is still home to the Maharaja of Jodhpur, offering unmatched royal splendor and subterranean zodiac pools.',
        features: ['Historic Royal Art Deco Suites', 'Subterranean Zodiac Swimming Pool', 'Maharaja\'s Vintage Car Collection', 'Royal Butler Service']
      },
      {
        name: 'RAAS Jodhpur',
        tag: 'Boutique Luxury Haveli under Mehrangarh Ramparts',
        description: 'Jodhpur\'s first boutique hotel, seamlessly merging an 18th-century Rajput haveli with sleek contemporary red-sandstone architecture directly beneath the illuminated cliffs of Mehrangarh Fort.',
        features: ['Unobstructed Views of Mehrangarh Fort', 'Heated Outdoor Swimming Pool', 'Darikhana Rooftop Dining', 'Spa with Organic Forest Essentials']
      },
      {
        name: 'Mihir Garh',
        tag: 'The Fort of the Sun in the Thar Wilderness',
        description: 'Located in the desert wilderness outside Jodhpur, Mihir Garh was named the "Most Extraordinary Hotel in the World," featuring private plunge pools, equestrian safaris on Marwari horses, and desert tranquility.',
        features: ['Individually Crafted Desert Suites', 'Private Plunge Pools & Courtyards', 'Purebred Marwari Horse Safaris', 'Royal Desert Picnics']
      }
    ],
    transportation: {
      fleet: 'Private Chauffeur Mercedes-Benz / Luxury Toyota Innova Crysta & Open 4x4 Vintage Jeeps',
      chauffeur: 'Expert local royal chauffeur fluent in highway navigation and narrow blue city routes.',
      transfers: 'VIP pickup at Jodhpur Airport (JDH) or Railway Station with luggage porterage and escort.',
      comfort: 'Complimentary high-speed in-cabin Wi-Fi, refreshments, cold towels, and direct transit between fort, palaces, and desert.'
    },
    bespokeLuxury: [
      {
        title: 'VIP Access to Mehrangarh Fort with Royal Historian',
        description: 'Private guided walkthrough of the royal palanquins, weaponry, and gilded cradles before public opening hours.'
      },
      {
        title: 'Private Champagne Sundowner overlooking the Blue City',
        description: 'Exclusive rooftop terrace access with panoramic views of the indigo-hued houses and glowing fort walls.'
      },
      {
        title: 'Bishnoi Village & Blackbuck Conservation Safari',
        description: 'Private open-top 4x4 expedition to the sacred lands of the Bishnoi community, spotting wild Blackbuck and desert antelopes.'
      },
      {
        title: 'Private Vintage Car Museum Walk with Royal Chauffeur',
        description: 'Admire custom Rolls-Royces, Bentleys, and Cadillacs collected by the royal family of Marwar.'
      }
    ],
    favoritePlaces: [
      'Jaswant Thada (The milky white marble cenotaph glowing in morning light)',
      'Navchowkiya Blue Alleys (colorful photo walks through indigo-tinted houses)',
      'Toorji Ka Jhalra (Restored 18th-century stepwell surrounded by artisan cafes)',
      'Sardar Market Clock Tower (colorful spices, handicrafts, and royal textiles)'
    ],
    uniqueness: {
      title: 'The Unconquered Fortress of the Blue Kingdom',
      description: 'Mehrangarh Fort has never been taken by siege; beneath its towering cliffs, an entire city painted in celestial indigo blue creates one of the most striking visual spectacles on planet Earth.'
    },
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in the Sun City & Umaid Bhawan Palace',
        morning: 'Airport arrival, private luxury chauffeur greeting, and transfer to your palace hotel.',
        afternoon: 'Private walkthrough of Umaid Bhawan Palace museum and the Maharaja\'s personal vintage car garage.',
        evening: 'Rooftop cocktail reception at RAAS overlooking the dramatic illuminated cliffs of Mehrangarh Fort.'
      },
      {
        day: 'Day 2',
        title: 'Mehrangarh Citadel & The Blue City Walk',
        morning: 'Early morning VIP access to Mehrangarh Fort with our resident royal storyteller. Marvel at the Sheesh Mahal and Daulat Khana.',
        afternoon: 'Visit the delicate white marble Jaswant Thada, followed by a stepwell luncheon at Toorji Ka Jhalra.',
        evening: 'Guided walking photo-tour through the historic Navchowkiya blue alleys, meeting local artisans and sweetmakers.'
      },
      {
        day: 'Day 3',
        title: 'Wild Bishnoi Expedition & Desert Departure',
        morning: 'Private 4x4 open safari into the countryside to observe Bishnoi village eco-traditions, potters, and wild Blackbucks.',
        afternoon: 'Leisurely lunch at an oasis retreat followed by curated shopping for spices, handcrafted rugs, and embroidered juttis.',
        evening: 'Private chauffeur transfer to Jodhpur Airport or onward journey to Jaisalmer or Udaipur.'
      }
    ]
  },
  {
    id: 'jaisalmer',
    name: 'Jaisalmer',
    subtitle: 'The Golden City',
    heroSubtitle: 'Rising like a golden mirage from the heart of the Great Thar Desert.',
    duration: '2-3 Days',
    images: imageManifest['jaisalmer'] || [],
    description: 'Rising from the heart of the Thar Desert like a golden mirage, Jaisalmer features a 12th-century living Golden Fort, ornate Patwon Ki Haveli sandstone facades, and serene Gadisar Lake before opening into private Bherwa and Khuri desert camps.',
    highlights: ['Jaisalmer Fort', 'Sam Sand Dunes', 'Patwon Ki Haveli', 'Gadisar Lake'],
    history: [
      'Founded in 1156 AD by the Rajput ruler Rawal Jaisal, Jaisalmer grew rich as a key caravan oasis along the historic Silk Road. Its golden yellow Jurassic sandstone walls earned it the title of the Golden City, housing the world\'s only surviving living medieval fort where families still reside inside.',
      'Dune Explorer delivers an authentic, ultra-exclusive desert experience. We bypass the commercial tourist camps, bringing you to secluded private dune setups with handwoven carpets, personal camel grooms, gourmet candlelight multi-course dining, and private performances by generational Kalbelia and Manganiyar musicians under a canopy of millions of desert stars.'
    ],
    luxuryHotels: [
      {
        name: 'Suryagarh Jaisalmer',
        tag: 'Boutique Fortress of Extravagant Desert Luxury',
        description: 'A newly constructed sandstone citadel recreating the grandeur of ancient Rajput forts, featuring indoor heated swimming pools, peacocks, camel expeditions, and flagship spa pampering.',
        features: ['Thar Desert Haveli Suites', 'Rait Desert Spa Treatments', 'Breakfast with Peacocks', 'Halwai Breakfast Tradition']
      },
      {
        name: 'The Serai (SUJÁN)',
        tag: 'Relais & Châteaux Luxury Tented Desert Oasis',
        description: 'An oasis of 21 ultra-luxury canvas suites spread across 100 private acres of desert scrub. Features private plunge pools, organic gourmet dining under the stars, and personalized desert safaris.',
        features: ['Private Plunge Pool Tents', 'Relais & Châteaux Culinary Excellence', 'Private Dune Sunset Setups', 'SUJÁN Signature Desert Spa']
      },
      {
        name: 'Jaisalmer Marriott Resort & Spa',
        tag: 'Contemporary Sandstone Elegance',
        description: 'Blending contemporary amenities with royal sandstone architecture, overlooking the Golden Fort with tranquil courtyards and heated swimming facilities.',
        features: ['Fort-Facing Balcony Rooms', 'Quan Spa Desert Therapies', 'Rooftop Dune View Dining', 'Expansive Courtyard Gardens']
      }
    ],
    transportation: {
      fleet: 'Private Chauffeur 4x4 Toyota Fortuner / Toyota Innova Crysta & Open 4x4 Dune Jeeps',
      chauffeur: 'Experienced desert highway driver skilled in sand trail navigation and long-distance desert road safety.',
      transfers: 'VIP pickup at Jaisalmer Airport (JSA) or Railway Station with escort directly to hotel or desert camp.',
      comfort: 'Complimentary high-speed in-cabin Wi-Fi, refreshments, chilled towels, and dedicated desert support crew.'
    },
    bespokeLuxury: [
      {
        title: 'Secluded Private Sand Dunes High Tea & Sundowner',
        description: 'Private desert setup away from tourist crowds with bolster cushions, copper samovars, and champagne at sunset.'
      },
      {
        title: 'Private Walk through the Living Golden Fort',
        description: 'Explore the 12th-century living ramparts, private Jain temple libraries, and royal palace with a fort-born historian.'
      },
      {
        title: 'Private Stargazing & Manganiyar Folk Music Night',
        description: 'Listen to haunting desert folk poetry by master Manganiyar vocalists around a private desert fire under crystal-clear night skies.'
      },
      {
        title: 'Sunrise Rowboat Experience at Gadisar Lake',
        description: 'Glide peacefully across the sacred desert reservoir as morning sunbeams turn the sandstone carved pavilions pure gold.'
      }
    ],
    favoritePlaces: [
      'Patwon Ki Haveli (The five-haveli cluster with lace-like sandstone jharokhas)',
      'Sam Sand Dunes (Rolling golden sand dunes during magic hour)',
      'Kuldhara Abandoned Village (The mysterious ghost town left overnight by Paliwal Brahmins)',
      'Bada Bagh Cenotaphs (Golden sandstone royal cenotaphs glowing against desert sunsets)'
    ],
    uniqueness: {
      title: 'The World\'s Only Living Medieval Sandstone Fortress',
      description: 'Sonar Qila (The Golden Fort) is home to over 4,000 residents living within 800-year-old bastions constructed entirely without mortar, interlocking through stone masonry alone.'
    },
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in the Desert Realm & Gadisar Lake',
        morning: 'Chauffeur pickup at airport or scenic drive from Jodhpur. Traditional welcoming ritual at your desert fortress hotel.',
        afternoon: 'Private walking tour of the stone-carved Patwon Ki Haveli and Salim Singh Ki Haveli.',
        evening: 'Sunset boat ride on Gadisar Lake beneath the stone Tillon Ki Pol archway, followed by a royal Rajasthani thali dinner.'
      },
      {
        day: 'Day 2',
        title: 'The Golden Living Citadel & Sunset Dune Safari',
        morning: 'Explore the living Jaisalmer Fort with our local historian, discovering ancient 15th-century Jain temples with intricate marble carvings.',
        afternoon: 'Scenic drive to the mysterious ruins of Kuldhara and royal cenotaphs at Bada Bagh.',
        evening: 'Private 4x4 jeep & camel safari into secluded desert dunes. Private sundowner, live folk performance, and dinner under the stars.'
      },
      {
        day: 'Day 3',
        title: 'Desert Tranquility & Royal Farewell',
        morning: 'Sunrise breakfast in the dunes or palace terrace. Morning wellness therapy at the desert spa.',
        afternoon: 'Browse local markets for hand-woven camel wool carpets, yellow sandstone souvenirs, and desert antiques.',
        evening: 'Private chauffeur transfer for onward travel or scheduled departure flight.'
      }
    ]
  },
  {
    id: 'ranthambore',
    name: 'Ranthambore',
    subtitle: 'The Wild Frontier',
    heroSubtitle: 'Where wild Royal Bengal Tigers rule amidst 10th-century jungle fort ruins.',
    duration: '2-3 Days',
    images: imageManifest['ranthambore'] || [],
    description: 'Once the private hunting ground of the Maharajas, Ranthambore National Park is now one of the best places in the world to spot majestic Bengal tigers in the wild. Experience the thrill of the jungle while staying in high-end luxury tented camps.',
    highlights: ['Tiger Safari', 'Ranthambore Fort', 'Padam Talao', 'Trinetra Ganesh Temple'],
    history: [
      'Originally the private royal game preserve of the Maharajas of Jaipur, Ranthambore was declared a wildlife sanctuary in 1955 and later became a premier Project Tiger reserve in 1973. Crowning the park is the 10th-century UNESCO World Heritage Ranthambore Fort, where ancient temples and cenotaphs overlook the forest below.',
      'Dune Explorer organizes exclusive private safaris in custom open-top 4x4 Maruti Gypsys accompanied by veteran master trackers and naturalists. With our intimate knowledge of tiger zones and movement corridors, our guests enjoy flagship wildlife viewing with maximum comfort and safety.'
    ],
    luxuryHotels: [
      {
        name: 'SUJÁN The Sher Bagh',
        tag: 'Pioneering Luxury Tented Safari Camp',
        description: 'An intimate Relais & Châteaux luxury camp inspired by 1920s safari expeditions. Features hand-stitched tents with bespoke brass and rosewood furniture, private campfires, and legendary jungle dining.',
        features: ['Royal Luxury Tents with Jacuzzi', 'Private Campfire & Bush Dining', 'Relais & Châteaux Farm-to-Table Cuisine', 'Expert Naturalist Briefings']
      },
      {
        name: 'The Oberoi Vanyavilas Wildlife Resort',
        tag: 'India\'s Premier Luxury Jungle Resort',
        description: 'Set on 20 acres of landscaped gardens with private luxury tents featuring four-poster beds, freestanding clawfoot tubs, private walled gardens, and observation towers.',
        features: ['Luxury Tents with Private Walled Gardens', 'Observation Tower for Stargazing', 'Elephant Feeding Walks', 'Ayurvedic Jungle Spa']
      },
      {
        name: 'Aman-i-Khás',
        tag: 'Ultra-Exclusive Wilderness Encampment',
        description: 'A secluded sanctuary of just 10 Mughal-style air-conditioned tents designed by Jean-Michel Gathy on the threshold of Ranthambore National Park, offering supreme privacy and dedicated personal batmen.',
        features: ['Private Personal Batman Service', 'Mughal Stepped Pool (Baori)', 'Nightly Outdoor Firepit Gatherings', 'Organic Kitchen Garden Dining']
      }
    ],
    transportation: {
      fleet: 'Private Highway Chauffeur Luxury Sedan/SUV & Private Open-Top 4x4 Safari Gypsys',
      chauffeur: 'Experienced driver for highway transfers from Jaipur (approx. 3.5 hrs) and licensed park forest drivers for game drives.',
      transfers: 'Door-to-door transfer from Jaipur International Airport or Sawai Madhopur Railway Station directly to your jungle camp.',
      comfort: 'Dust scarves, optical binoculars, blankets for chilly morning safaris, and chilled in-vehicle refreshments.'
    },
    bespokeLuxury: [
      {
        title: 'Private 4x4 Safari Gypsys in Prime Tiger Zones',
        description: 'Dedicated private Gypsy bookings in Zones 1 to 5 with top-tier wildlife naturalists and veteran tiger trackers.'
      },
      {
        title: 'Private Exploration of 10th-Century Ranthambore Fort',
        description: 'Guided expedition to the UNESCO fortress ramparts overlooking Padam Talao lake and the entire jungle canopy.'
      },
      {
        title: 'Torchlit Forest Dining Under Banyan Trees',
        description: 'Gourmet bush dinner served under ancient trees lit by hurricane lamps with the distant sounds of the jungle.'
      },
      {
        title: 'Wildlife Photography Masterclass',
        description: 'One-on-one camera guidance and field positioning to capture award-worthy wildlife and bird portraits.'
      }
    ],
    favoritePlaces: [
      'Padam Talao (The lake where tigers hunt deer amidst floating water lilies)',
      'Ranthambore Fort (UNESCO World Heritage citadel rising 700 feet above the forest)',
      'Rajbagh Ruins (Ancient stone archways where tigers frequently rest)',
      'Trinetra Ganesh Temple (Ancient 3-eyed Lord Ganesha shrine inside the fort)'
    ],
    uniqueness: {
      title: 'The World\'s Only Park Where Tigers Prowl Ancient Fortresses',
      description: 'Ranthambore is the only habitat on earth where wild Bengal tigers walk beneath 1,000-year-old crumbling Rajput palaces, cenotaphs, and temple gateways in broad daylight.'
    },
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival into the Wilderness & Jungle Welcome',
        morning: 'Private chauffeur pickup from Jaipur or Sawai Madhopur, scenic drive to your luxury tented resort.',
        afternoon: 'Settle into your canvas suite. Orientation briefing with your private wildlife naturalist over lunch.',
        evening: 'Afternoon game drive into the national park. Evening campfire drinks and storytelling with veteran forest guides.'
      },
      {
        day: 'Day 2',
        title: 'Dual Safari Expeditions & The Royal Citadel',
        morning: 'Pre-dawn tea and private sunrise 4x4 safari tracking tigers, leopards, sloth bears, and spotted deer.',
        afternoon: 'Midday relaxation at the pool and spa, followed by a guided historical visit up into Ranthambore Fort.',
        evening: 'Second afternoon safari drive into tiger territory, followed by an intimate candlelit bush dinner.'
      },
      {
        day: 'Day 3',
        title: 'Final Morning Safari & Scenic Departure',
        morning: 'Final morning game drive catching morning golden hour photography along the park lakes.',
        afternoon: 'Gourmet brunch at the resort before private chauffeur transfer to Jaipur or on to your next royal destination.'
      }
    ]
  },
  {
    id: 'pushkar',
    name: 'Pushkar',
    subtitle: 'The Spiritual Oasis',
    heroSubtitle: 'A sacred desert lake town of 500 temples, royal ghats, and mystic serenity.',
    duration: '2 Days',
    images: imageManifest['pushkar'] || [],
    description: 'A sacred oasis built around Pushkar Lake and its 52 ghats, home to one of India\'s finest Brahma temples and host to the annual Pushkar Camel Fair (November 17 to November 24, 2026 on Kartik Purnima; expected November 6 to November 14, 2027).',
    highlights: ['Pushkar Lake', 'Brahma Temple', 'Pushkar Camel Fair', 'Savitri Temple'],
    history: [
      'According to Hindu mythology, Lord Brahma, the creator of the universe, dropped a sacred lotus flower from the heavens; where the petals fell, the sacred Pushkar Lake was formed. Pushkar is one of the oldest existing towns in India and home to one of the world\'s very few consecrated temples dedicated to Lord Brahma.',
      'Dune Explorer reveals the refined, peaceful, and poetic side of Pushkar. We arrange private royal priest (purohit) blessing ceremonies by the sacred waters, sunset camel rides into pristine rural rose valleys, and boutique heritage stays away from the crowded pilgrim thoroughfares.'
    ],
    luxuryHotels: [
      {
        name: 'The Westin Pushkar Resort & Spa',
        tag: 'Serene Luxury Retreat in the Aravalli Foothills',
        description: 'Surrounded by the dramatic Aravalli mountains, offering sprawling private luxury pool villas, wellness centers, and serene sunset lounges just minutes from the sacred lake.',
        features: ['Private Plunge Pool Royal Villas', 'Heavenly Spa by Westin', 'Scenic Mountain Views', 'Organic Greenhouse Dining']
      },
      {
        name: 'The Pushkar Bagh',
        tag: 'Heritage Resort & Royal Tent Haven',
        description: 'Recreating the atmosphere of royal desert caravan encampments, featuring luxury Swiss tents, folk cultural evenings, and desert camel safaris.',
        features: ['Royal Heritage Sandstone Cottages', 'Kalbelia Dance Evenings', 'Rose Valley Camel Treks', 'Open-Air Traditional Dining']
      },
      {
        name: 'Ananta Spa & Resort Pushkar',
        tag: 'Balinese-Inspired Tranquility in the Desert',
        description: 'Spread over acres of lush greenery against the Aravalli backdrop, featuring open-to-sky bathrooms, individual cottages, and extensive wellness treatments.',
        features: ['Contemporary Luxury Cottages', 'Open-Air Rain Showers', 'Ayurvedic Healing Center', 'Expansive Swimming Pools']
      }
    ],
    transportation: {
      fleet: 'Private Chauffeur-Driven Mercedes-Benz / Luxury Toyota Innova Crysta',
      chauffeur: 'Experienced private royal highway chauffeur for direct transfers from Jaipur (approx. 2.5 hrs) or Jodhpur.',
      transfers: 'Direct pickup from Ajmer Railway Station (AJM) or Jaipur International Airport with door-to-door escort.',
      comfort: 'Complimentary high-speed in-cabin Wi-Fi, chilled mineral water, regional rose water refreshments, and baggage service.'
    },
    bespokeLuxury: [
      {
        title: 'Private Vedic Aarti & Blessing at Brahma Ghat',
        description: 'Experience an exclusive sunset prayer ritual on a private terrace above the 52 sacred lake ghats led by a senior Vedic scholar.'
      },
      {
        title: 'Ropeway Ascent to Savitri Devi Temple at Sunrise',
        description: 'Private morning cable car ride to Ratnagiri Hill for 360-degree views of Pushkar Lake, temples, and the Thar Desert.'
      },
      {
        title: 'Organic Rose Farming & Perfume Distillation Tour',
        description: 'Visit the world-famous Pushkar damask rose fields and discover how natural pure rose water and Gulab attar are distilled.'
      },
      {
        title: 'Pushkar Camel Fair Privately Guided Access (Nov 17-24, 2026 / Nov 6-14, 2027)',
        description: 'Visit during the Kartik Purnima lunar festival with private morning camel market walks, tranquil villa sanctuary off the festival grounds, and private ghats seating.'
      },
      {
        title: 'Sunset Camel Safari Across Untouched Rural Dunes',
        description: 'Gentle desert trek into quiet sand dunes with private tea setups away from festival crowds.'
      }
    ],
    favoritePlaces: [
      'Pushkar Holy Lake (52 bathing ghats reflecting whitewashed temples and sunset skies)',
      'Jagatpita Brahma Mandir (The 14th-century temple dedicated to the Creator)',
      'Savitri Temple (Perched high on the Ratnagiri hilltop with sunset panoramas)',
      'Pushkar Old Bazaar (Renowned for silver jewelry, camel leather crafts, and rose attars)'
    ],
    uniqueness: {
      title: 'The World\'s Most Sacred Temple to Lord Brahma',
      description: 'While thousands of temples honor other deities, Pushkar holds the primary and most revered temple to the Creator of the Universe, set around a timeless desert lake.'
    },
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in the Sacred Valley & Lake Sunset',
        morning: 'Scenic chauffeur drive from Jaipur or Ajmer, passing through the Nag Pahar mountain pass into Pushkar.',
        afternoon: 'Check in to your private villa resort, enjoy a refreshing dip in your plunge pool, and relax.',
        evening: 'Sunset walking tour of Pushkar Lake ghats. Attend the evening Maha Aarti with ringing bells and floating oil lamps.'
      },
      {
        day: 'Day 2',
        title: 'Brahma Temple, Rose Valleys & Desert Departure',
        morning: 'Early morning ropeway ascent to Savitri Hill for sunrise over the desert, followed by VIP entry to the Brahma Temple.',
        afternoon: 'Explore the fragrant Pushkar rose plantations and discover traditional rose oil distillation ateliers.',
        evening: 'Scenic camel trek into the rural sand dunes for sunset refreshments, followed by private chauffeur transfer to your next city.'
      }
    ]
  }
];
