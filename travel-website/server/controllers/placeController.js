// Import the Place model
const Place = require('../models/Place');

// Enhanced mock data with detailed descriptions and verified images
const mockPlaces = [
  {
    _id: '1',
    name: 'Taj Mahal',
    country: 'India',
    state: 'Uttar Pradesh',
    category: 'Historical',
    description: 'The Taj Mahal is an ivory-white marble mausoleum commissioned in 1632 by Mughal emperor Shah Jahan to house the tomb of his beloved wife Mumtaz Mahal. This UNESCO World Heritage Site is considered the finest example of Mughal architecture, combining elements from Islamic, Persian, Ottoman Turkish, and Indian architectural styles. The monument took 22 years to complete with over 20,000 artisans. Its perfect symmetry, intricate marble inlay work, and stunning reflection in the water pools make it one of the most photographed buildings in the world.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523',
    latitude: 27.1751,
    longitude: 78.0421,
    openingHours: '6:00 AM - 7:00 PM (Closed on Fridays)'
  },
  {
    _id: '2',
    name: 'Eiffel Tower',
    country: 'France',
    state: 'Paris',
    category: 'Modern',
    description: 'The Eiffel Tower, standing 330 meters tall, was designed by Gustave Eiffel for the 1889 World\'s Fair. Initially criticized by Parisian artists and intellectuals, it has become the most-visited paid monument in the world with nearly 7 million visitors annually. The iron lattice tower offers breathtaking views of Paris from three observation levels. At night, the tower sparkles with 20,000 light bulbs for five minutes every hour, creating a magical spectacle that has captivated visitors for decades.',
    image: 'https://images.unsplash.com/photo-1549144511-f099e773c147',
    latitude: 48.8584,
    longitude: 2.2945,
    openingHours: '9:00 AM - 12:45 AM (Daily)'
  },
  {
    _id: '3',
    name: 'Colosseum',
    country: 'Italy',
    state: 'Rome',
    category: 'Historical',
    description: 'The Colosseum, also known as the Flavian Amphitheatre, is the largest ancient amphitheater ever built. Constructed between 72-80 AD, it could hold up to 80,000 spectators who came to watch gladiatorial contests, animal hunts, and mock naval battles. Despite damage from earthquakes and stone-robbers, it remains an iconic symbol of Imperial Rome and one of the New Seven Wonders of the World. The underground hypogeum reveals the complex system of tunnels and chambers where gladiators and animals awaited their fate.',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5',
    latitude: 41.8902,
    longitude: 12.4922,
    openingHours: '8:30 AM - 7:00 PM (Daily)'
  },
  {
    _id: '4',
    name: 'Santorini',
    country: 'Greece',
    state: 'South Aegean',
    category: 'Nature',
    description: 'Santorini is a volcanic island in the Cyclades, famous for its dramatic cliffs, stunning sunsets, and iconic white-washed buildings with blue domes. The island was shaped by one of the largest volcanic eruptions in recorded history around 1600 BC, which created the current caldera. The towns of Oia and Fira perch on the cliff edge, offering breathtaking views of the Aegean Sea. Santorini is also renowned for its unique volcanic beaches with black, red, and white sand, and its exceptional local wines produced from vines grown in volcanic soil.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff',
    latitude: 36.3932,
    longitude: 25.4615,
    openingHours: 'Open 24 hours'
  },
  {
    _id: '5',
    name: 'Pyramids of Giza',
    country: 'Egypt',
    state: 'Giza',
    category: 'Archaeological',
    description: 'The Pyramids of Giza, built over 4,500 years ago, are the last remaining wonder of the ancient world. The Great Pyramid of Khufu, the largest of the three, was the tallest man-made structure for 3,800 years. These monumental tombs were constructed with over 2 million limestone blocks, each weighing 2-15 tons. The precision of their construction continues to astound archaeologists. The complex also includes the enigmatic Great Sphinx, a limestone statue with a lion\'s body and human head, believed to represent Pharaoh Khafre.',
    image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020',
    latitude: 29.9792,
    longitude: 31.1342,
    openingHours: '8:00 AM - 5:00 PM (Daily)'
  },
  {
    _id: '6',
    name: 'Machu Picchu',
    country: 'Peru',
    state: 'Cusco',
    category: 'Archaeological',
    description: 'Machu Picchu, the "Lost City of the Incas," sits 2,430 meters above sea level in the Andes Mountains. Built in the 15th century and abandoned during the Spanish Conquest, it remained unknown to the outside world until 1911. This remarkable citadel showcases sophisticated dry-stone construction with precisely cut granite blocks fitted together without mortar. The site includes temples, residences, and agricultural terraces, all designed with astronomical alignments. The Intihuatana stone, believed to be an astronomical clock, demonstrates the Incas\' advanced understanding of astronomy.',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377',
    latitude: -13.1631,
    longitude: -72.5450,
    openingHours: '6:00 AM - 5:45 PM (Daily)'
  },
  {
    _id: '7',
    name: 'Great Wall of China',
    country: 'China',
    state: 'Beijing',
    category: 'Historical',
    description: 'The Great Wall of China stretches over 21,000 kilometers across northern China, making it the longest wall in the world. Built over centuries by different dynasties, with major construction during the Ming Dynasty (1368-1644), it served as a military defense system against invasions. Contrary to popular belief, it\'s not visible from space with the naked eye, but it remains one of humanity\'s most impressive architectural achievements. The wall traverses diverse terrain including mountains, deserts, and grasslands, with watchtowers positioned at strategic intervals for communication and surveillance.',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d',
    latitude: 40.4319,
    longitude: 116.5704,
    openingHours: '7:00 AM - 6:00 PM (Daily)'
  },
  {
    _id: '8',
    name: 'Christ the Redeemer',
    country: 'Brazil',
    state: 'Rio de Janeiro',
    category: 'Modern',
    description: 'Christ the Redeemer stands 30 meters tall atop the 700-meter Corcovado mountain, overlooking Rio de Janeiro. Completed in 1931, this Art Deco statue of Jesus Christ has become Brazil\'s most iconic symbol. The statue\'s arms stretch 28 meters wide, as if embracing the city below. Made of reinforced concrete and covered with over 6 million soapstone tiles, it was voted one of the New Seven Wonders of the World in 2007. The panoramic views from the base encompass Sugarloaf Mountain, Copacabana Beach, and the sprawling cityscape.',
    image: 'https://images.unsplash.com/photo-1548963670-aaaa8f73a5e3',
    latitude: -22.9519,
    longitude: -43.2105,
    openingHours: '8:00 AM - 7:00 PM (Daily)'
  },
  {
    _id: '9',
    name: 'Sydney Opera House',
    country: 'Australia',
    state: 'New South Wales',
    category: 'Modern',
    description: 'The Sydney Opera House, with its distinctive sail-shaped shells, is one of the 20th century\'s most famous and distinctive buildings. Designed by Danish architect Jørn Utzon and completed in 1973, it took 14 years to build. The complex houses multiple performance venues including a concert hall, opera theater, and drama theater, hosting over 1,500 performances annually. The building\'s innovative design uses a series of precast concrete "shells" covered with over 1 million Swedish-made tiles that create a stunning visual effect, especially when illuminated at night.',
    image: 'https://images.unsplash.com/photo-1523059623039-a9ed027e7fad',
    latitude: -33.8568,
    longitude: 151.2153,
    openingHours: '9:00 AM - 5:00 PM (Daily)'
  },
  {
    _id: '10',
    name: 'Grand Canyon',
    country: 'United States',
    state: 'Arizona',
    category: 'Nature',
    description: 'The Grand Canyon is a massive gorge carved by the Colorado River over millions of years, stretching 277 miles long, up to 18 miles wide, and over a mile deep. The exposed rock layers tell a geological story spanning nearly 2 billion years of Earth\'s history. The canyon\'s immense scale and intricate landscape of colorful rock formations create one of the most spectacular natural wonders on Earth. Visitors can experience the canyon from the rim, hike down into it, or raft the Colorado River. Sunrise and sunset paint the canyon walls in stunning shades of red, orange, and gold.',
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722',
    latitude: 36.1069,
    longitude: -112.1129,
    openingHours: 'Open 24 hours'
  },
  {
    _id: '11',
    name: 'Stonehenge',
    country: 'United Kingdom',
    state: 'Wiltshire',
    category: 'Archaeological',
    description: 'Stonehenge is a prehistoric monument consisting of a ring of massive standing stones, each around 13 feet high and weighing approximately 25 tons. Built in several stages between 3000-2000 BC, its purpose remains a mystery, though theories suggest it was used as an astronomical observatory, healing temple, or burial ground. The stones were transported from Wales, over 150 miles away, demonstrating remarkable engineering capabilities for the Neolithic period. The monument aligns with the summer solstice sunrise, suggesting sophisticated astronomical knowledge. It remains one of Britain\'s most iconic landmarks and a UNESCO World Heritage Site.',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b',
    latitude: 51.1789,
    longitude: -1.8262,
    openingHours: '9:30 AM - 5:00 PM (Daily)'
  },
  {
    _id: '12',
    name: 'Acropolis of Athens',
    country: 'Greece',
    state: 'Athens',
    category: 'Historical',
    description: 'The Acropolis of Athens is an ancient citadel perched on a rocky outcrop above the city, containing the remains of several ancient buildings of great architectural and historic significance. The most famous is the Parthenon, a temple dedicated to the goddess Athena, built in the 5th century BC during the Golden Age of Athens. The complex also includes the Erechtheion, the Temple of Athena Nike, and the Propylaea gateway. These structures represent the pinnacle of classical Greek architecture and have influenced Western architecture for over 2,000 years. The site offers panoramic views of modern Athens.',
    image: 'https://images.unsplash.com/photo-1555993539-1732b0258235',
    latitude: 37.9715,
    longitude: 23.7267,
    openingHours: '8:00 AM - 8:00 PM (Daily)'
  },
  {
    _id: '13',
    name: 'Mount Fuji',
    country: 'Japan',
    state: 'Shizuoka',
    category: 'Nature',
    description: 'Mount Fuji, Japan\'s tallest mountain at 3,776 meters, is an active stratovolcano that last erupted in 1707. Its perfectly symmetrical cone has been revered as a sacred site for centuries and is central to Japanese art and culture. The mountain is a popular climbing destination, with the official climbing season running from July to September when the snow has melted. On clear days, Fuji can be seen from Tokyo, 100 kilometers away. The mountain is surrounded by five lakes and numerous hot springs, creating a stunning natural landscape. It was designated a UNESCO World Heritage Site in 2013.',
    image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65',
    latitude: 35.3606,
    longitude: 138.7274,
    openingHours: 'Climbing season: July-September'
  },
  {
    _id: '14',
    name: 'Petra',
    country: 'Jordan',
    state: 'Ma\'an',
    category: 'Archaeological',
    description: 'Petra, the "Rose City," is a vast archaeological site carved into rose-red sandstone cliffs by the Nabataeans over 2,000 years ago. This ancient trading hub flourished from the 4th century BC to the 2nd century AD, controlling important trade routes. The most famous structure, Al-Khazneh (The Treasury), stands 40 meters high with an intricately carved facade. The site includes hundreds of tombs, temples, and a 3,000-seat amphitheater. Petra was lost to the Western world for centuries until rediscovered in 1812. The changing light throughout the day creates dramatic color shifts in the sandstone, from pink to deep red.',
    image: 'https://images.unsplash.com/photo-1578271887552-5ac3a72752bc',
    latitude: 30.3286,
    longitude: 35.4419,
    openingHours: '6:00 AM - 6:00 PM (Daily)'
  },
  {
    _id: '15',
    name: 'Burj Khalifa',
    country: 'UAE',
    state: 'Dubai',
    category: 'Modern',
    description: 'The Burj Khalifa stands 828 meters tall with 163 floors, making it the world\'s tallest building since its completion in 2010. This architectural marvel took six years to build and used enough concrete to build a sidewalk 1,000 kilometers long. The Y-shaped floor plan maximizes views of the Arabian Gulf. The building houses residences, corporate suites, and the world\'s highest observation deck on the 148th floor. At night, the tower is illuminated by a spectacular LED light show. The surrounding Burj Khalifa Park features the Dubai Fountain, the world\'s largest choreographed fountain system.',
    image: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5',
    latitude: 25.1972,
    longitude: 55.2744,
    openingHours: 'Open 24 hours'
  },
  {
    _id: '16',
    name: 'Fushimi Inari Shrine',
    country: 'Japan',
    state: 'Kyoto',
    category: 'Religious',
    description: 'Fushimi Inari Shrine is famous for its thousands of vermilion torii gates that create stunning tunnels along the mountain trails. Founded in 711 AD, it\'s dedicated to Inari, the Shinto god of rice, sake, and prosperity. The main trail with over 10,000 torii gates winds 4 kilometers up Mount Inari, taking 2-3 hours to complete. Each gate was donated by Japanese businesses and individuals, with the donor\'s name inscribed on the back. Fox statues throughout the shrine are considered Inari\'s messengers. The shrine is particularly magical at dawn or dusk when fewer visitors are present.',
    image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9',
    latitude: 34.9671,
    longitude: 135.7727,
    openingHours: 'Open 24 hours'
  },
  {
    _id: '17',
    name: 'Banff National Park',
    country: 'Canada',
    state: 'Alberta',
    category: 'Nature',
    description: 'Banff National Park, established in 1885, is Canada\'s oldest national park and part of the Canadian Rocky Mountain Parks UNESCO World Heritage Site. The park encompasses 6,641 square kilometers of mountainous terrain with numerous glaciers, ice fields, dense coniferous forests, and alpine landscapes. Lake Louise, with its turquoise glacial waters and mountain backdrop, is one of the most photographed locations in Canada. The park is home to diverse wildlife including grizzly bears, wolves, elk, and bighorn sheep. Visitors can enjoy world-class skiing in winter and hiking, canoeing, and wildlife watching in summer.',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce',
    latitude: 51.4968,
    longitude: -115.9281,
    openingHours: 'Open 24 hours'
  },
  {
    _id: '18',
    name: 'Sagrada Familia',
    country: 'Spain',
    state: 'Barcelona',
    category: 'Religious',
    description: 'The Sagrada Familia is Antoni Gaudí\'s unfinished masterpiece, a massive basilica that has been under construction since 1882. Gaudí devoted the last 15 years of his life to the project, and it\'s expected to be completed around 2026, the centenary of his death. The church combines Gothic and Art Nouveau forms with Gaudí\'s unique organic style inspired by nature. Its 18 towers represent the Twelve Apostles, the Virgin Mary, the four Evangelists, and Jesus Christ. The interior features a forest-like structure with columns resembling trees, and stunning stained glass windows that fill the space with colorful light.',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded',
    latitude: 41.4036,
    longitude: 2.1744,
    openingHours: '9:00 AM - 8:00 PM (Daily)'
  },
  {
    _id: '19',
    name: 'Neuschwanstein Castle',
    country: 'Germany',
    state: 'Bavaria',
    category: 'Historical',
    description: 'Neuschwanstein Castle is a 19th-century Romanesque Revival palace commissioned by King Ludwig II of Bavaria as a retreat and homage to Richard Wagner. Perched on a rugged hill above the village of Hohenschwangau, it inspired Disney\'s Sleeping Beauty Castle. Despite its medieval appearance, it was built with modern technology including central heating and running water. The lavish interior features murals depicting scenes from Wagner\'s operas. Ironically, Ludwig lived in the castle for only 172 days before his mysterious death in 1886. Today, it\'s one of Germany\'s most visited castles with over 1.5 million visitors annually.',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b',
    latitude: 47.5576,
    longitude: 10.7498,
    openingHours: '9:00 AM - 6:00 PM (Daily)'
  },
  {
    _id: '20',
    name: 'Northern Lights',
    country: 'Iceland',
    state: 'Reykjavik',
    category: 'Nature',
    description: 'The Northern Lights (Aurora Borealis) are a spectacular natural light display caused by solar particles colliding with gases in Earth\'s atmosphere. Iceland, located just below the Arctic Circle, offers some of the best viewing opportunities from September to March. The lights appear as dancing curtains of green, pink, purple, and red across the night sky. The best viewing requires dark, clear skies away from city lights. Iceland\'s dramatic landscape of glaciers, volcanoes, and geothermal hot springs provides a stunning backdrop for this celestial phenomenon. The lights have inspired countless myths and legends throughout history.',
    image: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73',
    latitude: 64.1466,
    longitude: -21.9426,
    openingHours: 'Best viewing: September-March, 9 PM-2 AM'
  },
  {
    _id: '21',
    name: 'Angkor Wat',
    country: 'Cambodia',
    state: 'Siem Reap',
    category: 'Archaeological',
    description: 'Angkor Wat is the largest religious monument in the world, originally constructed as a Hindu temple dedicated to Vishnu in the early 12th century. Later transformed into a Buddhist temple, it represents the pinnacle of Khmer architecture. The temple complex covers 162.6 hectares and features intricate bas-reliefs depicting Hindu epics and historical events. The iconic five lotus-shaped towers symbolize Mount Meru, the home of the gods in Hindu mythology. Sunrise at Angkor Wat, with the temple silhouetted against the dawn sky, is one of the most photographed scenes in Southeast Asia.',
    image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24',
    latitude: 13.4125,
    longitude: 103.8670,
    openingHours: '5:00 AM - 5:30 PM (Daily)'
  },
  {
    _id: '22',
    name: 'Victoria Falls',
    country: 'Zimbabwe',
    state: 'Matabeleland North',
    category: 'Nature',
    description: 'Victoria Falls, known locally as Mosi-oa-Tunya ("The Smoke That Thunders"), is one of the world\'s largest waterfalls. The Zambezi River plunges 108 meters into a narrow gorge, creating a spectacular curtain of water over 1,700 meters wide. During peak flow, over 500 million liters of water cascade over the falls every minute, creating a mist visible from 50 kilometers away. The surrounding rainforest, sustained by the constant spray, is home to unique plant species. Activities include bungee jumping from the Victoria Falls Bridge, white-water rafting, and scenic helicopter flights.',
    image: 'https://images.unsplash.com/photo-1484318571209-661cf29a69c3',
    latitude: -17.9243,
    longitude: 25.8572,
    openingHours: '6:00 AM - 6:00 PM (Daily)'
  },
  {
    _id: '23',
    name: 'Hagia Sophia',
    country: 'Turkey',
    state: 'Istanbul',
    category: 'Historical',
    description: 'Hagia Sophia, meaning "Holy Wisdom," is a masterpiece of Byzantine architecture built in 537 AD. For nearly 1,000 years, it was the world\'s largest cathedral before being converted into a mosque in 1453. The massive dome, 31 meters in diameter, appears to float above the structure, supported by innovative pendentives. The interior features stunning mosaics depicting Christian iconography, alongside Islamic calligraphy. Currently functioning as a mosque, it remains one of Istanbul\'s most visited landmarks, representing the city\'s rich multicultural heritage spanning Byzantine, Ottoman, and modern Turkish periods.',
    image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b',
    latitude: 41.0086,
    longitude: 28.9802,
    openingHours: '9:00 AM - 7:00 PM (Closed during prayer times)'
  },
  {
    _id: '24',
    name: 'Bali Rice Terraces',
    country: 'Indonesia',
    state: 'Bali',
    category: 'Nature',
    description: 'The Tegallalang Rice Terraces showcase Bali\'s ancient Subak irrigation system, a UNESCO-recognized cultural landscape dating back to the 9th century. These emerald-green stepped paddies cascade down hillsides, creating a stunning visual spectacle that changes with the seasons. The traditional cooperative water management system reflects the Balinese philosophical concept of Tri Hita Karana, which seeks harmony among people, nature, and the spiritual realm. Visitors can walk through the terraces on narrow pathways, observe farmers at work, and enjoy panoramic views from various vantage points. The area also offers traditional Balinese swings and cafes overlooking the paddies.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    latitude: -8.4095,
    longitude: 115.1889,
    openingHours: '8:00 AM - 6:00 PM (Daily)'
  },
  {
    _id: '25',
    name: 'Alhambra',
    country: 'Spain',
    state: 'Granada',
    category: 'Historical',
    description: 'The Alhambra is a stunning palace and fortress complex representing the pinnacle of Moorish architecture in Spain. Built primarily in the 13th and 14th centuries during the Nasrid Dynasty, it features intricate Islamic geometric patterns, arabesques, and calligraphy. The complex includes the Nasrid Palaces with their famous Court of the Lions, the Generalife gardens with their sophisticated irrigation systems, and the Alcazaba fortress. The interplay of light, water, and architecture creates an atmosphere of serene beauty. The detailed stucco work and colorful tile mosaics demonstrate the advanced artistic and mathematical knowledge of medieval Islamic civilization.',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047',
    latitude: 37.1760,
    longitude: -3.5881,
    openingHours: '8:30 AM - 8:00 PM (Daily, advance booking required)'
  },
  {
    _id: '26',
    name: 'Milford Sound',
    country: 'New Zealand',
    state: 'South Island',
    category: 'Nature',
    description: 'Milford Sound is a fiord carved by glaciers during the ice ages, creating dramatic cliffs rising 1,200 meters from the sea. Rudyard Kipling called it the "eighth wonder of the world." The fiord receives an average of 182 rainy days per year, creating hundreds of temporary waterfalls that cascade down the sheer rock faces. Mitre Peak, the fiord\'s most iconic landmark, rises 1,692 meters directly from the water. The area is home to fur seals, penguins, and dolphins. Visitors can experience the fiord by boat cruise, kayak, or scenic flight, each offering unique perspectives of this pristine wilderness.',
    image: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad',
    latitude: -44.6717,
    longitude: 167.9261,
    openingHours: 'Open 24 hours (Tours operate 8 AM - 5 PM)'
  },
  {
    _id: '27',
    name: 'Forbidden City',
    country: 'China',
    state: 'Beijing',
    category: 'Historical',
    description: 'The Forbidden City served as the imperial palace for 24 emperors during the Ming and Qing dynasties from 1420 to 1912. This vast complex covers 72 hectares and contains 980 buildings with 8,704 rooms, making it the world\'s largest palace complex. The architecture follows strict hierarchical principles, with yellow roof tiles (reserved for the emperor) and intricate decorations symbolizing imperial power. The palace is surrounded by a 52-meter-wide moat and a 10-meter-high wall. Today, it houses the Palace Museum with an extensive collection of Chinese art and artifacts, offering insights into five centuries of imperial Chinese history.',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d',
    latitude: 39.9163,
    longitude: 116.3972,
    openingHours: '8:30 AM - 5:00 PM (Closed Mondays)'
  },
  {
    _id: '28',
    name: 'Santorini Caldera',
    country: 'Greece',
    state: 'Cyclades',
    category: 'Nature',
    description: 'The Santorini Caldera was formed by one of the largest volcanic eruptions in recorded history around 1600 BC, which may have contributed to the decline of the Minoan civilization. The crescent-shaped island offers breathtaking views of the submerged caldera, with villages like Oia and Fira perched on 300-meter-high cliffs. The unique volcanic soil produces exceptional wines, particularly the indigenous Assyrtiko grape. The island features distinctive beaches with black, red, and white volcanic sand. Sunset in Oia is world-famous, drawing thousands of visitors who gather to watch the sun sink into the Aegean Sea, painting the white-washed buildings in golden hues.',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e',
    latitude: 36.4618,
    longitude: 25.3753,
    openingHours: 'Open 24 hours'
  },
  {
    _id: '29',
    name: 'Yellowstone National Park',
    country: 'United States',
    state: 'Wyoming',
    category: 'Nature',
    description: 'Yellowstone, established in 1872, is the world\'s first national park and sits atop a supervolcano. The park contains over half of the world\'s geothermal features, including the famous Old Faithful geyser which erupts approximately every 90 minutes. The Grand Prismatic Spring, the largest hot spring in the United States, displays vibrant rainbow colors created by heat-loving bacteria. Yellowstone is home to the largest concentration of mammals in the lower 48 states, including grizzly bears, wolves, bison, and elk. The park spans 2.2 million acres across three states, featuring dramatic canyons, alpine rivers, lush forests, and the stunning Yellowstone Falls.',
    image: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94',
    latitude: 44.4280,
    longitude: -110.5885,
    openingHours: 'Open 24 hours (Some roads seasonal)'
  },
  {
    _id: '30',
    name: 'Chichen Itza',
    country: 'Mexico',
    state: 'Yucatan',
    category: 'Archaeological',
    description: 'Chichen Itza was one of the largest Maya cities and remains one of the most visited archaeological sites in Mexico. The iconic El Castillo pyramid, also known as the Temple of Kukulcan, demonstrates the Maya\'s advanced astronomical knowledge. During the spring and autumn equinoxes, the setting sun creates the illusion of a serpent descending the pyramid\'s steps. The site also features the Great Ball Court, the largest in Mesoamerica, where ritual ball games were played. The Sacred Cenote was used for sacrificial offerings to the rain god Chaac. Chichen Itza represents a fusion of Maya and Toltec architectural styles and was designated a UNESCO World Heritage Site in 1988.',
    image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de',
    latitude: 20.6843,
    longitude: -88.5678,
    openingHours: '8:00 AM - 5:00 PM (Daily)'
  }
];

