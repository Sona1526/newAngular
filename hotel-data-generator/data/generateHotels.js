const fs = require('fs');
const path = require('path');

const cities =[
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Ahmedabad",
  "Chennai",
  "Kolkata",
  "Surat",
  "Pune",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Thane",
  "Bhopal",
  "Visakhapatnam",
  "Pimpri-Chinchwad",
  "Patna",
  "Vadodara",
  "Ghaziabad",
  "Ludhiana",
  "Agra",
  "Nashik",
  "Faridabad",
  "Meerut",
  "Rajkot",
  "Kalyan-Dombivli",
  "Vasai-Virar",
  "Varanasi",
  "Srinagar",
  "Aurangabad",
  "Dhanbad",
  "Amritsar",
  "Navi Mumbai",
  "Prayagraj",
  "Howrah",
  "Ranchi",
  "Jabalpur",
  "Gwalior",
  "Coimbatore",
  "Vijayawada",
  "Jodhpur",
  "Madurai",
  "Raipur",
  "Kota",
  "Guwahati",
  "Chandigarh",
  "Solapur",
  "Hubli–Dharwad",
  "Tiruchirappalli",
  "Tiruppur",
  "Moradabad",
  "Mysore",
  "Bareilly",
  "Gurgaon",
  "Aligarh",
  "Jalandhar",
  "Bhubaneswar",
  "Salem",
  "Mira-Bhayandar",
  "Warangal",
  "Thiruvananthapuram",
  "Guntur",
  "Bhiwandi",
  "Saharanpur",
  "Gorakhpur",
  "Bikaner",
  "Amravati",
  "Noida",
  "Jamshedpur",
  "Bhilai",
  "Cuttack",
  "Firozabad",
  "Kochi",
  "Nellore",
  "Bhavnagar",
  "Dehradun",
  "Durgapur",
  "Asansol",
  "Nanded",
  "Kolhapur",
  "Ajmer",
  "Gulbarga",
  "Jamnagar",
  "Ujjain",
  "Loni",
  "Siliguri",
  "Jhansi",
  "Ulhasnagar",
  "Jammu",
  "Sangli-Miraj & Kupwad",
  "Mangalore",
  "Erode",
  "Belgaum",
  "Ambattur",
  "Tirunelveli",
  "Malegaon",
  "Gaya",
  "Jalgaon",
  "Udaipur"
]


const propertyTypes = [
  "Heritage Hotel", "City Hotel", "Hostel", "Serviced Apartment", "Houseboat",
  "Villa", "Resort", "Boutique Hotel", "Budget Hotel", "Eco Lodge", "Guest House"
];

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateHotel(id) {
  return {
    id: id.toString(),
    site: getRandomItem(cities),
    hotelName: `Hotel ${id}`,
    propertyType: getRandomItem(propertyTypes),
    starRating: +(Math.random() * 5).toFixed(1),
    petsAllowed: Math.random() < 0.5,
    reviewCount: Math.floor(Math.random() * 5000),
    reviewRating: +(Math.random() * 10).toFixed(1),
    shortDescriptions: [
      "World-class amenities",
      "Peaceful retreat"
    ],
    actualPrice: Math.floor(5000 + Math.random() * 15000),
    offerPrice: Math.floor(3000 + Math.random() * 12000),
    currency: "INR",
    checkInTime: "12:00 PM",
    checkOutTime: "11:00 AM",
    contact: {
      phone: "1234567890",
      email: `hotel${id}@example.com`
    },
    hotelAmenities: ["Parking", "WiFi", "Swimming Pool", "Breakfast"],
    roomFacilities: ["AC", "TV", "Private Bathroom", "WiFi"],
    choices: ["Free cancellation"],
    imageList: ["hotel-1", "hotel-2", "hotel-3","hotel-4","hotel-5","hotel-6","hotel-7","hotel-8"],
    roomTypes: [
      {
        name: "Deluxe",
        guests: 2,
        roomPrice: 4000,
        roomOfferPrice: 3200,
        beds: "1 King Bed",
        availability: 5
      }
    ],
    address: `Address ${id}, India`,
    location: {
      latitude: +(20 + Math.random() * 10).toFixed(6),
      longitude: +(70 + Math.random() * 10).toFixed(6)
    }
  };
}

const hotels = [];

for (let i = 1; i <= 1000; i++) {
  hotels.push(generateHotel(i));
}

const outputPath = path.join(__dirname, 'data', 'hotels.json');
fs.writeFileSync(outputPath, JSON.stringify(hotels, null, 2));
console.log(`✅ 1000 hotel entries saved to ${outputPath}`);
