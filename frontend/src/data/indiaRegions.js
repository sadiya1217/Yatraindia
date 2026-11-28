const commonsImage = (fileName) =>
    `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=900`;

const commonsFilePage = (fileName) =>
    `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName)}`;

const regions = [
    // 28 STATES
    {
        name: "Andhra Pradesh",
        type: "State",
        highlight: "Araku Valley",
        description: "Discover scenic hill stations, beautiful coastlines and rich cultural heritage.",
        imageFile: "A view of Araku Valley hill station in Andhra Pradesh.jpg",
        photographer: "Billjones94",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Arunachal Pradesh",
        type: "State",
        highlight: "Tawang Monastery",
        description: "Explore Himalayan landscapes, monasteries and peaceful mountain valleys.",
        imageFile: "Tawang Monastery (Tibetan Buddhist).jpg",
        photographer: "Vikramjit Kakati",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Assam",
        type: "State",
        highlight: "Kaziranga National Park",
        description: "Experience wildlife, tea gardens and the beauty of the Brahmaputra.",
        imageFile: "One-Horned Rhino at the Kaziranga National Park, Assam.jpg",
        photographer: "G Devadarshan Sharma",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Bihar",
        type: "State",
        highlight: "Mahabodhi Temple",
        description: "Discover ancient history, Buddhist heritage and sacred places.",
        imageFile: "Mahabodhi Temple Bodh Gaya Bihar India.jpg",
        photographer: "Ken Weiland",
        license: "CC BY-SA 2.0"
    },
    {
        name: "Chhattisgarh",
        type: "State",
        highlight: "Chitrakote Falls",
        description: "Explore waterfalls, forests and beautiful natural landscapes.",
        imageFile: "Chitrakot waterfalls.JPG",
        photographer: "Iamg",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Goa",
        type: "State",
        highlight: "Basilica of Bom Jesus",
        description: "Enjoy golden beaches, Portuguese heritage and coastal experiences.",
        imageFile: "Basilica of Bom Jesus, Old Goa, India.JPG",
        photographer: "Ankur2002",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Gujarat",
        type: "State",
        highlight: "Rann of Kutch",
        description: "Experience colourful traditions, historic landmarks and the white desert.",
        imageFile: "Rann of Kutch - White Desert.jpg",
        photographer: "Superfast1111",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Haryana",
        type: "State",
        highlight: "Brahma Sarovar",
        description: "Explore historic cities, spiritual landmarks and cultural traditions.",
        imageFile: "Brahma Sarovar Kurukshetra.jpg",
        photographer: "Gagan.leonidas",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Himachal Pradesh",
        type: "State",
        highlight: "Shimla",
        description: "Enjoy mountain retreats, pine forests and breathtaking Himalayan views.",
        imageFile: "Shimla, India, Panoramic view of Shimla hills.jpg",
        photographer: "Vyacheslav Argenberg",
        license: "CC BY 4.0"
    },
    {
        name: "Jharkhand",
        type: "State",
        highlight: "Hundru Falls",
        description: "Discover waterfalls, green forests and beautiful natural escapes.",
        imageFile: "Hundru Falls, Ranchi.jpg",
        photographer: "RISHABH GAURAV",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Karnataka",
        type: "State",
        highlight: "Mysore Palace",
        description: "Experience royal architecture, historic cities and diverse landscapes.",
        imageFile: "Mysore Palace, Mysore, Karnataka.jpg",
        photographer: "Anamoy Sarma",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Kerala",
        type: "State",
        highlight: "Alappuzha Backwaters",
        description: "Explore peaceful backwaters, green hills and beautiful beaches.",
        imageFile: "Alappuzha Pallathuruthi Vembanad Kayal.jpg",
        photographer: "Navaneeth Krishnan S",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Madhya Pradesh",
        type: "State",
        highlight: "Khajuraho Temples",
        description: "Discover ancient monuments, wildlife and the heart of India.",
        imageFile: "Kandariya Mahadeva Temple, Khajuraho, India 12.jpg",
        photographer: "Rohit Sharma",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Maharashtra",
        type: "State",
        highlight: "Gateway of India",
        description: "Explore vibrant cities, historic forts and scenic coastlines.",
        imageFile: "Gateway of India, Mumbai, IN.jpg",
        photographer: "Adityavijayvargia",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Manipur",
        type: "State",
        highlight: "Loktak Lake",
        description: "Discover floating islands, peaceful lakes and rich traditions.",
        imageFile: "The Phumdis on Loktak Lake.jpg",
        photographer: "Ishani Nath",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Meghalaya",
        type: "State",
        highlight: "Living Root Bridges",
        description: "Experience misty hills, waterfalls and extraordinary natural bridges.",
        imageFile: "Living root bridges, Nongriat village, Meghalaya.jpg",
        photographer: "Arshiya Urveeja Bose",
        license: "CC BY 2.0"
    },
    {
        name: "Mizoram",
        type: "State",
        highlight: "Aizawl",
        description: "Explore peaceful hill towns, green valleys and local culture.",
        imageFile: "View of the ridgetop city of Aizawl, state capital of Mizoram.jpg",
        photographer: "Bogman",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Nagaland",
        type: "State",
        highlight: "Dzukou Valley",
        description: "Discover mountain valleys, scenic trails and vibrant traditions.",
        imageFile: "The Dzukou Valley.JPG",
        photographer: "Mongyamba",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Odisha",
        type: "State",
        highlight: "Konark Sun Temple",
        description: "Explore ancient temples, beautiful beaches and cultural heritage.",
        imageFile: "Sun Temple Konark Puri District Odisha.jpg",
        photographer: "রবিরশ্মি রায়",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Punjab",
        type: "State",
        highlight: "Golden Temple",
        description: "Experience spiritual landmarks, lively culture and Punjabi hospitality.",
        imageFile: "Golden Temple (Harmandir Sahib), Amritsar.jpg",
        photographer: "Jyoti dasila",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Rajasthan",
        type: "State",
        highlight: "Hawa Mahal",
        description: "Discover royal palaces, desert landscapes and colourful traditions.",
        imageFile: "Hawa Mahal, Jaipur, Rajasthan, India.jpg",
        photographer: "Chirag Pai",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Sikkim",
        type: "State",
        highlight: "Kanchenjunga",
        description: "Enjoy Himalayan scenery, monasteries and peaceful mountain journeys.",
        imageFile: "Kanchenjunga as seen from Gangtok.jpg",
        photographer: "Thebrowniris",
        license: "CC BY 3.0"
    },
    {
        name: "Tamil Nadu",
        type: "State",
        highlight: "Meenakshi Amman Temple",
        description: "Explore magnificent temples, heritage cities and beautiful coastlines.",
        imageFile: "Madurai Meenakshi Amman Temple Gopuram.jpg",
        photographer: "deadrat",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Telangana",
        type: "State",
        highlight: "Charminar",
        description: "Discover historic Hyderabad, heritage monuments and regional cuisine.",
        imageFile: "Charminar, Hyderabad, Telangana, India.jpg",
        photographer: "Craftofolio.media",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Tripura",
        type: "State",
        highlight: "Ujjayanta Palace",
        description: "Explore royal heritage, green landscapes and cultural experiences.",
        imageFile: "The Ujjayanta Palace.jpg",
        photographer: "A Ghosh 2020",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Uttar Pradesh",
        type: "State",
        highlight: "Taj Mahal",
        description: "Discover iconic monuments, sacred cities and centuries of history.",
        imageFile: "Taj Mahal, Early twilight, Agra, India.jpg",
        photographer: "Vyacheslav Argenberg",
        license: "CC BY 4.0"
    },
    {
        name: "Uttarakhand",
        type: "State",
        highlight: "Valley of Flowers",
        description: "Experience Himalayan adventures, scenic valleys and spiritual journeys.",
        imageFile: "Valley of flowers uttaranchal full view.JPG",
        photographer: "Raghuram A.",
        license: "CC BY-SA 3.0"
    },
    {
        name: "West Bengal",
        type: "State",
        highlight: "Victoria Memorial",
        description: "Explore historic Kolkata, Himalayan landscapes and cultural heritage.",
        imageFile: "Victoria Memorial situated in Kolkata.jpg",
        photographer: "Subhrajyoti07",
        license: "CC BY-SA 4.0"
    },

    // 8 UNION TERRITORIES
    {
        name: "Andaman and Nicobar Islands",
        type: "Union Territory",
        highlight: "Radhanagar Beach",
        description: "Discover tropical islands, turquoise waters and beautiful beaches.",
        imageFile: "Radhanagar beach, Havelock islands, Andaman and Nicobar.JPG",
        photographer: "Anirvan Shukla",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Chandigarh",
        type: "Union Territory",
        highlight: "Rock Garden",
        description: "Explore planned city spaces, gardens and creative architecture.",
        imageFile: "Rock Garden of Chandigarh - bangle sculptures.JPG",
        photographer: "thoughtsillustrated",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Dadra and Nagar Haveli and Daman and Diu",
        type: "Union Territory",
        highlight: "Diu Fort",
        description: "Experience coastal heritage, historic forts and peaceful beaches.",
        imageFile: "Diu fort, India.JPG",
        photographer: "Aditya Mahar",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Delhi",
        type: "Union Territory",
        highlight: "Qutub Minar",
        description: "Discover India's capital, historic monuments and vibrant city life.",
        imageFile: "Qutub Minar, Delhi, India.jpg",
        photographer: "Abhishek Yadav",
        license: "CC BY-SA 3.0"
    },
    {
        name: "Jammu and Kashmir",
        type: "Union Territory",
        highlight: "Dal Lake",
        description: "Enjoy mountain scenery, lakes, gardens and peaceful valleys.",
        imageFile: "Dal Lake Hazratbal Srinagar.jpg",
        photographer: "Suhail Skindar Sofi",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Ladakh",
        type: "Union Territory",
        highlight: "Pangong Tso",
        description: "Explore dramatic mountains, high-altitude lakes and adventure routes.",
        imageFile: "Lake Pangong (Pangong Tso) in Ladakh.jpg",
        photographer: "ANKITNARANG297",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Lakshadweep",
        type: "Union Territory",
        highlight: "Agatti Islands",
        description: "Discover coral islands, clear lagoons and tropical coastal beauty.",
        imageFile: "Lakshadweep - Agatti Islands.jpg",
        photographer: "Asssagar",
        license: "CC BY-SA 4.0"
    },
    {
        name: "Puducherry",
        type: "Union Territory",
        highlight: "Promenade Beach",
        description: "Experience seaside promenades, French heritage and relaxed coastal life.",
        imageFile: "Pondicherry, Promenade Beach, Bay of Bengal, India.jpg",
        photographer: "Vyacheslav Argenberg",
        license: "CC BY 4.0"
    }
];

export const indiaRegions = regions.map((region) => ({
    ...region,
    imageUrl: commonsImage(region.imageFile),
    sourceUrl: commonsFilePage(region.imageFile),
}));

export default indiaRegions;