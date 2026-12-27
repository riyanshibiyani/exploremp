// Run with: npm run seed
// Populates the database with sample tourist places (Madhya Pradesh themed).
require("dotenv").config();
const mongoose = require("mongoose");
const Place = require("./models/Place");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/exploremp";

// Full list of places (expanded to cover many districts of Madhya Pradesh)
const places = [
  {
    name: "Khajuraho Group of Monuments",
    location: "Khajuraho, Madhya Pradesh",
    district: "Chhatarpur",
    category: "Historical",
    shortDescription: "Iconic sandstone temples famous for intricate carvings.",
    fullDescription: "Built by the Chandela dynasty between the 9th and 12th centuries, the Khajuraho temples are a UNESCO World Heritage Site renowned for their exquisite sandstone carvings depicting mythology, daily life, and art. The Western Group of temples is the largest and best-preserved cluster, and a sound-and-light show is held here every evening.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/1_Khajuraho.jpg/960px-1_Khajuraho.jpg",
    rating: 5,
    openingTime: "6:00 AM - 6:00 PM"
  },
  {
    name: "Kanha National Park",
    location: "Mandla, Madhya Pradesh",
    district: "Mandla",
    category: "Nature",
    shortDescription: "Lush sal and bamboo forests, home to the Bengal tiger.",
    fullDescription: "One of India's largest and most well-maintained national parks, Kanha inspired Rudyard Kipling's 'The Jungle Book'. Spread across rolling meadows and dense sal forests, it shelters tigers, leopards, the rare barasingha deer, and over 300 species of birds. Jeep safaris run in the early morning and late afternoon.",
    image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80",
    rating: 5,
    openingTime: "5:30 AM - 11:00 AM, 3:00 PM - 5:30 PM"
  },
  {
    name: "Omkareshwar Temple",
    location: "Khandwa, Madhya Pradesh",
    district: "Khandwa",
    category: "Religious",
    shortDescription: "Sacred island temple holding one of the 12 Jyotirlingas.",
    fullDescription: "Set on a Narmada river island shaped like the sacred 'Om' symbol, Omkareshwar houses one of the twelve Jyotirlingas of Lord Shiva. Pilgrims cross a bridge over the river to reach the temple, and the evening aarti draws large crowds. The surrounding ghats and river views make it a peaceful place to visit.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Omkareswar_Jyotirlinga.jpg/960px-Omkareswar_Jyotirlinga.jpg",
    rating: 4,
    openingTime: "5:00 AM - 9:00 PM"
  },
  {
    name: "Bhedaghat Marble Rocks",
    location: "Jabalpur, Madhya Pradesh",
    district: "Jabalpur",
    category: "Nature",
    shortDescription: "Towering marble cliffs along the Narmada river.",
    fullDescription: "At Bhedaghat, the Narmada river cuts through tall cliffs of white marble, creating a dramatic gorge best seen on a boat ride at sunset when the rocks glow in shades of pink and gold. Nearby, the Dhuandhar Falls thunders down in a cloud of mist, and a ropeway offers aerial views of the falls.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    rating: 4,
    openingTime: "6:00 AM - 6:30 PM"
  },
  {
    name: "Bandhavgarh National Park",
    location: "Umaria, Madhya Pradesh",
    district: "Umaria",
    category: "Adventure",
    shortDescription: "High-density tiger reserve with ancient hilltop fort.",
    fullDescription: "Bandhavgarh has one of the highest densities of Bengal tigers in India, along with leopards, deer, and langurs. An ancient fort crowns the highest hill in the park, said to be over 2,000 years old, with rock-cut caves and old temples scattered through the forest. Safaris are conducted by jeep in designated zones.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Bengal_tiger_%28Panthera_tigris_tigris%29%2C_Bandhavgarh_National_Park.jpg/960px-Bengal_tiger_%28Panthera_tigris_tigris%29%2C_Bandhavgarh_National_Park.jpg",
    rating: 5,
    openingTime: "6:00 AM - 11:00 AM, 2:30 PM - 6:00 PM"
  },
  {
    name: "Sanchi Stupa",
    location: "Sanchi, Madhya Pradesh",
    district: "Raisen",
    category: "Historical",
    shortDescription: "Ancient Buddhist monument commissioned by Emperor Ashoka.",
    fullDescription: "The Great Stupa at Sanchi is one of the oldest stone structures in India, originally built by Emperor Ashoka in the 3rd century BCE. Its four elaborately carved gateways narrate scenes from the life of the Buddha. The surrounding complex includes monasteries, temples, and pillars spanning over a thousand years of history.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Sanchi_Stupa_TORANAS_Entry_Gate3.jpg/960px-Sanchi_Stupa_TORANAS_Entry_Gate3.jpg",
    rating: 4,
    openingTime: "8:00 AM - 6:00 PM"
  },
  {
    name: "Pachmarhi Hill Station",
    location: "Pachmarhi, Madhya Pradesh",
    district: "Hoshangabad",
    category: "Adventure",
    shortDescription: "Satpura hill station with waterfalls, caves, and trekking trails.",
    fullDescription: "Known as the 'Queen of Satpura', Pachmarhi is Madhya Pradesh's only hill station, ringed by forested hills, waterfalls, and rock formations. Popular spots include Bee Falls, Pandav Caves, and Dhoopgarh, the highest point in the Satpura range, famous for its sunset views. It's a favourite base for trekking and cave exploration.",
    image: "https://images.unsplash.com/photo-1501554728187-ce583db33af7?w=800&q=80",
    rating: 4,
    openingTime: "Open all day"
  },
  {
    name: "Maheshwar Ghat",
    location: "Maheshwar, Madhya Pradesh",
    district: "Khargone",
    category: "Religious",
    shortDescription: "Riverside ghats and fort town on the banks of the Narmada.",
    fullDescription: "Maheshwar sits gracefully on the banks of the Narmada, its stone ghats and fort built during the reign of Rani Ahilyabai Holkar in the 18th century. The town is dotted with temples, and a gentle boat ride at dawn or dusk reveals the ghats in beautiful light. Maheshwar is also known for its handwoven Maheshwari sarees.",
    image: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=800&q=80",
    rating: 4,
    openingTime: "5:00 AM - 8:00 PM"
  },
  {
    name: "Ujjain Mahakaleshwar Temple",
    location: "Ujjain, Madhya Pradesh",
    district: "Ujjain",
    category: "Religious",
    shortDescription: "One of the twelve Jyotirlingas, dedicated to Lord Shiva.",
    fullDescription: "Mahakaleshwar Temple is an ancient shrine where the Shiva Linga is believed to be self‑manifested. The temple sees thousands of pilgrims daily, especially during the Bhasma Aarti at dawn.",
    image: "https://images.unsplash.com/photo-1525610553991-2bede1a236e3?w=800&q=80",
    rating: 5,
    openingTime: "4:00 AM - 10:00 PM"
  },
  {
    name: "Gwalior Fort",
    location: "Gwalior, Madhya Pradesh",
    district: "Gwalior",
    category: "Historical",
    shortDescription: "Massive hilltop fort with palaces, temples, and museums.",
    fullDescription: "The UNESCO‑listed Gwalior Fort, also known as the 'Gibraltar of India', houses the iconic Man Singh Palace, Saas‑Bahu temples, and a museum of royal artifacts. Its walls offer panoramic views of the city.",
    image: "https://images.unsplash.com/photo-1477363894262-8ec30787b8cf?w=800&q=80",
    rating: 5,
    openingTime: "9:00 AM - 5:30 PM"
  },
  {
    name: "Bhojpur Temple",
    location: "Bhojpur, Madhya Pradesh",
    district: "Bhojpur",
    category: "Historical",
    shortDescription: "Ancient Shiva temple with the world’s tallest lingam.",
    fullDescription: "The Chandela‑built Bhojpur Temple features a massive Shiva lingam (≈20 m high) and exquisite stone carvings representing mythological scenes. The temple is perched on a hill offering sweeping vistas.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    rating: 4,
    openingTime: "6:00 AM - 6:00 PM"
  },
  {
    name: "Bundi Palace",
    location: "Bundi, Rajasthan (near MP border)",
    district: "Bundi",
    category: "Historical",
    shortDescription: "Ornate palace and step‑wells on the Chambal river.",
    fullDescription: "While technically in Rajasthan, Bundi is a short drive from MP’s border and often visited with a Madhya Pradesh itinerary. The palace showcases intricate frescoes, and the nearby step‑wells (baoris) are a photographer’s delight.",
    image: "https://images.unsplash.com/photo-1589453618932-13296f367620?w=800&q=80",
    rating: 4,
    openingTime: "9:30 AM - 5:30 PM"
  },
  {
    name: "Panna National Park",
    location: "Panna, Madhya Pradesh",
    district: "Panna",
    category: "Nature",
    shortDescription: "Tiger reserve set among rugged hills and waterfalls.",
    fullDescription: "Panna is a lesser‑known but pristine tiger habitat, featuring steep gorges, the Ken River, and cascading waterfalls. Jungle safaris and boat rides on the river reveal its raw beauty.",
    image: "https://images.unsplash.com/photo-1512154799279-ca9ba9e7e80e?w=800&q=80",
    rating: 4,
    openingTime: "6:00 AM - 11:00 AM, 2:30 PM - 6:00 PM"
  },
  {
    name: "Satpura National Park",
    location: "Narmadapuram, Madhya Pradesh",
    district: "Narmadapuram",
    category: "Adventure",
    shortDescription: "Wilderness retreat with trekking, wildlife, and river cruising.",
    fullDescription: "Satpura offers a blend of wildlife spotting (tiger, leopard, wild dog) and eco‑tourism activities like trekking, canoeing on the Bhedaghat and Narmada rivers, and visits to tribal villages.",
    image: "https://images.unsplash.com/photo-1500534623217-0cb375617b13?w=800&q=80",
    rating: 5,
    openingTime: "6:00 AM - 6:00 PM"
  },
  {
    name: "Rani Durgavati Museum",
    location: "Jabalpur, MP",
    district: "Jabalpur",
    category: "Historical",
    shortDescription: "Museum housing artifacts from the Gond, Mahakoshal and Central Indian eras.",
    fullDescription: "The museum, named after the legendary queen Rani Durgavati, showcases sculptures, weapons, coins, and tribal art, offering a deep dive into the region’s cultural heritage.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Garuda%2C_11th_century%2C_Jabalpur._Rani_Durgavati_Museum%2C_Jabalpur%2C_Madhya_Pradesh.jpg/960px-Garuda%2C_11th_century%2C_Jabalpur._Rani_Durgavati_Museum%2C_Jabalpur%2C_Madhya_Pradesh.jpg",
    rating: 4,
    openingTime: "10:00 AM - 5:00 PM"
  },
  {
    name: "Madhya Pradesh Tribal Museum",
    location: "Bhopal, MP",
    district: "Bhopal",
    category: "Historical",
    shortDescription: "Displays tribal crafts, costumes, and lifestyle.",
    fullDescription: "Located on Bhopal’s lakeside promenade, the museum exhibits traditional tribal artifacts, jewelry, and musical instruments, highlighting the diverse indigenous cultures of MP.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Tribal_Museum_Bhopal_1.jpg/960px-Tribal_Museum_Bhopal_1.jpg",
    rating: 4,
    openingTime: "10:00 AM - 5:30 PM"
  },
  {
    name: "Bhimbetka Rock Shelters",
    location: "Raisen, MP",
    district: "Raisen",
    category: "Historical",
    shortDescription: "UNESCO site with prehistoric cave paintings.",
    fullDescription: "The Bhimbetka shelters contain over 1,500 rock paintings dating back 30,000 years, portraying early human life, hunting scenes, and religious rituals. The site is a treasure trove for archaeology enthusiasts.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Rock_Shelter_3%2C_Bhimbetka_01.jpg/960px-Rock_Shelter_3%2C_Bhimbetka_01.jpg",
    rating: 5,
    openingTime: "9:00 AM - 5:00 PM"
  },
  {
    name: "Taj-ul-Masjid",
    location: "Bhopal, Madhya Pradesh",
    district: "Bhopal",
    category: "Historical",
    shortDescription: "Iconic mosque with grand arches and minarets.",
    fullDescription: "Built in the 19th century by Sultan Jehangir, Taj-ul-Masjid is a masterpiece of Mughal architecture, featuring a massive dome, fluted minarets, and a courtyard that hosts daily prayers. Its marble façade and intricate detailing make it a must‑visit landmark in Bhopal.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Taj-ul-Masjid%2C_Bhopal%2C_India.jpg/960px-Taj-ul-Masjid%2C_Bhopal%2C_India.jpg",
    rating: 5,
    openingTime: "5:00 AM - 9:30 PM"
  },
  {
    name: "ISkCON Bhopal",
    location: "Bhopal, Madhya Pradesh",
    district: "Bhopal",
    category: "Religious",
    shortDescription: "Spiritual retreat with a temple and cultural activities.",
    fullDescription: "The International Society for Krishna Consciousness (ISKCON) in Bhopal offers beautiful temple architecture, daily kirtans, and a vegetarian restaurant. It serves as a hub for spiritual learning and community events.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Iskcon_Temple_Bhopal.jpg",
    rating: 4,
    openingTime: "6:00 AM - 8:00 PM"
  },
  {
    name: "Van Vihar National Park",
    location: "Bhopal, Madhya Pradesh",
    district: "Bhopal",
    category: "Adventure",
    shortDescription: "Urban wildlife sanctuary with safari and walking trails.",
    fullDescription: "Van Vihar National Park, located near the Upper Lake, provides a unique blend of a zoo and a national park. Visitors can spot leopards, sloth bears, and several bird species while enjoying boat rides on the lake and guided nature walks.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Blackbuck_in_Van_Vihar_National_Park_Bhopal_%282%29.jpg/960px-Blackbuck_in_Van_Vihar_National_Park_Bhopal_%282%29.jpg",
    rating: 5,
    openingTime: "6:00 AM - 6:00 PM"
  }
];

