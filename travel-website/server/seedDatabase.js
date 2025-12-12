const mongoose = require('mongoose');
const Place = require('./models/Place');

// Sample heritage and famous places data
const samplePlaces = [
  // India
  {
    name: 'Taj Mahal',
    country: 'India',
    state: 'Uttar Pradesh',
    category: 'Historical',
    description: 'The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra, a city in northern India. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=600&fit=crop',
    latitude: 27.1751,
    longitude: 78.0421,
    openingHours: '6:00 AM - 7:00 PM (Daily)'
  },
  {
    name: 'Varanasi (Kashi Vishwanath Temple)',
    country: 'India',
    state: 'Uttar Pradesh',
    category: 'Religious',
    description: 'Kashi Vishwanath Temple is one of the most important temples dedicated to Lord Shiva. Visitors believe that bathing in the Ganges here or dying here brings salvation.',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&h=600&fit=crop',
    latitude: 25.3201,
    longitude: 82.9979,
    openingHours: '3:30 AM - 11:00 PM (Daily)'
  },
  {
    name: 'Jaipur City Palace',
    country: 'India',
    state: 'Rajasthan',
    category: 'Historical',
    description: 'The City Palace of Jaipur is a remarkable blend of Rajasthani and Mughal architecture. It was built in 1876 and still houses the royal family.',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&h=600&fit=crop',
    latitude: 26.9249,
    longitude: 75.8235,
    openingHours: '9:30 AM - 5:00 PM (Daily)'
  },
  {
    name: 'Kerala Backwaters',
    country: 'India',
    state: 'Kerala',
    category: 'Nature',
    description: 'The Kerala backwaters are a network of brackish lagoons and lakes lying parallel to the Arabian Sea coast (known as the Malabar Coast) of Kerala state in southern India.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&h=600&fit=crop',
    latitude: 9.4981,
    longitude: 76.3388,
    openingHours: 'Open 24 hours'
  },
  {
    name: 'Hampi',
    country: 'India',
    state: 'Karnataka',
    category: 'Archaeological',
    description: 'Hampi is an ancient village in the south Indian state of Karnataka. It’s dotted with numerous ruined temple complexes from the Vijayanagara Empire.',
    image: 'https://images.unsplash.com/photo-1620766165457-a8025baa82e0?w=800&h=600&fit=crop',
    latitude: 15.3350,
    longitude: 76.4600,
    openingHours: '6:00 AM - 6:00 PM (Daily)'
  },

  // International
  {
    name: 'Angkor Wat',
    country: 'Cambodia',
    state: 'Siem Reap',
    category: 'Archaeological',
    description: 'Angkor Wat is the largest religious monument in the world. Originally constructed as a Hindu temple dedicated to the god Vishnu for the Khmer Empire, it was gradually transformed into a Buddhist temple.',
    image: 'https://images.unsplash.com/photo-1548013146-72f92f2a1b79?w=800&h=600&fit=crop',
    latitude: 13.3667,
    longitude: 103.8667,
    openingHours: '5:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'The Great Wall of China',
    country: 'China',
    state: 'Beijing',
    category: 'Historical',
    description: 'The Great Wall of China is one of the most impressive architectural feats in history. Built over many centuries by Chinese states and empires to protect against invasions from the north.',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop',
    latitude: 40.4319,
    longitude: 116.5704,
    openingHours: '7:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Statue of Liberty',
    country: 'United States',
    state: 'New York',
    category: 'Modern',
    description: 'The Statue of Liberty is a colossal neoclassical sculpture located on Liberty Island in New York Harbor. A gift from the people of France to the people of the United States.',
    image: 'https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?w=800&h=600&fit=crop',
    latitude: 40.6892,
    longitude: -74.0445,
    openingHours: '9:00 AM - 5:00 PM (Daily)'
  },
  {
    name: 'Machu Picchu',
    country: 'Peru',
    state: 'Cusco',
    category: 'Archaeological',
    description: 'Machu Picchu is an Incan citadel set high in the Andes Mountains. Built in the 15th century, it is one of the most recognizable symbols of the Inca civilization.',
    image: 'https://images.unsplash.com/photo-1587595431973-160550652147?w=800&h=600&fit=crop',
    latitude: -13.1631,
    longitude: -72.5450,
    openingHours: '6:00 AM - 5:45 PM (Daily)'
  },
  {
    name: 'Colosseum',
    country: 'Italy',
    state: 'Rome',
    category: 'Historical',
    description: 'The Colosseum is an oval amphitheater in the center of the city of Rome, Italy. Built between 72 and 80 AD, it is one of the most iconic buildings of Ancient Rome.',
    image: 'https://images.unsplash.com/photo-1552832860-cfba47b1ef14?w=800&h=600&fit=crop',
    latitude: 41.8902,
    longitude: 12.4922,
    openingHours: '8:30 AM - 7:00 PM (Daily)'
  },
  {
    name: 'Santorini',
    country: 'Greece',
    state: 'South Aegean',
    category: 'Nature',
    description: 'Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape.',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4c2807df5?w=800&h=600&fit=crop',
    latitude: 36.3932,
    longitude: 25.4615,
    openingHours: 'Open 24 hours'
  },
  {
    name: 'Pyramids of Giza',
    country: 'Egypt',
    state: 'Giza',
    category: 'Archaeological',
    description: 'The Giza Pyramid Complex, also called the Giza Necropolis, is the site on the Giza Plateau in Greater Cairo, Egypt that includes the Great Pyramid of Giza, the Pyramid of Khafre, and the Pyramid of Menkaure.',
    image: 'https://images.unsplash.com/photo-1539650116455-251d93d5ce3d?w=800&h=600&fit=crop',
    latitude: 29.9792,
    longitude: 31.1342,
    openingHours: '8:00 AM - 5:00 PM (Daily)'
  },
  {
    name: 'Eiffel Tower',
    country: 'France',
    state: 'Paris',
    category: 'Modern',
    description: 'The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France. It is named after the engineer Gustave Eiffel, whose company designed and built the tower.',
    image: 'https://images.unsplash.com/photo-1511739001486-6bfe966ce51b?w=800&h=600&fit=crop',
    latitude: 48.8584,
    longitude: 2.2945,
    openingHours: '9:00 AM - 12:45 AM (Daily)'
  },
  {
    name: 'Kyoto (Fushimi Inari-taisha)',
    country: 'Japan',
    state: 'Kyoto',
    category: 'Religious',
    description: 'Fushimi Inari-taisha is the head shrine of the kami Inari, located in Fushimi-ku, Kyoto, Japan. The shrine sits at the base of a mountain also named Inari which is 233 metres above sea level.',
    image: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=800&h=600&fit=crop',
    latitude: 34.9671,
    longitude: 135.7727,
    openingHours: 'Open 24 hours'
  },
  {
    name: 'Christ the Redeemer',
    country: 'Brazil',
    state: 'Rio de Janeiro',
    category: 'Modern',
    description: 'Christ the Redeemer is an enormous statue of Jesus Christ located in Rio de Janeiro. Built in 1931, it stands 30 meters tall and is one of the most recognizable statues in the world.',
    image: 'https://images.unsplash.com/photo-1483729558449-99daa64073d5?w=800&h=600&fit=crop',
    latitude: -22.9519,
    longitude: -43.2105,
    openingHours: '8:00 AM - 7:00 PM (Daily)'
  },
  {
    name: 'Petra',
    country: 'Jordan',
    state: 'Ma\'an',
    category: 'Archaeological',
    description: 'Petra is a historic and archaeological city in southern Jordan. The city is famous for its rock-cut architecture and a water conduit system.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    latitude: 30.3286,
    longitude: 35.4419,
    openingHours: '6:00 AM - 4:00 PM (Daily)'
  },
  {
    name: 'Grand Canyon',
    country: 'United States',
    state: 'Arizona',
    category: 'Nature',
    description: 'The Grand Canyon is a steep-sided canyon carved by the Colorado River in Arizona, United States. The Grand Canyon is 277 miles long, up to 18 miles wide and attains a depth of over a mile.',
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=800&h=600&fit=crop',
    latitude: 36.1069,
    longitude: -112.1129,
    openingHours: 'Open 24 hours'
  },
  {
    name: 'Sydney Opera House',
    country: 'Australia',
    state: 'New South Wales',
    category: 'Modern',
    description: 'The Sydney Opera House is a multi-venue performing arts centre at Sydney Harbour in Sydney, New South Wales, Australia. It is one of the 20th century\'s most famous and distinctive buildings.',
    image: 'https://images.unsplash.com/photo-1624138784180-481406b60715?w=800&h=600&fit=crop',
    latitude: -33.8568,
    longitude: 151.2153,
    openingHours: '9:00 AM - 5:00 PM (Daily)'
  },
  {
    name: 'Burj Khalifa',
    country: 'UAE',
    state: 'Dubai',
    category: 'Modern',
    description: 'The Burj Khalifa is a skyscraper in Dubai, United Arab Emirates. It is the world\'s tallest building. With a total height of 829.8 m and a roof height of 828 m, the Burj Khalifa has been the tallest structure and building in the world since its topping out in 2009.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea904ac6605?w=800&h=600&fit=crop',
    latitude: 25.1972,
    longitude: 55.2744,
    openingHours: 'Open 24 hours'
  },
  {
    name: 'Mount Fuji',
    country: 'Japan',
    state: 'Shizuoka',
    category: 'Nature',
    description: 'Mount Fuji is an active volcano about 100 kilometers southwest of Tokyo. Commonly called "Fuji-san," it\'s the country\'s tallest peak, at 3,776 meters.',
    image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800&h=600&fit=crop',
    latitude: 35.3606,
    longitude: 138.7274,
    openingHours: 'Open 24 hours'
  },
  {
    name: 'Banff National Park',
    country: 'Canada',
    state: 'Alberta',
    category: 'Nature',
    description: 'Banff National Park is Canada\'s oldest national park, established in 1885. Located in the Rocky Mountains, 110–180 kilometres west of Calgary, Alberta.',
    image: 'https://images.unsplash.com/photo-1533461502717-83546f485d24?w=800&h=600&fit=crop',
    latitude: 51.4968,
    longitude: -115.9281,
    openingHours: 'Open 24 hours'
  }
];

async function seedDatabase() {
  try {
    const mongoURI = 'mongodb://localhost:27017/travelDB';
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await Place.deleteMany({});
    console.log('Cleared existing places');

    // Insert sample data
    const result = await Place.insertMany(samplePlaces);
    console.log(`✅ Successfully inserted ${result.length} sample places`);

    // Display summary
    const count = await Place.countDocuments();
    const countries = await Place.distinct('country');
    console.log(`\n📊 Database Summary:`);
    console.log(`   Total Places: ${count}`);
    console.log(`   Countries: ${countries.join(', ')}`);

    await mongoose.disconnect();
    console.log('\n✅ Seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
