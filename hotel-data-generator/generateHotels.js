const fs = require('fs');
const path = require('path');

const cities = [
  "Mumbai",
  "Delhi",
  "Goa",
  "Bangalore",
  "Hyderabad",
  "Ahmedabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Thane",
  "Bhopal",
  "Visakhapatnam",
  "Patna",
  "Vadodara",
  "Ludhiana",
  "Agra",
  "Varanasi",
  "Srinagar",
  "Amritsar",
  "Coimbatore",
  "Vijayawada",
  "Madurai",
  "Chandigarh",
  "Tiruchirappalli",
  "Tiruppur",
  "Mysore",
  "Gurgaon",
  "Bhubaneswar",
  "Salem",
  "Thiruvananthapuram",
  "Guntur",
  "Noida",
  "Kochi",
  "Nellore",
  "Jammu",
  "Mangalore",
  "Erode",
  "Tirunelveli",
]
const hotelNames = [
  "The Royal Crest",
  "Sapphire Sands Resort",
  "Lotus Heritage Inn",
  "The Grand Banyan",
  "Tranquil Heights",
  "Crimson Orchid Hotel",
  "Whispering Palms Resort",
  "Urban Nest Suites",
  "Serene Meadows",
  "The Majestic Pearl",
  "Golden Horizon Hotel",
  "The Lakeview Retreat",
  "Starlight Residency",
  "The Blue Fern",
  "Amber Grove Inn",
  "Peacock Palace",
  "The Ivory Leaf",
  "The Maple Grand",
  "Moonstone Villas",
  "Coral Bay Inn",
  "The Regal Orchid",
  "The Sunrise Manor",
  "Emerald Isle Resort",
  "Jasmine Breeze Hotel",
  "Silver Crest Stay",
  "The Rustic Crown",
  "Ocean Mist Residency",
  "The Twilight Haven",
  "Alpine Springs",
  "Crimson Tide Hotel",
  "The Velvet Rose",
  "Hilltop Heritage Inn",
  "The Forest Edge",
  "Sapphire Skyline",
  "The Monsoon Mansion",
  "Golden Mango Hotel",
  "Casa de Royal",
  "Blue Lotus Retreat",
  "The Lotus Lagoon",
  "The Azure Arcadia",
  "Dune View Hotel",
  "White Orchid Inn",
  "Panorama Heights",
  "The Terracotta Inn",
  "Cactus Bloom Stay",
  "Royal Cascade Resort",
  "Riverstone Retreat",
  "The Saffron Nest",
  "The Blisswood",
  "Hotel Seraphine",
  "Heritage Echoes",
  "Tranquil Trail Inn",
  "The Cinnamon Courtyard",
  "Hotel Pacific Aura",
  "The Olive Hill",
  "Nirvana Nook",
  "The Amber Mirage",
  "Banyan Breeze Hotel",
  "The Twilight Orchid",
  "The Wildflower Grove",
  "Sunset Horizon Inn",
  "Crimson Canyon Hotel",
  "Vibe Urban Stay",
  "Palace on the Lake",
  "Golden Palms Retreat",
  "The Misty Vale",
  "The Zephyr Hotel",
  "Blue Horizon Residency",
  "The Sterling Maple",
  "The Copper Ridge",
  "Green Haven Inn",
  "Ocean Pearl Resort",
  "The Tented Treehouse",
  "Bluebell Residency",
  "Solstice Suites",
  "Majestic Trails Resort",
  "The Cloudberry Inn",
  "Desert Mirage Stay",
  "The Silver Birch",
  "Cobalt Cove Retreat",
  "The Banyan Court",
  "Serenity Shore Inn",
  "Amber Valley Villa",
  "Lotus Glade Hotel",
  "Whispering Winds Lodge",
  "Wildflower Court",
  "Grand Mist Inn",
  "The Pine Crest",
  "The Monarch Inn",
  "Azure Valley Retreat",
  "The Jasmine Pavilion",
  "Coral Vista Hotel",
  "The Highland Glow",
  "The Silk Route Stay",
  "Magnolia Edge Inn",
  "Golden Fern Resort",
  "Cascade Ridge Hotel",
  "Meadow Crest Villas",
  "The Rustic Pavilion",
  "Starlight Garden Hotel"
];
const propertyTypes = [
  "Heritage Hotel", "City Hotel", "Hostel", "Serviced Apartment", "Houseboat",
  "Villa", "Resort", "Boutique Hotel", "Budget Hotel", "Eco Lodge", "Guest House"
];