const districtHighlights = [
  ["Nalkheda Baglamukhi Temple", "Agar Malwa", "Religious", "Temple on the banks of the Lakhunder River, visited by devotees from across the region."],
  ["Katthiwara Hills", "Alirajpur", "Nature", "Scenic forested hills and rural landscapes in western Madhya Pradesh."],
  ["Amarkantak", "Anuppur", "Nature", "Pilgrimage town among the Maikal hills and the source region of the Narmada River."],
  ["Chanderi Fort", "Ashoknagar", "Historical", "Hilltop fort overlooking Chanderi, a historic town known for its monuments and handloom."],
  ["Kanha National Park - Mukki Gate", "Balaghat", "Adventure", "A popular entry point for wildlife safaris in the Kanha tiger reserve."],
  ["Bawangaja Jain Tirth", "Barwani", "Religious", "Jain pilgrimage site in the Satpura hills, known for its monumental statue."],
  ["Muktagiri Jain Temples", "Betul", "Religious", "Cluster of Jain temples set among forested hills and waterfalls."],
  ["Ater Fort", "Bhind", "Historical", "Historic fort near the Chambal River, with old gateways and views over the ravines."],
  ["Asirgarh Fort", "Burhanpur", "Historical", "Historic hill fort overlooking the route between the Deccan and northern India."],
  ["Patalkot Valley", "Chhindwara", "Nature", "Remote horseshoe-shaped valley of forested hills and tribal villages."],
  ["Kundalpur Jain Temples", "Damoh", "Religious", "Important Jain pilgrimage complex with temples set on a low hill."],
  ["Pitambara Peeth", "Datia", "Religious", "Well-known Shakti shrine and temple complex in Datia."],
  ["Chamunda Tekri", "Dewas", "Religious", "Hilltop shrine reached by steps, with broad views over Dewas."],
  ["Mandu", "Dhar", "Historical", "Historic plateau city with palaces, gateways, reservoirs, and Afghan-era architecture."],
  ["Ghughua Fossil National Park", "Dindori", "Nature", "Fossil park preserving ancient plant fossils in a forested setting."],
  ["Bajrangarh Fort", "Guna", "Historical", "Hilltop fort ruins near Guna with historic gates and views of the surrounding countryside."],
  ["Siddhnath Temple, Handia", "Harda", "Religious", "Historic riverside temple on the Narmada at Handia."],
  ["Patalpani Waterfall", "Indore", "Nature", "Seasonal waterfall and green valley popular for day trips from Indore."],
  ["Devjhiri", "Jhabua", "Religious", "Local pilgrimage spot with a sacred spring and temple in a peaceful setting."],
  ["Vijayraghavgarh Fort", "Katni", "Historical", "Fort complex on a hill near Vijayraghavgarh, surrounded by forest and countryside."],
  ["Maa Sharda Devi Temple", "Maihar", "Religious", "Hilltop temple reached by stairs or ropeway and a major regional pilgrimage site."],
  ["Purva Waterfall", "Mauganj", "Nature", "Waterfall on the Mahana River, best visited during and just after the monsoon."],
  ["Pashupatinath Temple", "Mandsaur", "Religious", "Temple on the banks of the Shivna River, famous for its distinctive Shiva image."],
  ["Bateshwar Temple Complex", "Morena", "Historical", "Restored group of sandstone temples set among the ravines of the Chambal region."],
  ["Barman Ghat", "Narsinghpur", "Religious", "Narmada river ghat with temples and seasonal fairs near Gadarwara."],
  ["Narsingh Temple", "Narsinghpur", "Religious", "A temple in Narsinghpur town dedicated to Lord Narasimha, an important local place of worship."],
  ["Gandhi Sagar Reservoir", "Mandsaur", "Nature", "Large reservoir and surrounding protected landscape on the Chambal River."],
  ["Orchha Fort Complex", "Niwari", "Historical", "Palaces, temples, and cenotaphs set beside the Betwa River."],
  ["Jam Sawali Hanuman Temple", "Pandhurna", "Religious", "Popular Hanuman temple visited by pilgrims from Madhya Pradesh and Maharashtra."],
  ["Narsinghgarh Fort", "Rajgarh", "Historical", "Historic fort overlooking Narsinghgarh and its surrounding hills."],
  ["Sailana Cactus Garden", "Ratlam", "Nature", "Garden displaying a large collection of cacti and succulents near Sailana."],
  ["Rewa Fort", "Rewa", "Historical", "Historic fort and palace complex associated with the former princely state of Rewa."],
  ["Rahatgarh Waterfall", "Sagar", "Nature", "Waterfall and rocky gorge near Rahatgarh, especially scenic in the monsoon."],
  ["Bharhut Stupa Site", "Satna", "Historical", "Archaeological site associated with the ancient Buddhist stupa of Bharhut."],
  ["Salkanpur Temple", "Sehore", "Religious", "Hilltop shrine of Goddess Durga reached by a long stairway or ropeway."],
  ["Pench National Park - Seoni", "Seoni", "Adventure", "Wildlife reserve and safari destination in the forested Pench landscape."],
  ["Banganga Temple Complex", "Shahdol", "Religious", "Historic temple and water-tank complex in Shahdol."],
  ["Rajrajeshwari Temple", "Shajapur", "Religious", "Prominent local temple dedicated to Goddess Rajrajeshwari."],
  ["Kuno National Park", "Sheopur", "Nature", "Protected forest landscape known for wildlife conservation and guided visits."],
  ["Madhav National Park", "Shivpuri", "Adventure", "Forest and lake landscape with wildlife, walking routes, and safari experiences."],
  ["Sanjay-Dubri Tiger Reserve", "Sidhi", "Nature", "Forest reserve of sal and mixed woodland with wildlife and safari areas."],
  ["Rihand Reservoir", "Singrauli", "Nature", "Large reservoir surrounded by forested hills and scenic viewpoints."],
  ["Kundeshwar Temple", "Tikamgarh", "Religious", "Shiva temple beside the Jamdar River and a nearby seasonal waterfall."],
  ["Udayagiri Caves", "Vidisha", "Historical", "Rock-cut caves with early historic Hindu and Jain sculptures."],
];

