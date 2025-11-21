export const houseData = {
  id: "modern-apartment-001",
  title: "Modern Orrivo Residence in Amsterdam",
  address: "Nieuwmarkt 15, 1012 CR Amsterdam",
  price: "€ 425.000 k.k.",
  description: "Beautiful modern apartment in the heart of Amsterdam with a spacious living room, comfortable bedroom, modern kitchen, and charming balcony. Perfect for urban living with all amenities within walking distance.",
  heroImage: "/assets/832_2160.jpg",
  specifications: {
    size: "52 m²",
    plotSize: "N/A",
    yearBuilt: 2018,
    architecture: "Modern"
  },
  features: [
    "Central location in Amsterdam",
    "Modern kitchen with built-in appliances",
    "Spacious living room with large windows",
    "Private balcony",
    "Recently renovated bathroom",
    "Built-in storage solutions",
    "Energy label A",
    "Close to public transport"
  ],
  totalArea: "52 m²",
  rooms: [
    {
      id: "woonkamer",
      name: "Woonkamer",
      description: "Spacious and bright living room with large windows providing plenty of natural light. The room features modern flooring and is perfect for relaxation and entertaining guests.",
      images: [
        "/assets/832_2160.jpg",
        "/assets/846_2160.jpg",
        "/assets/853_2160.jpg",
        "/assets/873_2160.jpg"
      ],
      features: [
        "Large windows with street view",
        "Modern laminate flooring",
        "Built-in lighting",
        "Space for dining area",
        "High ceilings"
      ],
      size: "28.5 m²",
      coordinates: { x: 350, y: 120, width: 280, height: 380 }
    },
    {
      id: "slaapkamer",
      name: "Slaapkamer",
      description: "Comfortable bedroom with ample space for a double bed and wardrobe. The room offers a peaceful environment for rest and relaxation.",
      images: [
        "/assets/824_2160.jpg",
        "/assets/825_2160.jpg",
        "/assets/826_2160.jpg",
        "/assets/831_2160.jpg"
      ],
      features: [
        "Space for double bed",
        "Built-in wardrobe",
        "Natural light",
        "Quiet location",
        "Modern flooring"
      ],
      size: "13.7 m²",
      coordinates: { x: 50, y: 240, width: 220, height: 260 }
    },
    {
      id: "keuken",
      name: "Keuken",
      description: "Modern kitchen equipped with all necessary appliances and plenty of storage space. Perfect for cooking and food preparation.",
      images: [
        "/assets/855_2160.jpg",
        "/assets/856_2160.jpg",
        "/assets/860_2160.jpg",
        "/assets/861_2160.jpg"
      ],
      features: [
        "Built-in appliances",
        "Ample storage space",
        "Modern countertops",
        "Efficient layout",
        "Good ventilation"
      ],
      size: "6.0 m²",
      coordinates: { x: 520, y: 520, width: 110, height: 100 }
    },
    {
      id: "badkamer",
      name: "Badkamer",
      description: "Recently renovated bathroom with modern fixtures and a relaxing bathtub. Clean and functional design with quality materials.",
      images: [
        "/assets/863_2160.jpg",
        "/assets/864_2160.jpg",
        "/assets/865_2160.jpg",
        "/assets/866_2160.jpg"
      ],
      features: [
        "Modern bathtub",
        "Walk-in shower",
        "Contemporary fixtures",
        "Good ventilation",
        "Quality tiles"
      ],
      size: "4.2 m²",
      coordinates: { x: 50, y: 520, width: 120, height: 100 }
    },
    {
      id: "hal",
      name: "Hal",
      description: "Central hallway connecting all rooms with built-in storage solutions and modern finishes.",
      images: [
        "/assets/832_2160.jpg",
        "/assets/873_2160.jpg"
      ],
      features: [
        "Central location",
        "Built-in storage",
        "Modern flooring",
        "Good lighting"
      ],
      size: "3.5 m²",
      coordinates: { x: 280, y: 520, width: 100, height: 100 }
    },
    {
      id: "balkon",
      name: "Balkon",
      description: "Private balcony perfect for morning coffee or evening relaxation. Offers a nice outdoor space in the urban environment.",
      images: [
        "/assets/873_2160.jpg"
      ],
      features: [
        "Private outdoor space",
        "Morning sun",
        "City views",
        "Space for small furniture"
      ],
      size: "3.8 m²",
      coordinates: { x: 50, y: 120, width: 220, height: 80 }
    },
    {
      id: "kast",
      name: "Kast",
      description: "Built-in storage closet providing additional storage space for household items.",
      images: [
        "/assets/832_2160.jpg"
      ],
      features: [
        "Built-in shelving",
        "Additional storage",
        "Easy access"
      ],
      size: "1.2 m²",
      coordinates: { x: 50, y: 500, width: 220, height: 20 }
    }
  ]
};

