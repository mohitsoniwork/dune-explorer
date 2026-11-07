import { imageManifest } from './imageManifest.js';

export const travelStylesData = {
  luxury: {
    id: 'luxury',
    title: 'Luxury Escapes',
    subtitle: 'Curated premium stays and exclusive experiences.',
    heroImage: (imageManifest['experiences/luxury-escapes'] || [])[0] || '/images/experiences/luxury-escapes/luxury-udaipur-lake-palace.jpg',
    paragraphs: [
      'At Dune Explorer, luxury is more than just where you stay—it\'s how you experience every moment of your journey. From handpicked heritage palaces and world-class luxury resorts to premium chauffeur-driven vehicles, every detail is thoughtfully arranged to ensure exceptional comfort and elegance.',
      'Whether it\'s a private sunset dinner overlooking a historic fort, a serene boat ride on Lake Pichola, a thrilling wildlife safari, or exclusive cultural experiences, we curate every aspect of your trip with precision and care. Our dedicated team ensures seamless planning, personalized service, and unforgettable moments, allowing you to relax and immerse yourself in the beauty of India.',
      'With Dune Explorer, every journey is crafted to deliver luxury, authenticity, and memories that last a lifetime.'
    ]
  },
  village: {
    id: 'village',
    title: 'Village Exploration',
    subtitle: 'Experience the authentic rural life and timeless traditions.',
    heroImage: (imageManifest['experiences/village-exploration'] || [])[0] || '/images/experiences/village-exploration/rajasthan-village-life.webp',
    paragraphs: [
      'Step beyond the famous landmarks and discover the soul of India through its vibrant villages. Our carefully curated village experiences offer a unique opportunity to connect with local communities, witness centuries-old traditions, and experience the warmth of authentic Indian hospitality.',
      'Stroll through picturesque village lanes, interact with skilled artisans, visit traditional homes and farms, enjoy regional cuisine prepared by local families, and learn about Rajasthan\'s rich culture, crafts, and way of life. From the Bishnoi villages near Jodhpur to the tribal communities around Jawai and rural hamlets surrounding Jaipur and Udaipur, every experience is thoughtfully designed to provide genuine cultural immersion while supporting local communities.',
      'With Dune Explorer, village exploration is not just a visit—it\'s an opportunity to create meaningful connections, embrace local traditions, and experience the true essence of Rajasthan beyond the ordinary.'
    ]
  },
  local: {
    id: 'local',
    title: 'Local Experiences',
    subtitle: 'Immerse yourself in the true spirit of Rajasthan and India.',
    heroImage: (imageManifest['experiences/local-experiences'] || [])[0] || '/images/experiences/local-experiences/rajasthan-local-artisan.webp',
    paragraphs: [
      'India is a land of incredible diversity, where every region has its own traditions, flavours, festivals, architecture, and stories passed down through generations. At Dune Explorer, we believe the most memorable journeys are those that connect you with the people and cultures that make each destination truly unique.',
      'From witnessing the vibrant folk dances of Rajasthan and exploring colourful local bazaars to sharing a home-cooked meal with a local family, learning traditional crafts, attending age-old festivals, or discovering hidden streets with expert storytellers, every experience is designed to bring you closer to the heart of India.',
      'Our local experiences go beyond sightseeing—they invite you to understand the history, heritage, and traditions that shape each destination. Whether you\'re exploring the royal legacy of Rajasthan, the spiritual charm of Varanasi, the backwaters of Kerala, or the bustling streets of Delhi, every place has a unique story waiting to be discovered.'
    ]
  },
  heritage: {
    id: 'heritage',
    title: 'Heritage Tours',
    subtitle: 'Explore majestic forts, royal palaces, and timeless legacies.',
    heroImage: (imageManifest['experiences/heritage-palaces'] || [])[0] || '/images/experiences/heritage-palaces/mehrangarh-fort.jpg',
    paragraphs: [
      'Step into a world where every fort, palace, and ancient street tells a story of courage, royalty, and remarkable craftsmanship. Our heritage tours are thoughtfully curated to showcase India\'s rich architectural wonders and centuries-old traditions, offering an immersive journey through its glorious past.',
      'Walk through the magnificent Amber Fort, admire the grandeur of Mehrangarh Fort, experience the regal elegance of Udaipur\'s City Palace, marvel at the iconic Taj Mahal, and uncover the hidden treasures of ancient havelis, temples, and historic towns. Guided by knowledgeable local experts, each experience reveals fascinating stories, legends, and cultural insights that bring these remarkable landmarks to life.',
      'At Dune Explorer, we go beyond sightseeing by creating meaningful heritage experiences that blend history, culture, and luxury—allowing you to experience India\'s royal legacy in an authentic, unforgettable, and truly immersive way.'
    ]
  },
  desert: {
    id: 'desert',
    title: 'Desert Adventures',
    subtitle: 'Experience the magic of the Thar Desert beneath endless golden skies.',
    heroImage: (imageManifest['experiences/desert-adventures'] || [])[0] || '/images/experiences/desert-adventures/desert-dunes-sunset.jpg',
    paragraphs: [
      'Embark on an unforgettable journey into the heart of Rajasthan\'s majestic Thar Desert, where rolling sand dunes, breathtaking sunsets, and timeless traditions create an experience unlike any other. From exhilarating camel safaris across the golden dunes to thrilling 4×4 desert excursions, every adventure is designed to immerse you in the region\'s natural beauty and rich cultural heritage.',
      'As the sun sets, unwind at a luxury desert camp with warm hospitality, traditional Rajasthani cuisine, captivating folk music, and vibrant cultural performances under a blanket of stars. Wake up to the peaceful silence of the desert and witness a spectacular sunrise that transforms the landscape into a sea of gold.',
      'At Dune Explorer, our desert experiences combine adventure, luxury, and authentic local culture, creating moments that stay with you long after your journey ends.',
      'From golden dunes to star-filled nights, every desert adventure is a story waiting to be lived.'
    ]
  },
  wildlife: {
    id: 'wildlife',
    title: 'Wildlife Experiences',
    subtitle: 'Embark on unforgettable safaris through India\'s most spectacular wilderness.',
    heroImage: (imageManifest['experiences/wildlife-safari'] || [])[0] || imageManifest['ranthambore'][0],
    paragraphs: [
      'Discover the wild side of India with carefully curated wildlife experiences that bring you closer to nature in its purest form. From tracking the majestic Royal Bengal Tiger in Ranthambore National Park to witnessing the elusive leopards of Jawai roaming freely among dramatic granite hills, every safari offers a unique blend of adventure, luxury, and conservation.',
      'Travel with experienced naturalists and expert guides who reveal the fascinating stories of India\'s diverse ecosystems and incredible wildlife. Beyond the iconic big cats, encounter sloth bears, crocodiles, deer, antelope, vibrant birdlife, and countless other native species in their natural habitats.',
      'Complement your safari with luxury jungle lodges, breathtaking sunrise and sunset game drives, nature walks, birdwatching, and authentic encounters with local communities living in harmony with wildlife. Every experience is thoughtfully planned to ensure comfort, safety, and unforgettable moments in the heart of nature.',
      'At Dune Explorer, our wildlife journeys are more than safaris—they are immersive experiences that connect you with India\'s remarkable biodiversity while creating memories that last a lifetime.',
      'Where every game drive tells a new story, and every encounter becomes an unforgettable adventure.'
    ]
  }
};