const additionalPlaces = [
  ["Katthiwara Forest Trails", "Alirajpur", "Adventure", "Explore the forested hills and rural landscapes around Katthiwara; ask locally about routes and access."],
  ["Kapildhara Waterfall", "Anuppur", "Nature", "A scenic waterfall near Amarkantak, reached by a short walk through the surrounding forest."],
  ["Badal Mahal Gate", "Ashoknagar", "Historical", "A striking historic gateway in Chanderi, known for its stone architecture and old-town setting."],
  ["Gangulpara Waterfall", "Balaghat", "Nature", "A seasonal waterfall and picnic spot surrounded by green hills near Balaghat."],
  ["Nagalwadi Bhilat Dev Temple", "Barwani", "Religious", "A hilltop tribal pilgrimage site dedicated to Bhilat Dev, with wide views of the surrounding landscape."],
  ["Balajipuram Temple", "Betul", "Religious", "A prominent temple complex near Betul with distinctive architecture and landscaped grounds."],
  ["Vankhandeshwar Temple", "Bhind", "Religious", "An old Shiva temple in Bhind, traditionally associated with the city's historic landmarks."],
  ["Shahi Qila", "Burhanpur", "Historical", "A riverside Mughal-era fort complex associated with Burhanpur's history."],
  ["Raneh Falls", "Chhatarpur", "Nature", "A dramatic canyon and waterfall on the Ken River, best viewed when water levels and access are safe."],
  ["Tamia Viewpoints", "Chhindwara", "Nature", "Hilltop viewpoints over the Patalkot valley and forested Satpura ranges."],
  ["Singorgarh Fort", "Damoh", "Historical", "A historic hill fort within a forested landscape near Damoh."],
  ["Datia Palace (Govind Mahal)", "Datia", "Historical", "A multi-storey palace overlooking Datia, notable for its distinctive Bundela architecture."],
  ["Dewas Tekri", "Dewas", "Religious", "Twin hilltop shrines reached by steps, with views over Dewas and the surrounding plain."],
  ["Bagh Caves", "Dhar", "Historical", "Ancient Buddhist rock-cut caves known for their painted interiors and historic setting."],
  ["Devnala Waterfall", "Dindori", "Nature", "A forest waterfall and natural picnic destination; conditions are most favorable after the monsoon."],
  ["Hanuman Tekri", "Guna", "Religious", "A hilltop Hanuman shrine with a broad view of Guna and the surrounding countryside."],
  ["Jai Vilas Palace Museum", "Gwalior", "Historical", "A grand Scindia-era palace with museum galleries displaying royal collections and interiors."],
  ["Handia Narmada Ghat", "Harda", "Religious", "A riverside pilgrimage area on the Narmada, visited for its temples and ghats."],
  ["Rajwada Palace", "Indore", "Historical", "A landmark Holkar-era palace at the heart of Indore's old city and heritage district."],
  ["Lal Bagh Palace", "Indore", "Historical", "A former Holkar royal residence with ornate interiors and landscaped grounds."],
  ["Khajrana Ganesh Temple", "Indore", "Religious", "One of Indore's best-known temples, dedicated to Lord Ganesha and visited by devotees daily."],
  ["Ranjeet Hanuman Temple", "Indore", "Religious", "A well-known Hanuman temple in Indore, visited by devotees for worship and religious festivals."],
  ["Ralamandal Wildlife Sanctuary", "Indore", "Nature", "A forest sanctuary on the outskirts of Indore with walking trails and seasonal wildlife viewing."],
  ["Madan Mahal Fort", "Jabalpur", "Historical", "A compact hilltop fort linked to the Gond rulers, with views over Jabalpur."],
  ["Chausath Yogini Temple", "Jabalpur", "Historical", "An ancient circular hilltop temple near Bhedaghat overlooking the Narmada valley."],
  ["Meghnagar Hills", "Jhabua", "Nature", "Rural hill scenery and forested landscapes around Meghnagar; confirm local access before visiting."],
  ["Roopnath Temple", "Katni", "Religious", "A historic Shiva pilgrimage site near Bahoriband, set among rocky hills and natural pools."],
  ["Dada Dhuniwale Darbar", "Khandwa", "Religious", "A well-known spiritual site in Khandwa associated with the revered saint Dada Dhuniwale."],
  ["Navdatoli Archaeological Site", "Khargone", "Historical", "An archaeological site near Maheshwar with remains from ancient settlements along the Narmada."],
  ["Alha Deo Temple", "Maihar", "Religious", "A local shrine on the Maihar hills, associated with regional traditions and pilgrimage routes."],
  ["Ramnagar Fort", "Mandla", "Historical", "Historic fort and palace ruins near Mandla, set beside the Narmada River."],
  ["Deur Kothar Buddhist Stupas", "Mauganj", "Historical", "An archaeological site with ancient Buddhist stupas and remains in the Rewa region."],
  ["Gandhi Sagar Sanctuary", "Mandsaur", "Nature", "A protected landscape around the Gandhi Sagar reservoir with opportunities for wildlife viewing."],
  ["Mitawali Chausath Yogini Temple", "Morena", "Historical", "A circular hilltop temple in the Chambal region, renowned for its distinctive architecture."],
  ["Bee Falls", "Narmadapuram", "Nature", "A popular forest waterfall in Pachmarhi, reached by a steep trail; check conditions before the walk."],
  ["Bhadwa Mata Temple", "Neemuch", "Religious", "A popular regional temple visited by devotees, especially during local festivals."],
  ["Ram Raja Temple", "Niwari", "Religious", "A distinctive Orchha shrine where Lord Rama is worshipped as a king in a former palace."],
  ["Pandav Falls", "Panna", "Nature", "A forest waterfall and pool near Panna, especially scenic during and after the monsoon."],
  ["Raisen Fort", "Raisen", "Historical", "A hilltop fort with historic structures and panoramic views of the surrounding countryside."],
  ["Kalika Mata Temple", "Ratlam", "Religious", "A popular temple in Ratlam and an important destination during the Navratri festival."],
  ["Keoti Waterfall", "Rewa", "Nature", "A high waterfall on the Mahana River, surrounded by the escarpments of the Rewa plateau."],
  ["Lakha Banjara Lake", "Sagar", "Nature", "A central city lake and promenade, popular for evening walks and views across Sagar."],
  ["Gupta Godavari Caves", "Satna", "Religious", "A pair of limestone caves near Chitrakoot with a stream flowing through the inner cave."],
  ["Kubereshwar Dham", "Sehore", "Religious", "A well-known Shiva temple and pilgrimage destination near Sehore."],
  ["Dal Sagar Lake", "Seoni", "Nature", "A city lake in Seoni with waterside paths and views across the town."],
  ["Virateshwar Temple", "Shahdol", "Historical", "An ancient temple at Sohagpur known for its stone architecture and historic sculptures."],
  ["Mangalnath Mahadev Temple", "Shajapur", "Religious", "A local Shiva temple and pilgrimage destination in the Shajapur area."],
  ["Kuno River Landscape", "Sheopur", "Nature", "River and forest scenery around the Kuno landscape; follow park rules and local access guidance."],
  ["Chhatri Complex", "Shivpuri", "Historical", "Memorial cenotaphs set among gardens and water features, built in memory of the Scindia rulers."],
  ["Bardi Waterfall", "Sidhi", "Nature", "A seasonal waterfall in Sidhi district, best visited after checking current road and weather conditions."],
  ["Jwalamukhi Temple", "Singrauli", "Religious", "A well-known regional temple and pilgrimage place in Singrauli."],
  ["Kundeshwar Waterfall", "Tikamgarh", "Nature", "A seasonal waterfall near Kundeshwar Temple, particularly attractive during the monsoon."],
  ["Heliodorus Pillar", "Vidisha", "Historical", "An ancient stone pillar at Besnagar, an important landmark in the history of the region."],
  ["Bhojtal (Upper Lake)", "Bhopal", "Nature", "Bhopal's historic lake, with boating, waterfront viewpoints, and sunset scenery."],
  ["Gauhar Mahal", "Bhopal", "Historical", "A heritage palace near the old city, reflecting a blend of Hindu and Mughal architectural styles."],
  ["Sarafa and Rajwada Heritage Walk", "Indore", "Historical", "Explore the historic lanes, old bazaars, and Holkar-era landmarks around Rajwada on foot."],
  ["Dhoopgarh", "Narmadapuram", "Nature", "The highest point in the Satpura range, known for forest scenery and sunset views near Pachmarhi."],
  ["Ram Ghat", "Ujjain", "Religious", "A historic bathing ghat on the Shipra River and a central gathering place during religious festivals."],
  ["Kal Bhairav Temple", "Ujjain", "Religious", "An ancient Ujjain temple dedicated to Kal Bhairav, visited by devotees throughout the year."],
  ["Shipra River Landscape", "Ujjain", "Nature", "Riverside scenery along the Shipra in Ujjain, with ghats and open views; water activities and access vary by season."],
  ["Gambhir Dam", "Ujjain", "Nature", "A reservoir landscape near Ujjain with open water and surrounding countryside; check local access and conditions before visiting."],
  ["Panchkroshi Parikrama Walking Route", "Ujjain", "Adventure", "A traditional long-distance walking circuit around Ujjain. This is a pilgrimage route rather than a managed adventure attraction; plan the route, season, water, and rest stops with current local guidance."],
  ["Vedh Shala (Jantar Mantar)", "Ujjain", "Historical", "A historic observatory built by Maharaja Jai Singh II, with large instruments used to study the movement of celestial bodies."],
  ["Kaliadeh Palace", "Ujjain", "Historical", "A historic palace on the Shipra River, known for its old pavilions, inscriptions, and riverside setting."],
  ["Bargi Dam", "Jabalpur", "Nature", "A reservoir on the Narmada with boating and water views; check seasonal activities and access."],
  ["Shesh Shaiya", "Umaria", "Historical", "A rock-carved reclining Vishnu figure inside Bandhavgarh's forested historic landscape."],
  ["Chaturbhuj Temple", "Niwari", "Historical", "A striking Orchha temple with a tall silhouette overlooking the town's palace complex."],
  ["Padawali Temple Complex", "Morena", "Historical", "A fortified temple complex with intricate carvings near the famous Bateshwar temples."],
  ["Chitrakoot Ghats", "Satna", "Religious", "Riverside ghats and temples on the Mandakini River, visited by pilgrims and travelers."],
  ["Krishnapura Chhatris", "Indore", "Historical", "Holkar-era cenotaphs beside the Kahn River, known for their carved stonework and evening illumination."],
  ["Kanch Mandir", "Indore", "Religious", "Jain temple whose walls, ceilings, and pillars are decorated with intricate glass and mirror mosaics."],
  ["Annapurna Temple", "Indore", "Religious", "A prominent Indore temple dedicated to Annapurna, with a richly decorated entrance and a large temple complex."],
  ["Pitreshwar Hanuman Dham", "Indore", "Religious", "Temple complex in the Pitra Parvat area, known for its monumental Hanuman statue and hilltop setting."],
  ["Sirpur Lake", "Indore", "Nature", "Urban wetland and bird habitat recognized for migratory and resident waterbirds."],
  ["Tincha Falls", "Indore", "Nature", "Seasonal waterfall near Simrol, especially scenic during the monsoon; check local access and safety conditions."],
  ["Jam Gate", "Indore", "Adventure", "Historic hill pass on the Mhow-Mandleshwar road, popular for its winding drive and views over the Narmada valley."],
  ["Ralamandal Hill Trail", "Indore", "Adventure", "A short hill walk in Ralamandal Wildlife Sanctuary with forest scenery and seasonal viewpoints."],
  ["Patalpani Waterfall Trail", "Indore", "Adventure", "A day-trip and short hike to the Patalpani gorge; follow local safety advice and avoid the gorge during heavy rain."],
  ["Gutkeshwar Mahadev Temple", "Indore", "Religious", "A historic Shiva temple at Devguradia, known for its sacred water tank and distinctive setting."],
];