// Controller to get all places
const getPlaces = async (req, res) => {
  try {
    const { country, category } = req.query;

    let places = [];
    try {
      const filter = {};
      if (country) filter.country = country;
      if (category) filter.category = category;

      places = await Place.find(filter);
    } catch (dbError) {
      console.log('MongoDB unavailable, using mock data');
      places = mockPlaces;

      if (country) {
        places = places.filter(p => p.country === country);
      }
      if (category) {
        places = places.filter(p => p.category === category);
      }
    }

    res.status(200).json(places);
  } catch (error) {
    console.error('Error fetching places:', error);
    res.status(500).json({ message: 'Error fetching places', error });
  }
};

// Controller to get a place by ID
const getPlaceById = async (req, res) => {
  try {
    const { id } = req.params;

    let place = null;
    try {
      place = await Place.findById(id);
    } catch (dbError) {
      console.log('MongoDB unavailable, using mock data');
      place = mockPlaces.find(p => p._id === id);
    }

    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    res.status(200).json(place);
  } catch (error) {
    console.error('Error fetching place:', error);
    res.status(500).json({ message: 'Error fetching place', error });
  }
};

// Export the controllers
module.exports = {
  getPlaces,
  getPlaceById,
  mockPlaces // Export mock data for other controllers to use
};