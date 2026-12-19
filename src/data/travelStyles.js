import { imageManifest } from './imageManifest.js';

export const travelStylesData = {
  luxury: {
    id: 'luxury',
    title: 'Luxury Escapes',
    subtitle: 'Curated premium stays and exclusive experiences.',
    heroImage: (imageManifest['experiences/luxury-escapes'] || [])[0] || '/images/experiences/luxury-escapes/luxury-udaipur-lake-palace.jpg',
    paragraphs: [
      'At Dune Explorer, luxury means more than just where you stay; it\'s how you experience every day of your journey. From handpicked heritage palaces and luxury resorts to private chauffeur-driven vehicles, every detail is arranged for comfort and ease.',
      'Whether it\'s a private sunset dinner overlooking a historic fort, a quiet boat ride on Lake Pichola, a wildlife safari, or private cultural visits, our Jaipur team handles the logistics directly so you can relax and enjoy India.',
      'With Dune Explorer, every journey is crafted to deliver luxury, authenticity, and memories that last a lifetime.'
    ]
  },
  village: {
    id: 'village',
    title: 'Village Exploration',
    subtitle: 'Experience the authentic rural life and timeless traditions.',
    heroImage: (imageManifest['experiences/village-exploration'] || [])[0] || '/images/experiences/village-exploration/rajasthan-village-life.webp',
    paragraphs: [
      'Step beyond the famous landmarks and discover rural India through its local villages. Our village experiences connect travellers directly with local families, traditional crafts, and rural Rajasthani hospitality.',
      'Stroll through picturesque village lanes, interact with skilled artisans, visit traditional homes and farms, enjoy regional cuisine prepared by local families, and learn about Rajasthan\'s rich culture, crafts, and way of life. From the Bishnoi villages near Jodhpur to the tribal communities around Jawai and rural hamlets surrounding Jaipur and Udaipur, every experience is thoughtfully designed to provide genuine cultural immersion while supporting local communities.',
      'With Dune Explorer, village exploration goes deeper than sightseeing: it supports local communities directly while introducing you to everyday Rajasthan.'
    ]
  },
  local: {
    id: 'local',
    title: 'Local Experiences',
    subtitle: 'Immerse yourself in the true spirit of Rajasthan and India.',
    heroImage: (imageManifest['experiences/local-experiences'] || [])[0] || '/images/experiences/local-experiences/rajasthan-local-artisan.webp',
    paragraphs: [
      'India is a land of incredible diversity, where every region has its own traditions, flavours, festivals, architecture, and stories passed down through generations. At Dune Explorer, we believe the most memorable journeys are those that connect you with the people and cultures that make each destination truly unique.',
      'From watching Rajasthan folk music and exploring colourful local bazaars to sharing a home-cooked meal with a local family, learning traditional block printing, or walking old quarters with local storytellers, every visit connects you with regional culture.',
      'Our local experiences go beyond sightseeing: they invite you to understand the history, heritage, and traditions that shape each destination, from Rajasthan to Varanasi, Kerala, and Old Delhi.'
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
      'At Dune Explorer, we go beyond standard monuments by combining history, architecture, and regional hospitality so India\'s heritage feels personal and unhurried.'
    ]
  },
  desert: {
    id: 'desert',
    title: 'Desert Adventures',
    subtitle: 'Experience the magic of the Thar Desert beneath endless golden skies.',
    heroImage: (imageManifest['experiences/desert-adventures'] || [])[0] || '/images/experiences/desert-adventures/desert-dunes-sunset.jpg',
    paragraphs: [
      'Embark on an unforgettable journey into the heart of Rajasthan\'s majestic Thar Desert, where rolling sand dunes, breathtaking sunsets, and timeless traditions create an experience unlike any other. From exhilarating camel safaris across the golden dunes to thrilling 4×4 desert excursions, every adventure is designed to immerse you in the region\'s natural beauty and rich cultural heritage.',
      'As the sun sets, unwind at a luxury desert camp with warm hospitality, traditional Rajasthani cuisine, and acoustic folk music under clear desert skies. Wake up to desert silence and watch sunrise spread across the golden dunes.',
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
      'Travel with experienced naturalists and expert guides who explain India\'s ecosystems and wildlife behaviour. Beyond big cats, watch for sloth bears, crocodiles, deer, antelope, and regional birdlife in their natural habitats.',
      'Complement your safari with luxury jungle lodges, sunrise and sunset game drives, nature walks, birdwatching, and authentic visits with communities living near reserve borders.',
      'At Dune Explorer, wildlife safaris connect you with India\'s parks while keeping lodge comfort and conservation principles intact.',
      'Where every game drive tells a new story, and every encounter becomes an unforgettable adventure.'
    ]
  }
};