export const roomsData = [
  {
    id: "living-room",
    name: "Living Room",
    description: "Spacious open-plan living area with floor-to-ceiling windows offering breathtaking ocean views. Features premium hardwood flooring, built-in entertainment center, and seamless indoor-outdoor flow.",
    images: ["/assets/824_2160.jpg", "/assets/825_2160.jpg"],
    features: ["Ocean Views", "Hardwood Floors", "Built-in Entertainment", "Open Plan"],
    size: "45 sqm",
    coordinates: { x: 150, y: 200, width: 120, height: 80 }
  },
  {
    id: "kitchen",
    name: "Gourmet Kitchen", 
    description: "State-of-the-art kitchen with premium appliances, marble countertops, and custom cabinetry. Features a large island with breakfast bar and butler's pantry.",
    images: ["/assets/826_2160.jpg", "/assets/831_2160.jpg"],
    features: ["Marble Counters", "Premium Appliances", "Island Bar", "Butler's Pantry"],
    size: "32 sqm",
    coordinates: { x: 280, y: 200, width: 100, height: 60 }
  },
  {
    id: "master-bedroom",
    name: "Master Suite",
    description: "Luxurious master bedroom with walk-in closet and en-suite bathroom. Private balcony with ocean views and premium finishes throughout.",
    images: ["/assets/832_2160.jpg", "/assets/841_2160.jpg"],
    features: ["Ocean Views", "Walk-in Closet", "En-suite", "Private Balcony"],
    size: "38 sqm",
    coordinates: { x: 150, y: 100, width: 110, height: 80 }
  },
  {
    id: "guest-bedroom",
    name: "Guest Bedroom",
    description: "Comfortable guest bedroom with built-in wardrobes and access to shared bathroom. Large windows provide natural light and garden views.",
    images: ["/assets/846_2160.jpg", "/assets/853_2160.jpg"],
    features: ["Built-in Wardrobes", "Garden Views", "Natural Light", "Shared Bathroom"],
    size: "25 sqm",
    coordinates: { x: 280, y: 100, width: 80, height: 70 }
  },
  {
    id: "dining-room",
    name: "Dining Room",
    description: "Elegant dining space adjacent to the kitchen and living areas. Perfect for entertaining with seating for 8 and direct access to the outdoor terrace.",
    images: ["/assets/855_2160.jpg", "/assets/856_2160.jpg"],
    features: ["Seats 8", "Terrace Access", "Open Plan", "Entertainment Ready"],
    size: "28 sqm",
    coordinates: { x: 200, y: 280, width: 90, height: 60 }
  },
  {
    id: "bathroom",
    name: "Master Bathroom",
    description: "Spa-like master bathroom with freestanding tub, walk-in shower, and double vanity. Premium marble finishes and heated floors.",
    images: ["/assets/860_2160.jpg", "/assets/861_2160.jpg"],
    features: ["Freestanding Tub", "Walk-in Shower", "Double Vanity", "Heated Floors"],
    size: "18 sqm",
    coordinates: { x: 300, y: 140, width: 60, height: 50 }
  },
  {
    id: "outdoor-area",
    name: "Outdoor Terrace",
    description: "Expansive outdoor entertainment area with swimming pool, built-in braai, and panoramic ocean views. Perfect for year-round entertaining.",
    images: ["/assets/863_2160.jpg", "/assets/864_2160.jpg"],
    features: ["Swimming Pool", "Built-in Braai", "Ocean Views", "Entertainment Area"],
    size: "65 sqm",
    coordinates: { x: 100, y: 350, width: 200, height: 80 }
  },
  {
    id: "study",
    name: "Home Office",
    description: "Quiet home office space with built-in desk and shelving. Large windows provide natural light and inspiring views for productive work.",
    images: ["/assets/865_2160.jpg", "/assets/866_2160.jpg"],
    features: ["Built-in Desk", "Natural Light", "Quiet Space", "Storage"],
    size: "15 sqm",
    coordinates: { x: 380, y: 180, width: 70, height: 60 }
  },
  {
    id: "garage",
    name: "Double Garage",
    description: "Secure double garage with direct access to the house. Additional storage space and electric door openers for convenience.",
    images: ["/assets/873_2160.jpg"],
    features: ["Double Bay", "Direct Access", "Storage", "Electric Doors"],
    size: "40 sqm",
    coordinates: { x: 50, y: 150, width: 80, height: 100 }
  }
]