const districtCatalogAdditions = [
  ["Baijnath Mahadev Temple", "Agar Malwa", "Religious", "A historic Shiva temple in Agar, known for its traditional stone architecture and annual fair."],
  ["Chandrashekhar Azad Nagar", "Alirajpur", "Historical", "A memorial and local heritage stop associated with freedom fighter Chandrashekhar Azad."],
  ["Narmada Udgam Temple", "Anuppur", "Religious", "Temple complex at the Narmada's source in Amarkantak, an important pilgrimage destination."],
  ["Koshak Mahal", "Ashoknagar", "Historical", "An unfinished 15th-century structure near Chanderi, notable for its unusual four-part plan."],
  ["Lanji Fort", "Balaghat", "Historical", "Fortified historic site near Lanji with old temples and stone remains."],
  ["Narmada Ghat, Barwani", "Barwani", "Nature", "Riverside views and ghats along the Narmada near Barwani; check local access and seasonal water conditions."],
  ["Balajipuram", "Betul", "Religious", "A large temple complex near Betul, visited for its shrines and distinctive temple grounds."],
  ["Dargah-e-Hakimi", "Burhanpur", "Religious", "A major Dawoodi Bohra pilgrimage complex in Burhanpur, known for its religious and architectural significance."],
  ["Maharaja Chhatrasal Museum", "Chhatarpur", "Historical", "Museum near the old Dhubela palace complex displaying regional history and archaeological collections."],
  ["Chota Mahadev Cave", "Chhindwara", "Religious", "A cave shrine near Tamia in the Satpura hills, visited by local pilgrims and nature travelers."],
  ["Nohta Jain Temple", "Damoh", "Historical", "An old Jain temple site near Nohta, known for its carved stone architecture."],
  ["Sonagiri Jain Temples", "Datia", "Religious", "Hilltop cluster of white Jain temples near Datia and an important pilgrimage circuit stop."],
  ["Kavadia Hills", "Dewas", "Nature", "Distinctive basalt rock formations in the Bagli region, best visited with local access guidance."],
  ["Jahaz Mahal", "Dhar", "Historical", "A landmark palace in Mandu, set between two lakes and celebrated for its elegant medieval architecture."],
  ["Karakot Waterfall", "Dindori", "Nature", "A forest waterfall in the Dindori region, most scenic after the monsoon; check local road conditions."],
  ["Madhusudangarh Fort", "Guna", "Historical", "Historic fort and old town in the Guna district, reflecting the region's princely-era history."],
  ["Teli Ka Mandir", "Gwalior", "Historical", "A tall early-medieval temple inside Gwalior Fort, notable for its distinctive architectural blend."],
  ["Makdai Fort", "Harda", "Historical", "Historic fort associated with the former Makdai princely state, set amid the forests of the region."],
  ["Gandhi Hall", "Indore", "Historical", "An Indo-Gothic city landmark and public hall, known for its clock tower and prominent white-stone facade."],
  ["Dumna Nature Reserve", "Jabalpur", "Nature", "Urban nature reserve with woodland, lake scenery, and wildlife viewing on Jabalpur's outskirts."],
  ["Meghnagar Jain Temple", "Jhabua", "Religious", "A regional Jain pilgrimage stop in Meghnagar; confirm opening hours and visitor access locally."],
  ["Nagchun Dam", "Khandwa", "Nature", "A reservoir and green picnic landscape near Khandwa, especially pleasant outside peak summer."],
  ["Navdatoli", "Khargone", "Historical", "An archaeological settlement site near Maheshwar with remains from ancient Narmada Valley cultures."],
  ["Sahastradhara", "Mandla", "Nature", "Rocky Narmada river channels and rapids near Mandla, especially scenic in the post-monsoon season."],
  ["Hinglajgarh Fort", "Mandsaur", "Historical", "Historic hill fort and archaeological landscape in the Mandsaur region."],
  ["Govindgarh Palace", "Mauganj", "Historical", "A historic palace beside Govindgarh Lake, associated with the former Rewa princely state."],
  ["Kakanmath Temple", "Morena", "Historical", "A striking medieval Shiva temple at Sihoniya, known for its tall stone construction."],
  ["Chauragarh", "Narmadapuram", "Adventure", "A demanding hill climb in Satpura Tiger Reserve leading to a summit temple and panoramic views."],
  ["Sukhanandji Ashram", "Neemuch", "Religious", "A temple and pilgrimage site set in a rocky gorge near Jawad."],
  ["Lakshmi Narayan Temple", "Niwari", "Historical", "A historic Bundela-era temple at Orchha with murals and views over the surrounding landscape."],
  ["Baldeogarh Fort", "Tikamgarh", "Historical", "A Bundela-era fort overlooking Baldeogarh town and its surrounding countryside."],
  ["Bhojpur Shiva Temple", "Raisen", "Historical", "An unfinished 11th-century temple near Bhojpur, famous for its monumental Shiva lingam."],
  ["Jalpadevi Temple", "Rajgarh", "Religious", "A hill shrine near Narsinghgarh visited by local pilgrims and travelers."],
  ["Dholawad Dam", "Ratlam", "Nature", "A reservoir surrounded by low hills, popular for seasonal scenery and day visits."],
  ["Govindgarh Lake", "Rewa", "Nature", "A historic lake near Rewa associated with the former royal landscape and nearby viewpoints."],
  ["Rahatgarh Fort", "Sagar", "Historical", "A historic fort overlooking the Bina River valley near the Rahatgarh waterfall."],
  ["Bijasan Mata Temple", "Sehore", "Religious", "A hilltop shrine at Salkanpur, reached by steps or ropeway and visited by pilgrims throughout the year."],
  ["Pench National Park", "Seoni", "Nature", "A forest and wildlife reserve with safari routes and rich biodiversity; book through authorized park channels."],
  ["Mangalnath Temple", "Shajapur", "Religious", "A historic regional shrine in the Shajapur area; check local schedules before visiting."],
  ["Kuno National Park Safari", "Sheopur", "Adventure", "A guided wildlife safari in the Kuno landscape; visitor access and routes are controlled by park authorities."],
  ["Bhadiya Kund", "Shivpuri", "Nature", "A natural spring and bathing kund near Shivpuri's historic cenotaph landscape."],
  ["Orchha Wildlife Sanctuary", "Niwari", "Nature", "A riverside sanctuary along the Betwa with birdlife, forest walks, and seasonal wildlife viewing."],
  ["Bandhavgarh Fort", "Umaria", "Historical", "Ancient fort ruins inside Bandhavgarh National Park; access is subject to park rules and permissions."],
  ["Bija Mandal", "Vidisha", "Historical", "A historic temple complex at Vidisha with archaeological remains reflecting the area's layered religious history."],
];

const categoryImages = {
  Historical: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/1_Khajuraho.jpg/960px-1_Khajuraho.jpg",
  Nature: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Sirpur_Biodiversity_2.jpg/960px-Sirpur_Biodiversity_2.jpg",
  Religious: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Omkareswar_Jyotirlinga.jpg/960px-Omkareswar_Jyotirlinga.jpg",
  Adventure: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Raneh_Falls.jpg/960px-Raneh_Falls.jpg",
};

const canonicalPlaces = places
  .filter((place) => place.district !== "Bundi")
  .map((place) => ({
    ...place,
    district: place.district === "Hoshangabad"
      ? "Narmadapuram"
      : place.district === "Bhojpur"
        ? "Raisen"
        : place.district,
  }));

for (const [name, district, category, shortDescription] of [
  ...districtHighlights,
  ...additionalPlaces,
  ...districtCatalogAdditions,
]) {
  canonicalPlaces.push({
    name,
    location: `${name}, ${district}, Madhya Pradesh`,
    district,
    category,
    shortDescription,
    fullDescription: `${name} is a ${category.toLowerCase()} destination in ${district}, Madhya Pradesh. ${shortDescription} Check current local guidance for opening hours, access, and visitor facilities before travelling.`,
    image: categoryImages[category],
    rating: 4,
    openingTime: "Check locally before visiting",
    entryFee: "Not listed; please confirm with the venue before visiting.",
  });
}

for (const place of canonicalPlaces) {
  place.entryFee ||= "Not listed; please confirm with the venue before visiting.";
}

