import { imageManifest } from './imageManifest.js';

export const experiencesData = [
  {
    id: 1,
    slug: 'royal-jaipur-forts-palaces',
    title: 'Royal Jaipur',
    subtitle: 'Where every street echoes the legacy of kings and queens.',
    type: 'Heritage & Culture',
    duration: '3 Days',
    images: imageManifest['experiences/royal-jaipur'] || imageManifest['jaipur'],
    heroImage: (imageManifest['experiences/royal-jaipur'] || [])[0] || '/images/experiences/royal-jaipur/jaipur-architecture.jpg',
    paragraphs: [
      'Discover the Pink City of Jaipur, where forts, palaces, bazaars, and living craft traditions sit side by side. Walk through Amber Fort, admire Hawa Mahal, tour the City Palace courtyards, inspect the astronomical instruments at Jantar Mantar, and pause beside Jal Mahal.',
      'Beyond its landmarks, Jaipur invites you to experience its soul through bustling markets, traditional crafts, authentic Rajasthani cuisine, heritage walks, and unforgettable cultural encounters.'
    ],
    mustExperience: [
      'Amber Fort',
      'Hawa Mahal',
      'City Palace',
      'Jantar Mantar (UNESCO World Heritage Site)',
      'Jal Mahal',
      'Albert Hall Museum',
      'Panna Meena Ka Kund',
      'Johari Bazaar & Bapu Bazaar',
      'Nahargarh Fort (Sunset Views)',
      'Authentic Rajasthani Dining & Cultural Performances'
    ],
    closingLine: 'Experience Jaipur not just as a destination, but as a journey through India\'s royal heritage.'
  },
  {
    id: 2,
    slug: 'jaisalmer-desert-safari',
    title: 'Jaisalmer Desert Safari',
    subtitle: 'Experience the thrill of the Golden Desert in Jaisalmer.',
    location: 'Jaisalmer, Rajasthan',
    type: 'Adventure',
    duration: '2 Days',
    images: imageManifest['experiences/jaisalmer-safari'] || imageManifest['jaisalmer'] || ['/images/jaisalmer-dunes.jpg'],
    heroImage: (imageManifest['experiences/jaisalmer-safari'] || [])[0] || '/images/experiences/jaisalmer-safari/jaisalmer-golden-dunes.jpg',
    paragraphs: [
      'Venture into the heart of the Thar Desert, where endless golden sand dunes, breathtaking sunsets, and timeless traditions create an adventure unlike any other. Jaisalmer offers the perfect blend of excitement, luxury, and authentic desert culture, making it one of India\'s most unforgettable destinations.',
      'Ride across the rolling dunes on a camel safari or an exhilarating 4×4 jeep safari, witness spectacular sunsets over the desert horizon, and spend an enchanting evening at a luxury desert camp. Enjoy traditional Rajasthani folk music, Kalbelia dance performances, authentic local cuisine, and a peaceful night beneath a sky illuminated by countless stars.',
      'Whether you\'re seeking adventure, photography, or a tranquil escape into nature, the Jaisalmer Desert promises experiences that stay with you forever.'
    ],
    mustExperience: [
      'Camel Safari across the Sam Sand Dunes',
      'Thrilling 4×4 Jeep Desert Safari',
      'Sunset on the Golden Dunes',
      'Luxury Desert Camp Stay',
      'Folk Music & Kalbelia Dance Performances',
      'Traditional Rajasthani Dinner',
      'Stargazing Under the Desert Sky',
      'Sunrise Over the Thar Desert',
      'Explore the Golden Jaisalmer Fort (UNESCO World Heritage Site)',
      'Visit Patwon Ki Haveli & Gadisar Lake'
    ],
    closingLine: 'From golden dunes to unforgettable nights beneath the stars, every desert adventure with Dune Explorer is crafted to inspire, excite, and create memories that last a lifetime.'
  },
  {
    id: 3,
    slug: 'udaipur-luxury-wellness',
    title: 'Udaipur Luxury & Wellness',
    subtitle: 'Experience royal living amidst the timeless beauty of Udaipur.',
    type: 'Luxury & Wellness',
    duration: '4 Days',
    images: imageManifest['experiences/udaipur-luxury'] || imageManifest['udaipur'],
    heroImage: (imageManifest['experiences/udaipur-luxury'] || [])[0] || '/images/experiences/udaipur-luxury/udaipur-lake-pichola.jpg',
    paragraphs: [
      'Escape to Udaipur, where lakeside palaces and quiet Aravalli hills come together in a peaceful heritage retreat. Known as the City of Lakes, Udaipur pairs royal architecture with lakeside dining and unhurried days.',
      'Stay in magnificent palace hotels overlooking the shimmering waters of Lake Pichola, wake up to breathtaking views, and enjoy personalized hospitality inspired by Rajasthan\'s royal traditions. Unwind with rejuvenating spa therapies, private lakeside dining, sunset boat cruises, and leisurely walks through grand courtyards and beautifully landscaped gardens.',
      'Whether you\'re celebrating a honeymoon, a special occasion, or simply looking to escape the ordinary, Udaipur promises an experience where every moment is crafted with elegance and care.'
    ],
    mustExperience: [
      'Stay at a Luxury Heritage Palace Hotel',
      'Private Boat Cruise on Lake Pichola',
      'Sunset at the City Palace',
      'Fine Dining with Lake Views',
      'Luxury Spa & Wellness Therapies',
      'Explore the City Palace & Crystal Gallery',
      'Visit Jag Mandir & Jagdish Temple',
      'Stroll through Saheliyon Ki Bari',
      'Discover Local Art & Miniature Painting Studios',
      'Rooftop Dining with Panoramic Lake Views'
    ],
    closingLine: 'From regal palace stays to moments of complete tranquility, Udaipur offers a luxurious escape where every experience reflects the grace and grandeur of Rajasthan.'
  },
  {
    id: 4,
    slug: 'thar-desert-adventures',
    link: '/styles/desert',
    title: 'Desert Adventures',
    subtitle: 'Experience the magic of the Thar Desert beneath endless golden skies.',
    type: 'Thar Desert Safari',
    duration: '3-5 Days',
    images: imageManifest['experiences/desert-adventures'] || [
      '/images/experiences/desert-adventures/desert-dunes-sunset.jpg',
      '/images/experiences/desert-adventures/desert-camp-luxury.jpg',
      '/images/experiences/desert-adventures/desert-stars-evening.jpg'
    ],
    heroImage: (imageManifest['experiences/desert-adventures'] || [])[0] || '/images/experiences/desert-adventures/desert-dunes-sunset.jpg',
    paragraphs: [
      'Embark on an unforgettable journey into the heart of Rajasthan\'s majestic Thar Desert, where rolling sand dunes, breathtaking sunsets, and timeless traditions create an experience unlike any other. From exhilarating camel safaris across the golden dunes to thrilling 4×4 desert excursions, every adventure is designed to immerse you in the region\'s natural beauty and rich cultural heritage.',
      'As the sun sets, unwind at a luxury desert camp with warm hospitality, traditional Rajasthani cuisine, and acoustic folk music under clear desert skies. Wake up to desert silence and watch sunrise illuminate the dunes.',
      'At Dune Explorer, our desert experiences combine adventure, luxury, and authentic local culture, creating moments that stay with you long after your journey ends.'
    ],
    mustExperience: [
      'Sunset Camel Safari across Golden Dunes',
      'Thrilling 4×4 Jeep Dune Bashing',
      'Luxury Swiss Tented Camp Stay',
      'Kalbelia Folk Dance & Musical Evening',
      'Stargazing in Remote Thar Clear Skies',
      'Sunrise Dunes Breakfast & Chhatri Visits'
    ],
    closingLine: 'From golden dunes to star-filled nights, every desert adventure is a story waiting to be lived.'
  },
  {
    id: 5,
    slug: 'ranthambore-wildlife-safari',
    link: '/styles/wildlife',
    title: 'Wildlife & Safari',
    subtitle: 'Embark on unforgettable safaris through India\'s most spectacular wilderness.',
    type: 'Wildlife Expedition',
    duration: '3-4 Days',
    images: imageManifest['experiences/wildlife-safari'] || [
      '/images/experiences/wildlife-safari/ranthambore-bengal-tiger.jpg',
      '/images/experiences/wildlife-safari/tiger-water-safari.jpg',
      '/images/experiences/wildlife-safari/safari-wilderness.jpg',
      '/images/experiences/wildlife-safari/ranthambore-forest.jpg'
    ],
    heroImage: (imageManifest['experiences/wildlife-safari'] || [])[0] || '/images/experiences/wildlife-safari/ranthambore-bengal-tiger.jpg',
    paragraphs: [
      'Discover the wild side of India with carefully curated wildlife experiences that bring you closer to nature in its purest form. From tracking the majestic Royal Bengal Tiger in Ranthambore National Park to witnessing the elusive leopards of Jawai roaming freely among dramatic granite hills, every safari offers a unique blend of adventure, luxury, and conservation.',
      'Travel with experienced naturalists and expert guides who explain India\'s ecosystems and wildlife behaviour. Beyond the big cats, look out for sloth bears, crocodiles, deer, antelope, and diverse birdlife in their natural habitats.',
      'Complement your safari with luxury jungle lodges, breathtaking sunrise and sunset game drives, nature walks, birdwatching, and authentic encounters with local communities living in harmony with wildlife.'
    ],
    mustExperience: [
      'Royal Bengal Tiger Safari in Ranthambore',
      'Leopard Tracking Expeditions in Jawai',
      'Private 4×4 Open Gypsy Game Drives',
      'Luxury Forest Lodge & Canopy Dining',
      'Expert Naturalist Wildlife Tracking',
      'Birdwatching at Keoladeo Ghana Sanctuary'
    ],
    closingLine: 'Where every game drive tells a new story, and every encounter becomes an unforgettable adventure.'
  },
  {
    id: 6,
    slug: 'rajasthan-heritage-palaces',
    link: '/styles/heritage',
    title: 'Heritage & Palaces',
    subtitle: 'Explore majestic forts, royal palaces, and timeless legacies.',
    type: 'Royal Heritage',
    duration: '5-7 Days',
    images: imageManifest['experiences/heritage-palaces'] || [
      '/images/experiences/heritage-palaces/mehrangarh-fort.jpg',
      '/images/experiences/heritage-palaces/jaipur-palace-grandeur.jpg',
      '/images/experiences/heritage-palaces/udaipur-city-palace.jpg'
    ],
    heroImage: (imageManifest['experiences/heritage-palaces'] || [])[0] || '/images/experiences/heritage-palaces/mehrangarh-fort.jpg',
    paragraphs: [
      'Step into a world where every fort, palace, and ancient street tells a story of courage, royalty, and remarkable craftsmanship. Our heritage tours are thoughtfully curated to showcase India\'s rich architectural wonders and centuries-old traditions, offering an immersive journey through its glorious past.',
      'Walk through the magnificent Amber Fort, admire the grandeur of Mehrangarh Fort, experience the regal elegance of Udaipur\'s City Palace, marvel at the iconic Taj Mahal, and uncover the hidden treasures of ancient havelis, temples, and historic towns.',
      'At Dune Explorer, heritage tours go beyond monument stops by combining regional history, architecture, and courtly hospitality into an unhurried private route.'
    ],
    mustExperience: [
      'Private Amber & Mehrangarh Fort Access',
      'Guided Royal City Palace Tours',
      'Historic Shekhawati Painted Havelis',
      'Evening Sound & Light Fort Shows',
      'Heritage Royal Dinner with Storytellers',
      'Traditional Blue Pottery & Block Print Walks'
    ],
    closingLine: 'Immerse yourself in Rajasthan\'s glorious history with exclusive access and curated storytelling.'
  },
  {
    id: 7,
    slug: 'rajasthan-luxury-escapes',
    link: '/styles/luxury',
    title: 'Luxury Escapes',
    subtitle: 'Curated premium stays and exclusive personalized experiences.',
    type: 'Bespoke Luxury',
    duration: '4-6 Days',
    images: imageManifest['experiences/luxury-escapes'] || [
      '/images/experiences/luxury-escapes/luxury-udaipur-lake-palace.jpg',
      '/images/experiences/luxury-escapes/luxury-udaipur-palace-view.jpg',
      '/images/experiences/luxury-escapes/luxury-udaipur-heritage.jpg',
      '/images/experiences/luxury-escapes/luxury-udaipur-serene.jpg'
    ],
    heroImage: (imageManifest['experiences/luxury-escapes'] || [])[0] || '/images/experiences/luxury-escapes/luxury-udaipur-lake-palace.jpg',
    paragraphs: [
      'At Dune Explorer, luxury means more than just where you stay; it\'s how every day of your journey runs. From handpicked heritage palaces and luxury resorts to private chauffeur-driven vehicles, every detail is arranged for comfort.',
      'Whether it\'s a private sunset dinner overlooking a historic fort, a quiet boat ride on Lake Pichola, a wildlife safari, or private cultural visits, our Jaipur team plans every stage directly for an unhurried pace across India.',
      'With Dune Explorer, every journey is crafted to deliver luxury, authenticity, and memories that last a lifetime.'
    ],
    mustExperience: [
      'Palace Heritage Hotel Stays (Oberoi & Taj)',
      'Private Chauffeur Mercedes Transfers',
      'Sunset Champagne Lake Pichola Cruise',
      'Curated Private Spa & Wellness Treatments',
      'Candlelit Fort Rampart Dining',
      'Personalized Royal Jewelry & Gem Consultations'
    ],
    closingLine: 'Luxury crafted with unmatched attention to detail, privacy, and authentic elegance.'
  }
];
