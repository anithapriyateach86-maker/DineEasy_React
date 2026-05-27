// Local mock restaurant dataset (converted from restaurants.json)
const restaurantsData = [
  {
    _id: "1",
    name: "Italian Bistro",
    cuisine: "Italian",
    location: "Downtown",
    description: "Authentic Italian cuisine with traditional recipes and fresh ingredients",
    openingHours: "11:00 AM - 10:00 PM",
    tableConfigurations: [
      { tableType: "2-seater", capacity: 2, totalTables: 10, availableTables: 8 },
      { tableType: "4-seater", capacity: 4, totalTables: 6, availableTables: 4 },
      { tableType: "6-seater", capacity: 6, totalTables: 4, availableTables: 2 }
    ],
    pricePerPerson: 25,
    amenities: ["WiFi", "Parking", "Outdoor Seating"],
    rating: 4.5,
    status: "open"
  },
  {
    _id: "2",
    name: "Sushi Master",
    cuisine: "Japanese",
    location: "East District",
    description: "Fresh sushi and authentic Japanese dining experience",
    openingHours: "12:00 PM - 11:00 PM",
    tableConfigurations: [
      { tableType: "2-seater", capacity: 2, totalTables: 8, availableTables: 6 },
      { tableType: "4-seater", capacity: 4, totalTables: 5, availableTables: 3 }
    ],
    pricePerPerson: 35,
    amenities: ["WiFi", "Bar", "Sake Selection"],
    rating: 4.7,
    status: "open"
  },
  {
    _id: "3",
    name: "BBQ House",
    cuisine: "American",
    location: "West Side",
    description: "Smoky BBQ meats and classic American sides",
    openingHours: "5:00 PM - 11:00 PM",
    tableConfigurations: [
      { tableType: "2-seater", capacity: 2, totalTables: 6, availableTables: 5 },
      { tableType: "4-seater", capacity: 4, totalTables: 8, availableTables: 6 },
      { tableType: "8-seater", capacity: 8, totalTables: 3, availableTables: 2 }
    ],
    pricePerPerson: 30,
    amenities: ["Parking", "Family Friendly", "Outdoor Seating"],
    rating: 4.3,
    status: "open"
  },
  {
    _id: "4",
    name: "Dragon Palace",
    cuisine: "Chinese",
    location: "Chinatown",
    description: "Traditional Chinese cuisine with dim sum and specialty dishes",
    openingHours: "10:00 AM - 10:00 PM",
    tableConfigurations: [
      { tableType: "2-seater", capacity: 2, totalTables: 12, availableTables: 10 },
      { tableType: "4-seater", capacity: 4, totalTables: 10, availableTables: 8 },
      { tableType: "6-seater", capacity: 6, totalTables: 5, availableTables: 3 }
    ],
    pricePerPerson: 22,
    amenities: ["WiFi", "Takeout", "Private Dining"],
    rating: 4.4,
    status: "open"
  },
  {
    _id: "5",
    name: "Spice Kitchen",
    cuisine: "Indian",
    location: "Central Square",
    description: "Aromatic Indian curries and tandoori specialties",
    openingHours: "11:30 AM - 10:30 PM",
    tableConfigurations: [
      { tableType: "2-seater", capacity: 2, totalTables: 8, availableTables: 7 },
      { tableType: "4-seater", capacity: 4, totalTables: 7, availableTables: 5 }
    ],
    pricePerPerson: 20,
    amenities: ["WiFi", "Vegetarian Options", "Catering"],
    rating: 4.6,
    status: "open"
  },
  {
    _id: "6",
    name: "Taco Fiesta",
    cuisine: "Mexican",
    location: "South Beach",
    description: "Vibrant Mexican flavors with tacos, burritos, and margaritas",
    openingHours: "12:00 PM - 11:00 PM",
    tableConfigurations: [
      { tableType: "2-seater", capacity: 2, totalTables: 10, availableTables: 8 },
      { tableType: "4-seater", capacity: 4, totalTables: 8, availableTables: 6 },
      { tableType: "6-seater", capacity: 6, totalTables: 4, availableTables: 3 }
    ],
    pricePerPerson: 18,
    amenities: ["Bar", "Outdoor Seating", "Live Music"],
    rating: 4.2,
    status: "open"
  }
];

export default restaurantsData;