const hotelAmenities = ["Free WiFi", "Parking", "Restaurant", "Gym", "Room service", "Non-smoking rooms", "Family rooms", "24-hour front desk", "Breakfast" ,"Brakfast and Dinner"];
const roomFacilities = [
  "Air conditioning", "Non Air conditioning","Private bathroom", "Flat-screen TV", "Free WiFi", "Balcony", "Sea View", "Sofa", "table chairs",
  "hot water", "shower", "hand shower", "Free toiletries", "Toilet Towels", "Socket near the bed", "Seating Area", "TV",
  "Telephone", "Fan", "Cable channels", "Wardrobe or closet", "Clothes rack", "Drying rack for clothing", "Toilet paper", "Hand sanitiser"
];
const choices = ["Late check-out, Early check-in", "Includes parking", "Pay at property", "Free cancellation", "No credit card needed"];
const roomTypesName = ["Single", "Deluxe", "Suite", "Family", "Luxury"];
const imageLists = ["hotel-1", "hotel-2", "hotel-3", "hotel-4", "hotel-5", "hotel-6", "hotel-7", "hotel-8", "hotel-9", "hotel-10", "hotel-11", "hotel-12", "hotel-13", "hotel-14", "hotel-15"];
const roomTypesGuests = [1, 2, 3];
const roomTypesAvailability = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const roomTypesBeds = ["1 Single bed", "1 Double bed", "1 king bed"];
const streetNames = [
  "MG Road", "Station Road", "Church Street", "Main Bazaar", "Nehru Street", "Park Avenue",
  "Link Road", "Circular Road", "VIP Road", "College Road", "Market Road", "Temple Street",
  "Rajpath", "Gandhi Road", "Ambedkar Marg"
];

const localities = [
  "Civil Lines", "Lajpat Nagar", "Ashok Nagar", "Sadar Bazar", "Old City", "Green Park",
  "Banjara Hills", "Rajendra Nagar", "Sector 10", "Sector 22", "Shivaji Nagar", "Kailash Colony",
  "Lake View Colony", "Fort Area", "High Grounds"
];

// Utility functions
function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomUniqueItems(array, count) {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generatePhoneNumber() {
  const prefix = "+91";
  let number = "";
  for (let i = 0; i < 10; i++) {
    number += Math.floor(Math.random() * 10);
  }
  return prefix + number;
}

function generateHotel(id) {
  return {
    id: id.toString(),
    site: getRandomItem(cities),
    hotelName: getRandomItem(hotelNames),
    propertyType: getRandomItem(propertyTypes),
    starRating:  2 + 0.5 * Math.floor(Math.random() * 7),
    petsAllowed: Math.random() < 0.5,
    reviewCount: Math.floor(Math.random() * 5000),
    reviewRating: +(Math.random() * 10).toFixed(1),
    shortDescriptions: [
      "Located in a prime area with easy access to local attractions.",
      "Guests appreciate the excellent service and facilities."
    ],

    currency: "INR",
    checkInTime: "12:00 PM",
    checkOutTime: "11:00 AM",
    contact: {
      phone: generatePhoneNumber(),
      email: `hotel${id}@example.com`
    },
    roomFacilities: getRandomUniqueItems(roomFacilities, 10),
    hotelAmenities: getRandomUniqueItems(hotelAmenities, 5),
    choices: getRandomUniqueItems(choices, 3),
    imageList: getRandomUniqueItems(imageLists, 8),
    roomTypes: Array.from({ length: 2 + Math.floor(Math.random() * 3) }, (_, index) => {
      const name = getRandomItem(roomTypesName);
      let guests = 2;
      if (["Family", "Suite", "Luxury"].includes(name)) {
        guests = 3 + Math.floor(Math.random() * 8); // 3 to 10
      }
      return {
        id:index+1,
        name,
        guests,
        roomPrice: 3000 + Math.floor(Math.random() * 4000),
        offerPrice: Math.floor(10 + Math.random() * 51),
        beds: getRandomItem(roomTypesBeds),
        availability: getRandomItem(roomTypesAvailability)
      };
    }),
    address:  getRandomItem(streetNames) + getRandomItem(localities),
    location: {
      latitude: +(20 + Math.random() * 10).toFixed(6),
      longitude: +(70 + Math.random() * 10).toFixed(6)
    }
  };
}

// Generate 2500 hotels
const hotels = [];
for (let i = 1; i <= 2500; i++) {
  hotels.push(generateHotel(i));
}

// Save to hotels.json
const outputPath = path.join(__dirname, 'data', 'hotels.json');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(hotels, null, 2));

console.log(`✅ 2500 hotel entries saved to ${outputPath}`);