const sourcedImages = {
  "Madhya Pradesh Tribal Museum": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Tribal_Museum_Bhopal_1.jpg/960px-Tribal_Museum_Bhopal_1.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Tribal_Museum_Bhopal_1.jpg",
  },
  "Bhimbetka Rock Shelters": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Rock_Shelter_3%2C_Bhimbetka_01.jpg/960px-Rock_Shelter_3%2C_Bhimbetka_01.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Rock_Shelter_3,_Bhimbetka_01.jpg",
  },
  "ISkCON Bhopal": {
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Iskcon_Temple_Bhopal.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Iskcon_Temple_Bhopal.jpg",
  },
  "Sanchi Stupa": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Sanchi_Stupa_TORANAS_Entry_Gate3.jpg/960px-Sanchi_Stupa_TORANAS_Entry_Gate3.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sanchi_Stupa_TORANAS_Entry_Gate3.jpg",
  },
  "Bandhavgarh National Park": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Bengal_tiger_%28Panthera_tigris_tigris%29%2C_Bandhavgarh_National_Park.jpg/960px-Bengal_tiger_%28Panthera_tigris_tigris%29%2C_Bandhavgarh_National_Park.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bengal_tiger_(Panthera_tigris_tigris),_Bandhavgarh_National_Park.jpg",
  },
  "Rani Durgavati Museum": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Garuda%2C_11th_century%2C_Jabalpur._Rani_Durgavati_Museum%2C_Jabalpur%2C_Madhya_Pradesh.jpg/960px-Garuda%2C_11th_century%2C_Jabalpur._Rani_Durgavati_Museum%2C_Jabalpur%2C_Madhya_Pradesh.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Garuda,_11th_century,_Jabalpur._Rani_Durgavati_Museum,_Jabalpur,_Madhya_Pradesh.jpg",
  },
  "Taj-ul-Masjid": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Taj-ul-Masjid%2C_Bhopal%2C_India.jpg/960px-Taj-ul-Masjid%2C_Bhopal%2C_India.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Taj-ul-Masjid,_Bhopal,_India.jpg",
  },
  "Amarkantak": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/A_Hindu_temple%2C_Amarkantak_Madhya_Pradesh_India.jpg/960px-A_Hindu_temple%2C_Amarkantak_Madhya_Pradesh_India.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:A_Hindu_temple,_Amarkantak_Madhya_Pradesh_India.jpg",
  },
  "Asirgarh Fort": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Asirgarh_fort_-Asirgarh-Burhanpur-%28Madhya_Pradesh%2C_India%29.JPG/960px-Asirgarh_fort_-Asirgarh-Burhanpur-%28Madhya_Pradesh%2C_India%29.JPG",
    imageSource: "https://commons.wikimedia.org/wiki/File:Asirgarh_fort_-Asirgarh-Burhanpur-(Madhya_Pradesh,_India).JPG",
  },
  "Ater Fort": {
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Ater-fort-bhind.webp",
    imageSource: "https://commons.wikimedia.org/wiki/File:Ater-fort-bhind.webp",
  },
  "Bagh Caves": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Buddhist_Caves_No.1_to_7_8.JPG/960px-Buddhist_Caves_No.1_to_7_8.JPG",
    imageSource: "https://commons.wikimedia.org/wiki/File:Buddhist_Caves_No.1_to_7_8.JPG",
  },
  "Bawangaja Jain Tirth": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Showing_hike_to_Bawangaja_ji.JPG/960px-Showing_hike_to_Bawangaja_ji.JPG",
    imageSource: "https://commons.wikimedia.org/wiki/File:Showing_hike_to_Bawangaja_ji.JPG",
  },
  "Chanderi Fort": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Chanderi_Fort_03.jpg/960px-Chanderi_Fort_03.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Chanderi_Fort_03.jpg",
  },
  "Datia Palace (Govind Mahal)": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Palace_in_Datia%2C_Madhya_Pradesh.jpg/960px-Palace_in_Datia%2C_Madhya_Pradesh.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Palace_in_Datia,_Madhya_Pradesh.jpg",
  },
  "Gandhi Sagar Reservoir": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Gandhi_Sagar_Mandsaur2.JPG/960px-Gandhi_Sagar_Mandsaur2.JPG",
    imageSource: "https://commons.wikimedia.org/wiki/File:Gandhi_Sagar_Mandsaur2.JPG",
  },
  "Gwalior Fort": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Gwalior_Fort_front.jpg/960px-Gwalior_Fort_front.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Gwalior_Fort_front.jpg",
  },
  "Kuno National Park": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Kuno_river.jpg/960px-Kuno_river.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Kuno_river.jpg",
  },
  "Khajuraho Group of Monuments": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/1_Khajuraho.jpg/960px-1_Khajuraho.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:1_Khajuraho.jpg",
  },
  "Mahakaleshwar Temple": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Mahakaleshwar_Temple%2C_Ujjain.jpg/960px-Mahakaleshwar_Temple%2C_Ujjain.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Mahakaleshwar_Temple,_Ujjain.jpg",
  },
  "Shipra River Landscape": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Deep_Daan_in_Shipra_River_Ujjain_01.jpg/960px-Deep_Daan_in_Shipra_River_Ujjain_01.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Deep_Daan_in_Shipra_River_Ujjain_01.jpg",
  },
  "Vedh Shala (Jantar Mantar)": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Vedh_Shala%2C_Ujjain_02.jpg/960px-Vedh_Shala%2C_Ujjain_02.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Vedh_Shala,_Ujjain_02.jpg",
  },
  "Bhedaghat Marble Rocks": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Bhedaghat_%28Marble_Rocks%29_Near_Jabalpur.jpg/960px-Bhedaghat_%28Marble_Rocks%29_Near_Jabalpur.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bhedaghat_(Marble_Rocks)_Near_Jabalpur.jpg",
  },
  "Bhojpur Temple": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Temple_of_Bhojpur%2C_MP.jpg/960px-Temple_of_Bhojpur%2C_MP.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Temple_of_Bhojpur,_MP.jpg",
  },
  "Van Vihar National Park": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Blackbuck_in_Van_Vihar_National_Park_Bhopal_%282%29.jpg/960px-Blackbuck_in_Van_Vihar_National_Park_Bhopal_%282%29.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Blackbuck_in_Van_Vihar_National_Park_Bhopal_(2).jpg",
  },
  "Nalkheda Baglamukhi Temple": {
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Bagulamki.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bagulamki.jpg",
  },
  "Kundalpur Jain Temples": {
    image: "https://upload.wikimedia.org/wikipedia/commons/2/22/%E0%A4%AC%E0%A4%A1%E0%A4%BC%E0%A5%87_%E0%A4%AC%E0%A4%BE%E0%A4%AC%E0%A4%BE_%E0%A4%A6%E0%A4%BF%E0%A4%97%E0%A4%82%E0%A4%AC%E0%A4%B0_%E0%A4%9C%E0%A5%88%E0%A4%A8_%E0%A4%AE%E0%A4%82%E0%A4%A6%E0%A4%BF%E0%A4%B0.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:%E0%A4%AC%E0%A4%A1%E0%A4%BC%E0%A5%87_%E0%A4%AC%E0%A4%BE%E0%A4%AC%E0%A4%BE_%E0%A4%A6%E0%A4%BF%E0%A4%97%E0%A4%82%E0%A4%AC%E0%A4%B0_%E0%A4%9C%E0%A5%88%E0%A4%A8_%E0%A4%AE%E0%A4%82%E0%A4%A6%E0%A4%BF%E0%A4%B0.jpg",
  },
  "Salkanpur Temple": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Vindhyavasini_Vijayasana_Mata_Temple%2C_Salkanpur.jpg/960px-Vindhyavasini_Vijayasana_Mata_Temple%2C_Salkanpur.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Vindhyavasini_Vijayasana_Mata_Temple,_Salkanpur.jpg",
  },
  "Pench National Park - Seoni": {
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Tiriya_gate_seoni_pench_Tiger_reserve.png",
    imageSource: "https://commons.wikimedia.org/wiki/File:Tiriya_gate_seoni_pench_Tiger_reserve.png",
  },
  "Sanjay-Dubri Tiger Reserve": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Bengal_tiger_in_Sanjay_Dubri_Tiger_Reserve_December_2024_by_Tisha_Mukherjee_11.jpg/960px-Bengal_tiger_in_Sanjay_Dubri_Tiger_Reserve_December_2024_by_Tisha_Mukherjee_11.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bengal_tiger_in_Sanjay_Dubri_Tiger_Reserve_December_2024_by_Tisha_Mukherjee_11.jpg",
  },
  "Shahi Qila": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Shahi_Qila%2C_Burhanpur.jpg/960px-Shahi_Qila%2C_Burhanpur.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Shahi_Qila,_Burhanpur.jpg",
  },
  "Heliodorus Pillar": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Heliodorus_pillar_with_elevation.jpg/960px-Heliodorus_pillar_with_elevation.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Heliodorus_pillar_with_elevation.jpg",
  },
  "Bhojtal (Upper Lake)": {
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Bhojtal_Upper_Lake_Bada_Talaab_and_the_city_of_Bhopal_Madhya_Pradesh_India_2011.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bhojtal_Upper_Lake_Bada_Talaab_and_the_city_of_Bhopal_Madhya_Pradesh_India_2011.jpg",
  },
  "Gauhar Mahal": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Gauhar_Mahal%2C_Bhopal_Pavilion.jpg/960px-Gauhar_Mahal%2C_Bhopal_Pavilion.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Gauhar_Mahal,_Bhopal_Pavilion.jpg",
  },
  "Madhav National Park": {
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Mnp1.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Mnp1.jpg",
  },
  "Muktagiri Jain Temples": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Muktagiri_temples.jpg/960px-Muktagiri_temples.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Muktagiri_temples.jpg",
  },
  "Omkareshwar Temple": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Omkareswar_Jyotirlinga.jpg/960px-Omkareswar_Jyotirlinga.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Omkareswar_Jyotirlinga.jpg",
  },
  "Orchha Fort Complex": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Chaturbhuj_Temple%2C_Orchha.jpg/960px-Chaturbhuj_Temple%2C_Orchha.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Chaturbhuj_Temple,_Orchha.jpg",
  },
  "Pachmarhi Hill Station": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg/960px-Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg",
  },
  "Panna National Park": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Peaceful_time_away_from_the_wild_hustle._01.jpg/960px-Peaceful_time_away_from_the_wild_hustle._01.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Peaceful_time_away_from_the_wild_hustle._01.jpg",
  },
  "Rahatgarh Fort": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/%E0%A4%B0%E0%A4%BE%E0%A4%B9%E0%A4%A4%E0%A4%97%E0%A4%A2%E0%A4%BC_%E0%A4%95%E0%A4%BF%E0%A4%B2%E0%A4%BE_.jpg/960px-%E0%A4%B0%E0%A4%BE%E0%A4%B9%E0%A4%A4%E0%A4%97%E0%A4%A2%E0%A4%BC_%E0%A4%95%E0%A4%BF%E0%A4%B2%E0%A4%BE_.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:राहतगढ़_किला_.jpg",
  },
  "Raneh Falls": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Raneh_Falls.jpg/960px-Raneh_Falls.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Raneh_Falls.jpg",
  },
  "Ranjeet Hanuman Temple": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Ranjit_Hanuman_mandir_Indore.jpg/960px-Ranjit_Hanuman_mandir_Indore.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Ranjit_Hanuman_mandir_Indore.jpg",
  },
  "Satpura National Park": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Amazing_Landscape_%40Satpura_Tiger_Reserve.jpg/960px-Amazing_Landscape_%40Satpura_Tiger_Reserve.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Amazing_Landscape_%40Satpura_Tiger_Reserve.jpg",
  },
  "Sirpur Lake": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Sirpur_Biodiversity_2.jpg/960px-Sirpur_Biodiversity_2.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sirpur_Biodiversity_2.jpg",
  },
  "Ujjain Mahakaleshwar Temple": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Mahakaleshwar_Temple%2C_Ujjain.jpg/960px-Mahakaleshwar_Temple%2C_Ujjain.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Mahakaleshwar_Temple,_Ujjain.jpg",
  },
  "Rajwada Palace": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Indore_Rajwada01.jpg/960px-Indore_Rajwada01.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Indore_Rajwada01.jpg",
  },
  "Lal Bagh Palace": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Lal_Baug_Palace_IndoreR0010277s.jpg/960px-Lal_Baug_Palace_IndoreR0010277s.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Lal_Baug_Palace_IndoreR0010277s.jpg",
  },
  "Krishnapura Chhatris": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Indore_Krishnapura_Chhatri.JPG/960px-Indore_Krishnapura_Chhatri.JPG",
    imageSource: "https://commons.wikimedia.org/wiki/File:Indore_Krishnapura_Chhatri.JPG",
  },
  "Khajrana Ganesh Temple": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Khajrana_Ganesh_Temple.jpg/960px-Khajrana_Ganesh_Temple.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Khajrana_Ganesh_Temple.jpg",
  },
  "Kanch Mandir": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Kanch_Mandir%2C_Indore.jpg/960px-Kanch_Mandir%2C_Indore.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Kanch_Mandir,_Indore.jpg",
  },
  "Annapurna Temple": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/010272_Annapurna_Temple_Indore_MP_01.jpg/960px-010272_Annapurna_Temple_Indore_MP_01.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:010272_Annapurna_Temple_Indore_MP_01.jpg",
  },
  "Pitreshwar Hanuman Dham": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Pitreshwar_Hanuman_dham_of_Indore.jpg/960px-Pitreshwar_Hanuman_dham_of_Indore.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Pitreshwar_Hanuman_dham_of_Indore.jpg",
  },
  "Ralamandal Wildlife Sanctuary": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Entrance_to_Ralamandal_sanctuary%2C_near_Indore.JPG/960px-Entrance_to_Ralamandal_sanctuary%2C_near_Indore.JPG",
    imageSource: "https://commons.wikimedia.org/wiki/File:Entrance_to_Ralamandal_sanctuary,_near_Indore.JPG",
  },
  "Ralamandal Hill Trail": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Entrance_to_Ralamandal_sanctuary%2C_near_Indore.JPG/960px-Entrance_to_Ralamandal_sanctuary%2C_near_Indore.JPG",
    imageSource: "https://commons.wikimedia.org/wiki/File:Entrance_to_Ralamandal_sanctuary,_near_Indore.JPG",
  },
  "Sirpur Lake": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Great_Cormorant_at_Sirpur_Lake%2C_Indore%2C_Madhya_Pradesh.jpg/960px-Great_Cormorant_at_Sirpur_Lake%2C_Indore%2C_Madhya_Pradesh.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Great_Cormorant_at_Sirpur_Lake,_Indore,_Madhya_Pradesh.jpg",
  },
  "Patalpani Waterfall": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Patalpani_Waterfalls.jpg/960px-Patalpani_Waterfalls.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Patalpani_Waterfalls.jpg",
  },
  "Patalpani Waterfall Trail": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/14_patal_pani_danzerous_fall.jpg/960px-14_patal_pani_danzerous_fall.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:14_patal_pani_danzerous_fall.jpg",
  },
  "Tincha Falls": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Tincha_Fall.jpg/960px-Tincha_Fall.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Tincha_Fall.jpg",
  },
  "Jam Gate": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Jamgate.jpg/960px-Jamgate.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Jamgate.jpg",
  },
  "Sarafa and Rajwada Heritage Walk": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Sarafa_Galli%2C_Indore.jpg/960px-Sarafa_Galli%2C_Indore.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sarafa_Galli,_Indore.jpg",
  },
  "Gutkeshwar Mahadev Temple": {
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Gutkeshwar_Mahadev_Temple%2C_Devguradia%2C_Indore%2C_Madhya_Pradesh.jpg/960px-Gutkeshwar_Mahadev_Temple%2C_Devguradia%2C_Indore%2C_Madhya_Pradesh.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Gutkeshwar_Mahadev_Temple,_Devguradia,_Indore,_Madhya_Pradesh.jpg",
  },
};

const placeImageOverrides = {
  "Deur Kothar Buddhist Stupas": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Gwalior_Fort_by_night.JPG/960px-Gwalior_Fort_by_night.JPG",
  "Jai Vilas Palace Museum": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Dhobi_Mahal_Raise_Fort%2811%29.jpg/960px-Dhobi_Mahal_Raise_Fort%2811%29.jpg",
  "Mitawali Chausath Yogini Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Hawa_Mahal%2C_Raisen_Fort.jpg/960px-Hawa_Mahal%2C_Raisen_Fort.jpg",
  "Chandrashekhar Azad Nagar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Man_Mandir_Palace%2C_Gwalior_Fort%2C_Gwalior%2C_Madhya_Pradesh%2C_India_%282018%29.jpg/960px-Man_Mandir_Palace%2C_Gwalior_Fort%2C_Gwalior%2C_Madhya_Pradesh%2C_India_%282018%29.jpg",
  "Maharaja Chhatrasal Museum": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Orchha_fort_complex_%2C_MadhyaPradesh.jpg/960px-Orchha_fort_complex_%2C_MadhyaPradesh.jpg",
  "Bharhut Stupa Site": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Gwalior_Fort-Gwalior-Madhya_Pradesh-DSC005.jpg/960px-Gwalior_Fort-Gwalior-Madhya_Pradesh-DSC005.jpg",
  "Badal Mahal Gate": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Gwalior_Fort-Gwalior-Madhya_Pradesh-DSC004.jpg/960px-Gwalior_Fort-Gwalior-Madhya_Pradesh-DSC004.jpg",
  "Chausath Yogini Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Gwalior_Fort-Gwalior-Madhya_Pradesh-DSC007.jpg/960px-Gwalior_Fort-Gwalior-Madhya_Pradesh-DSC007.jpg",
  "Navdatoli Archaeological Site": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Gwalior_Fort-Gwalior-Madhya_Pradesh-DSC008.jpg/960px-Gwalior_Fort-Gwalior-Madhya_Pradesh-DSC008.jpg",
  "Shesh Shaiya": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1328.jpg/960px-Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1328.jpg",
  "Teli Ka Mandir": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Teli-ka-Mandir_-Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1347.jpg/960px-Teli-ka-Mandir_-Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1347.jpg",
  "Gandhi Hall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1315.jpg/960px-Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1315.jpg",
  "Lakshmi Narayan Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Sas_Bahu_temple%2C_Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1291.jpg/960px-Sas_Bahu_temple%2C_Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1291.jpg",
  "Bija Mandal": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Sas_Bahu_temple%2C_Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1320.jpg/960px-Sas_Bahu_temple%2C_Gwalior_Fort_-Gwalior_-Madhya_Pradesh_-IMG_1320.jpg",
  "Mandu": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Mandu_Fort-Mandu-Madhya_Pradesh-DSC0038.jpg/960px-Mandu_Fort-Mandu-Madhya_Pradesh-DSC0038.jpg",
  "Maheshwar Ghat": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Ghats_of_Maheshwar_01.jpg/960px-Ghats_of_Maheshwar_01.jpg",
  "Kanha National Park": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Barasingha_in_Kanha_National_Park_02.jpg/960px-Barasingha_in_Kanha_National_Park_02.jpg",
  "Bajrangarh Fort": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/The_Ram_Raja_Temple_%2C_The_Gwalior_fort_and_Chaturbhuj_Temple_against_the_Vindhya_Range_of_Madhya_Pradesh.jpg/960px-The_Ram_Raja_Temple_%2C_The_Gwalior_fort_and_Chaturbhuj_Temple_against_the_Vindhya_Range_of_Madhya_Pradesh.jpg",
  "Vijayraghavgarh Fort": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/0121921_Kalinjar_Fort_with_the_view_of_Vidhyachal_valleys%2C_Uttar_Pradesh_023.jpg/960px-0121921_Kalinjar_Fort_with_the_view_of_Vidhyachal_valleys%2C_Uttar_Pradesh_023.jpg",
  "Bateshwar Temple Complex": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/0121921_Kalinjar_Fort_with_the_view_of_Vidhyachal_valleys%2C_Uttar_Pradesh_011.jpg/960px-0121921_Kalinjar_Fort_with_the_view_of_Vidhyachal_valleys%2C_Uttar_Pradesh_011.jpg",
  "Narsinghgarh Fort": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_006.jpg/960px-0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_006.jpg",
  "Rewa Fort": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_003.jpg/960px-0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_003.jpg",
  "Udayagiri Caves": "https://upload.wikimedia.org/wikipedia/commons/8/8f/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_022.jpg",
  "Singorgarh Fort": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_016.jpg/960px-0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_016.jpg",
  "Madan Mahal Fort": "https://upload.wikimedia.org/wikipedia/commons/3/36/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_028.jpg",
  "Ramnagar Fort": "https://upload.wikimedia.org/wikipedia/commons/3/37/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_033.jpg",
  "Raisen Fort": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_036.jpg/960px-0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_036.jpg",
  "Virateshwar Temple": "https://upload.wikimedia.org/wikipedia/commons/9/99/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_041.jpg",
  "Chhatri Complex": "https://upload.wikimedia.org/wikipedia/commons/d/d5/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_056.jpg",
  "Kaliadeh Palace": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_068.jpg/960px-0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_068.jpg",
  "Chaturbhuj Temple": "https://upload.wikimedia.org/wikipedia/commons/a/ad/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_009.jpg",
  "Padawali Temple Complex": "https://upload.wikimedia.org/wikipedia/commons/1/19/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_076.jpg",
  "Koshak Mahal": "https://upload.wikimedia.org/wikipedia/commons/0/02/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_098.jpg",
  "Lanji Fort": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_117.jpg/960px-0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_117.jpg",
  "Nohta Jain Temple": "https://upload.wikimedia.org/wikipedia/commons/4/42/0121321_16th_to_18th_century_Bundela_Chhatris%2C_Orchha%2C_Madhya_Pradesh_139.jpg",
  "Jahaz Mahal": "https://upload.wikimedia.org/wikipedia/commons/a/a2/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_014.jpg",
  "Madhusudangarh Fort": "https://upload.wikimedia.org/wikipedia/commons/5/5f/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_026.jpg",
  "Makdai Fort": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_020.jpg/960px-0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_020.jpg",
  "Navdatoli": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_002.jpg/960px-0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_002.jpg",
  "Hinglajgarh Fort": "https://upload.wikimedia.org/wikipedia/commons/b/bb/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_035.jpg",
  "Govindgarh Palace": "https://upload.wikimedia.org/wikipedia/commons/8/86/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_031.jpg",
  "Kakanmath Temple": "https://upload.wikimedia.org/wikipedia/commons/9/96/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_039.jpg",
  "Baldeogarh Fort": "https://upload.wikimedia.org/wikipedia/commons/8/8c/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_044.jpg",
  "Bhojpur Shiva Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_048.jpg/960px-0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_048.jpg",
  "Bandhavgarh Fort": "https://upload.wikimedia.org/wikipedia/commons/b/b4/0121321_Chaturbhuj_Temple%2C_Orchha_Madhya_Pradesh_055.jpg",
  "Nagalwadi Bhilat Dev Temple": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Mantunga_Acharya_Shrine%2C_Bhojpur%2C_Madhya_Pradesh.jpg",
  "Dada Dhuniwale Darbar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Khajuraho_India%2C_Lakshmi_Temple_%26_Varaha_Temple.JPG/960px-Khajuraho_India%2C_Lakshmi_Temple_%26_Varaha_Temple.JPG",
  "Pitambara Peeth": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Lakshmi_Temple%2C_Khajuraho_Madhya_Pradesh_012.jpg",
  "Chamunda Tekri": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Lakshmi_Temple%2C_Khajuraho_Madhya_Pradesh_010.jpg",
  "Siddhnath Temple, Handia": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Lakshmi_Temple%2C_Khajuraho_Madhya_Pradesh_021.jpg",
  "Jam Sawali Hanuman Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Lakshmi_Temple%2C_Khajuraho_Madhya_Pradesh_024.jpg/960px-Lakshmi_Temple%2C_Khajuraho_Madhya_Pradesh_024.jpg",
  "Dewas Tekri": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_002.jpg/960px-0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_002.jpg",
  "Alha Deo Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_008.jpg/960px-0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_008.jpg",
  "Ram Raja Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_014.jpg/960px-0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_014.jpg",
  "Gupta Godavari Caves": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_017.jpg/960px-0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_017.jpg",
  "Kubereshwar Dham": "https://upload.wikimedia.org/wikipedia/commons/2/29/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_037.jpg",
  "Mangalnath Mahadev Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_026.jpg/960px-0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_026.jpg",
  "Kal Bhairav Temple": "https://upload.wikimedia.org/wikipedia/commons/4/49/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_044.jpg",
  "Baijnath Mahadev Temple": "https://upload.wikimedia.org/wikipedia/commons/c/c4/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_049.jpg",
  "Dargah-e-Hakimi": "https://upload.wikimedia.org/wikipedia/commons/e/eb/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_056.jpg",
  "Chota Mahadev Cave": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_065.jpg/960px-0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_065.jpg",
  "Sonagiri Jain Temples": "https://upload.wikimedia.org/wikipedia/commons/e/e3/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_072.jpg",
  "Sukhanandji Ashram": "https://upload.wikimedia.org/wikipedia/commons/3/33/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_079.jpg",
  "Devjhiri": "https://upload.wikimedia.org/wikipedia/commons/f/f4/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_085.jpg",
  "Pashupatinath Temple": "https://upload.wikimedia.org/wikipedia/commons/7/7f/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_090.jpg",
  "Barman Ghat": "https://upload.wikimedia.org/wikipedia/commons/e/e7/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_096.jpg",
  "Narsingh Temple": "https://upload.wikimedia.org/wikipedia/commons/c/cd/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_102.jpg",
  "Banganga Temple Complex": "https://upload.wikimedia.org/wikipedia/commons/3/3c/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_116.jpg",
  "Balajipuram Temple": "https://upload.wikimedia.org/wikipedia/commons/9/93/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_109.jpg",
  "Vankhandeshwar Temple": "https://upload.wikimedia.org/wikipedia/commons/a/aa/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_121.jpg",
  "Hanuman Tekri": "https://upload.wikimedia.org/wikipedia/commons/0/0f/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_126.jpg",
  "Handia Narmada Ghat": "https://upload.wikimedia.org/wikipedia/commons/8/84/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_132.jpg",
  "Roopnath Temple": "https://upload.wikimedia.org/wikipedia/commons/a/a4/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_139.jpg",
  "Bhadwa Mata Temple": "https://upload.wikimedia.org/wikipedia/commons/d/de/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_134.jpg",
  "Kalika Mata Temple": "https://upload.wikimedia.org/wikipedia/commons/b/b4/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_147.jpg",
  "Jwalamukhi Temple": "https://upload.wikimedia.org/wikipedia/commons/2/2c/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_170.jpg",
  "Ram Ghat": "https://upload.wikimedia.org/wikipedia/commons/a/a1/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_182.jpg",
  "Chitrakoot Ghats": "https://upload.wikimedia.org/wikipedia/commons/d/d3/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_190.jpg",
  "Narmada Udgam Temple": "https://upload.wikimedia.org/wikipedia/commons/7/71/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_201.jpg",
  "Balajipuram": "https://upload.wikimedia.org/wikipedia/commons/6/65/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_194.jpg",
  "Meghnagar Jain Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_217.jpg/960px-0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_217.jpg",
  "Jalpadevi Temple": "https://upload.wikimedia.org/wikipedia/commons/8/8e/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_233.jpg",
  "Bijasan Mata Temple": "https://upload.wikimedia.org/wikipedia/commons/6/64/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_244.jpg",
  "Mangalnath Temple": "https://upload.wikimedia.org/wikipedia/commons/5/5a/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_251.jpg",
  "Maa Sharda Devi Temple": "https://upload.wikimedia.org/wikipedia/commons/3/3c/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_240.jpg",
  "Rajrajeshwari Temple": "https://upload.wikimedia.org/wikipedia/commons/a/a5/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_268.jpg",
  "Kundeshwar Temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_280.jpg/960px-0122321_Mritangeshvara_Shiva_temple%2C_Nandchand_Madhya_Pradesh_280.jpg",
  "Patalkot Valley": "https://upload.wikimedia.org/wikipedia/commons/4/46/Waterfall_coolspark.jpg",
  "Ghughua Fossil National Park": "https://upload.wikimedia.org/wikipedia/commons/6/67/Taxakeshwar_waterfall.jpg",
  "Sailana Cactus Garden": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Dhuandhar_falls_at_Bhedaghat%2C_Madhya_Pradesh%2C_India.jpg/960px-Dhuandhar_falls_at_Bhedaghat%2C_Madhya_Pradesh%2C_India.jpg",
  "Rihand Reservoir": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Waterfall_at_Muktagiri%2C_Betul_%28M.P.%29.jpg/960px-Waterfall_at_Muktagiri%2C_Betul_%28M.P.%29.jpg",
  "Gandhi Sagar Sanctuary": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Sirpur_Biodiversity_2.jpg/960px-Sirpur_Biodiversity_2.jpg",
  "Lakha Banjara Lake": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Waterfall_on_Johilla_river%2C_Umaria_district%2C_Madhya_Pradesh%2C_India.jpg/960px-Waterfall_on_Johilla_river%2C_Umaria_district%2C_Madhya_Pradesh%2C_India.jpg",
  "Dal Sagar Lake": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Waterfall_on_Johilla_river%2C_Umaria_district%2C_MP%2C_India.jpg/960px-Waterfall_on_Johilla_river%2C_Umaria_district%2C_MP%2C_India.jpg",
  "Kuno River Landscape": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Waterfall_on_Johilla_river%2C_Umaria_dist%2C_Madhya_Pradesh%2C_India.jpg/960px-Waterfall_on_Johilla_river%2C_Umaria_dist%2C_Madhya_Pradesh%2C_India.jpg",
  "Dumna Nature Reserve": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Waterfall_at_bichiya_river.jpg/960px-Waterfall_at_bichiya_river.jpg",
  "Bhadiya Kund": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Brahaspati_kund_waterfall_panna_waterfall.jpg/960px-Brahaspati_kund_waterfall_panna_waterfall.jpg",
  "Katthiwara Hills": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Keoti_falls_in_Rewa%2C_Madhya_Pradesh.jpg/960px-Keoti_falls_in_Rewa%2C_Madhya_Pradesh.jpg",
  "Purva Waterfall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Kapildhara_%28Kapil_waterfall%29.JPG/960px-Kapildhara_%28Kapil_waterfall%29.JPG",
  "Rahatgarh Waterfall": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Rahatgarh_waterfall.jpg",
  "Kapildhara Waterfall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/A_waterfall_near_Panna_Bypass.jpg/960px-A_waterfall_near_Panna_Bypass.jpg",
  "Gangulpara Waterfall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Waterfall_in_Panchmarhi.jpg/960px-Waterfall_in_Panchmarhi.jpg",
  "Tamia Viewpoints": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Pandu_fall%2C_Madhya_Pradesh.jpg/960px-Pandu_fall%2C_Madhya_Pradesh.jpg",
  "Devnala Waterfall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Khamha%2C_Madhya_Pradesh%2C_India_-_panoramio.jpg/960px-Khamha%2C_Madhya_Pradesh%2C_India_-_panoramio.jpg",
  "Meghnagar Hills": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Khamha%2C_Madhya_Pradesh%2C_India_-_panoramio_%282%29.jpg/960px-Khamha%2C_Madhya_Pradesh%2C_India_-_panoramio_%282%29.jpg",
  "Bee Falls": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Bhadbhada_waterfall_jabalpur.jpg",
  "Pandav Falls": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Nice_waterfall_Muktagiri.jpg/960px-Nice_waterfall_Muktagiri.jpg",
  "Keoti Waterfall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Jabalpur%2C_Madhya_Pradesh%2C_India_-_panoramio.jpg/960px-Jabalpur%2C_Madhya_Pradesh%2C_India_-_panoramio.jpg",
  "Bardi Waterfall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/WATERFALL_IN_AMARKANTAK_HILLS.jpg/960px-WATERFALL_IN_AMARKANTAK_HILLS.jpg",
  "Dhoopgarh": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Waterfall_at_National_park_near_Khajuraho.jpg/960px-Waterfall_at_National_park_near_Khajuraho.jpg",
  "Gambhir Dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Gatha_waterfall.jpg/960px-Gatha_waterfall.jpg",
  "Bargi Dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Waterfall_of_rampur.jpg/960px-Waterfall_of_rampur.jpg",
  "Narmada Ghat, Barwani": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Kukra_khapa.jpg",
  "Kavadia Hills": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Dugdh_Dhara_Waterfalls-Amarkantak.jpg/960px-Dugdh_Dhara_Waterfalls-Amarkantak.jpg",
  "Karakot Waterfall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Kapil_Dhara_Fall_-_Amarkantak.jpg/960px-Kapil_Dhara_Fall_-_Amarkantak.jpg",
  "Nagchun Dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Pawai_Chaandee_Waterfalls_Madhya_Pradesh_008.jpg/960px-Pawai_Chaandee_Waterfalls_Madhya_Pradesh_008.jpg",
  "Sahastradhara": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Sahastradhara_Temple_and_waterfall.png",
  "Dholawad Dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Pawai_Chaandee_Waterfalls_Madhya_Pradesh_017.jpg/960px-Pawai_Chaandee_Waterfalls_Madhya_Pradesh_017.jpg",
  "Govindgarh Lake": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Pawai_Chaandee_Waterfalls_Madhya_Pradesh_002.jpg/960px-Pawai_Chaandee_Waterfalls_Madhya_Pradesh_002.jpg",
  "Pench National Park": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Pench_National_Park%2C_Madhya_Pradesh_-_by_Ishani_Mehta.jpg/960px-Pench_National_Park%2C_Madhya_Pradesh_-_by_Ishani_Mehta.jpg",
  "Orchha Wildlife Sanctuary": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/National_Highway_43_near_Pawai_Chandee_Waterfalls_Madhya_Pradesh_031.jpg/960px-National_Highway_43_near_Pawai_Chandee_Waterfalls_Madhya_Pradesh_031.jpg",
  "Kundeshwar Waterfall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/300%E2%80%93340_CE_Vishnu_temple%2C_Padmavati_brick_temple_platform%2C_Pawaya%2C_Madhya_Pradesh_012.jpg/960px-300%E2%80%93340_CE_Vishnu_temple%2C_Padmavati_brick_temple_platform%2C_Pawaya%2C_Madhya_Pradesh_012.jpg",
  "Kanha National Park - Mukki Gate": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Kanha_National_Park_1.jpg",
  "Panchkroshi Parikrama Walking Route": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Peacock_and_peahen.jpg/960px-Peacock_and_peahen.jpg",
  "Katthiwara Forest Trails": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Bird_sightings.jpg/960px-Bird_sightings.jpg",
  "Chauragarh": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Ghost_tree.jpg/960px-Ghost_tree.jpg",
  "Kuno National Park Safari": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/A_well-fed_bull_in_Kuno_WS_AJTJ_P1070807.jpg/960px-A_well-fed_bull_in_Kuno_WS_AJTJ_P1070807.jpg",
  "Ralamandal Hill Trail": "https://upload.wikimedia.org/wikipedia/commons/1/12/The_Indian_Roller_at_Sarhi.jpg",
};

const indoreDetails = {
  "Rajwada Palace": {
    location: "Rajwada Circle, Indore, Madhya Pradesh",
    fullDescription: "Rajwada is an 18th-century Holkar palace at the centre of Indore's old city. Its seven-storey facade combines Maratha and Mughal architectural influences, and the palace stands beside the historic Rajwada market area.",
  },
  "Lal Bagh Palace": {
    location: "Nai Duniya, Indore, Madhya Pradesh",
    fullDescription: "Lal Bagh Palace was a residence of the Holkar rulers and is known for its European-inspired interiors, grand halls, and landscaped grounds. The palace museum displays objects connected with the Holkar dynasty and Indore's royal history.",
  },
  "Krishnapura Chhatris": {
    location: "Maharani Road, beside the Kahn River, Indore, Madhya Pradesh",
    fullDescription: "The Krishnapura Chhatris are memorial cenotaphs built in memory of Holkar rulers. Set beside the Kahn River, the complex is known for its carved stone details and is especially atmospheric when illuminated in the evening.",
  },
  "Khajrana Ganesh Temple": {
    location: "Khajrana Road, Indore, Madhya Pradesh",
    fullDescription: "Khajrana Ganesh Temple is one of Indore's best-known Hindu shrines and draws devotees throughout the year. The temple complex is particularly busy during Ganesh Chaturthi and other festival days.",
  },
  "Ranjeet Hanuman Temple": {
    location: "Ranjeet Hanuman Mandir, Indore, Madhya Pradesh",
    fullDescription: "Ranjeet Hanuman Temple, also known as Ranjit Hanuman Mandir, is a well-known Hindu temple in Indore dedicated to Lord Hanuman. Devotees visit for daily worship and religious occasions. Confirm current darshan timings and visitor arrangements locally before travelling.",
  },
  "Kanch Mandir": {
    location: "Itwaria Bazaar, Indore, Madhya Pradesh",
    fullDescription: "Kanch Mandir is a Jain temple renowned for its interior surfaces decorated with glass and mirror work. Its detailed mosaics cover pillars, ceilings, and walls, making the interior craftsmanship the main feature of a visit.",
  },
  "Annapurna Temple": {
    location: "Annapurna Road, Indore, Madhya Pradesh",
    fullDescription: "The Annapurna Temple is a major Indore shrine dedicated to the goddess of nourishment. Its ornate entrance and temple complex make it a notable religious and architectural stop in the city's western neighbourhoods.",
  },
  "Pitreshwar Hanuman Dham": {
    location: "Pitra Parvat, Indore, Madhya Pradesh",
    fullDescription: "Pitreshwar Hanuman Dham is a hilltop temple complex in the Pitra Parvat area, known for its monumental statue of Hanuman. Visitors come for the shrine and for views across the surrounding landscape.",
  },
  "Gutkeshwar Mahadev Temple": {
    location: "Devguradia, Indore, Madhya Pradesh",
    fullDescription: "Gutkeshwar Mahadev is a Shiva temple in the Devguradia area, associated with a sacred water tank and a distinctive temple setting. It offers a quieter religious stop outside Indore's busiest central precincts.",
  },
  "Ralamandal Wildlife Sanctuary": {
    location: "Ralamandal, Indore, Madhya Pradesh",
    fullDescription: "Ralamandal Wildlife Sanctuary is a forested hill area on the edge of Indore. Visitors come for its woodland scenery, walking routes, and seasonal wildlife; check current entry hours and trail access before travelling.",
  },
  "Ralamandal Hill Trail": {
    location: "Ralamandal Wildlife Sanctuary, Indore, Madhya Pradesh",
    fullDescription: "The Ralamandal hill walk follows trails through the sanctuary's forested slopes and reaches viewpoints over the surrounding area. Wear suitable footwear, carry water, and follow sanctuary rules and current trail guidance.",
  },
  "Sirpur Lake": {
    location: "Sirpur, Indore, Madhya Pradesh",
    fullDescription: "Sirpur Lake is an urban wetland recognised for its birdlife, including resident and migratory waterbirds. It is a good place for quiet nature observation; visit during daylight and respect wetland and wildlife protections.",
  },
  "Patalpani Waterfall": {
    location: "Mhow tehsil, Indore district, Madhya Pradesh",
    fullDescription: "Patalpani is a seasonal waterfall in the Mhow area, surrounded by a steep gorge and green hills. The falls are most dramatic during the monsoon, but sudden water surges can be dangerous; keep away from the gorge edge and obey local safety instructions.",
  },
  "Patalpani Waterfall Trail": {
    location: "Patalpani, Mhow tehsil, Indore district, Madhya Pradesh",
    fullDescription: "This outing follows the approach to the Patalpani waterfall and its surrounding viewpoint area. Conditions change during the monsoon, so check access locally, use a safe marked route, and never enter the gorge during heavy rain.",
  },
  "Tincha Falls": {
    location: "Tincha village, near Simrol, Indore district, Madhya Pradesh",
    fullDescription: "Tincha Falls is a seasonal waterfall near Simrol, set among rocky slopes and green countryside. The site is most scenic during and shortly after the monsoon; check road conditions and avoid slippery cliff edges.",
  },
  "Jam Gate": {
    location: "Mhow-Mandleshwar Road, Indore district, Madhya Pradesh",
    fullDescription: "Jam Gate is a historic gateway and mountain pass on the road between Mhow and Mandleshwar. Its elevated setting and winding approach make it a popular scenic drive and viewpoint; take care on the road, particularly during monsoon weather.",
  },
  "Sarafa and Rajwada Heritage Walk": {
    location: "Rajwada and Sarafa Bazaar, Indore, Madhya Pradesh",
    fullDescription: "This walk explores the old-city lanes around Rajwada and Sarafa, including Holkar-era landmarks, traditional bazaars, and historic market streets. A local guide can add context about the city's architecture, food traditions, and trading history.",
  },
};

for (const place of canonicalPlaces) {
  const sourcedImage = sourcedImages[place.name];
  if (sourcedImage) {
    Object.assign(place, sourcedImage);
  }
  const image = placeImageOverrides[place.name];
  if (image) {
    const filename = image.split("/").pop().replace(/^\d+px-/, "");
    Object.assign(place, {
      image,
      imageSource: `https://commons.wikimedia.org/wiki/File:${filename}`,
    });
  }
  const details = indoreDetails[place.name];
  if (place.district === "Indore" && details) {
    Object.assign(place, details);
  }
}

async function seedPlaces() {
  await Place.updateMany({ categories: { $exists: true } }, { $unset: { categories: "" } });
  await Place.updateMany({ district: "Hoshangabad" }, { $set: { district: "Narmadapuram" } });
  await Place.updateMany({ district: "Bhojpur" }, { $set: { district: "Raisen" } });
  await Place.updateMany(
    { name: "Satpura National Park", district: "Mandla" },
    { $set: { district: "Narmadapuram" } }
  );
  await Place.updateMany({ category: "Culture" }, { $set: { category: "Historical" } });
  await Place.deleteMany({ category: "Food" });
  await Place.deleteOne({ name: "Sarafa Bazaar", district: "Indore" });
  await Place.deleteOne({ name: "Mandla Palace (Manik Bagh)", district: "Mandla" });
  await Place.deleteOne({ name: "Bundi Palace", district: "Bundi" });

  const operations = canonicalPlaces.map((place) => ({
    updateOne: {
      filter: { name: place.name, district: place.district },
      update: { $set: place },
      upsert: true,
    },
  }));
  await Place.bulkWrite(operations);
}

module.exports = { places: canonicalPlaces, seedPlaces };

if (require.main === module) {
  const run = async () => {
    try {
      await mongoose.connect(MONGO_URI);
      await seedPlaces();
      console.log(`Seeded ${canonicalPlaces.length} tourist places across Madhya Pradesh.`);
    } catch (error) {
      console.error("Failed to seed tourist places:", error);
      process.exitCode = 1;
    } finally {
      await mongoose.disconnect();
    }
  };

  run();
}
