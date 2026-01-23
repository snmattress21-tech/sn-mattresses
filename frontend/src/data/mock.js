// Mock data for SN Mattresses website - Enhanced Product Catalog

export const brandInfo = {
  name: "SN MATTRESSES",
  tagline: "Experience the sleep by SN Mattress",
  shortDescription: "All Luxury Mattresses Available | Low to High Range | Own Manufacturer | Wholesale Supplier",
  rating: 4.9,
  reviewCount: 118,
  phone: "082476 10564",
  whatsapp: "918247610564",
  instagram: "@sleep_nice_mattresses",
  instagramUrl: "https://instagram.com/sleep_nice_mattresses",
  address: "Mir Mehamood Pahadi Rd, opposite Rhamat Function Hall, Jala Baba Nagar, Kishan Bagh, Hyderabad, Telangana 500048",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.123456789!2d78.4367!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSN%20Mattresses!5e0!3m2!1sen!2sin!4v1234567890"
};

export const highlights = [
  {
    id: 1,
    title: "Own Manufacturer",
    description: "Direct from factory to your home",
    icon: "Factory"
  },
  {
    id: 2,
    title: "Value For Money",
    description: "Premium quality at best prices",
    icon: "BadgeIndianRupee"
  },
  {
    id: 3,
    title: "Premium Quality",
    description: "Top-grade materials guaranteed",
    icon: "Award"
  }
];

// Product Configuration Options
export const colorOptions = [
  { id: "white", name: "Pearl White", hex: "#FFFFFF", border: "#e5e7eb" },
  { id: "maroon", name: "Royal Maroon", hex: "#800020" },
  { id: "cream", name: "Ivory Cream", hex: "#FFFDD0" },
  { id: "blue", name: "Ocean Blue", hex: "#1e40af" },
  { id: "coffee", name: "Coffee Brown", hex: "#6F4E37" },
  { id: "grey", name: "Slate Grey", hex: "#708090" }
];

export const thicknessOptions = [
  { id: "2", label: '2"', inches: 2, priceMultiplier: 0.6 },
  { id: "4", label: '4"', inches: 4, priceMultiplier: 0.8 },
  { id: "5", label: '5"', inches: 5, priceMultiplier: 0.9 },
  { id: "6", label: '6"', inches: 6, priceMultiplier: 1.0 },
  { id: "8", label: '8"', inches: 8, priceMultiplier: 1.3 }
];

export const sizeOptions = [
  { id: "single", name: "Single", dimensions: "72\" x 36\"", priceMultiplier: 0.7 },
  { id: "diwan", name: "Diwan", dimensions: "72\" x 48\"", priceMultiplier: 0.85 },
  { id: "double", name: "Double", dimensions: "72\" x 54\"", priceMultiplier: 1.0 },
  { id: "queen", name: "Queen", dimensions: "78\" x 60\"", priceMultiplier: 1.15 },
  { id: "king", name: "King", dimensions: "78\" x 72\"", priceMultiplier: 1.35 },
  { id: "custom", name: "Custom Size", dimensions: "Your Choice", priceMultiplier: 1.5 }
];

export const warrantyOptions = [
  { id: "1", years: 1, label: "1 Year", badge: "Standard", priceAdd: 0 },
  { id: "2", years: 2, label: "2 Years", badge: "Extended", priceAdd: 500 },
  { id: "5", years: 5, label: "5 Years", badge: "Premium", priceAdd: 1500 },
  { id: "10", years: 10, label: "10 Years", badge: "Lifetime Care", priceAdd: 3000 }
];

export const categories = [
  {
    id: 1,
    name: "Orthopedic Mattress",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
    slug: "orthopedic",
    description: "Medical-grade support for spine alignment"
  },
  {
    id: 2,
    name: "Latex Mattress",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop",
    slug: "latex",
    description: "Natural bounce & breathability"
  },
  {
    id: 3,
    name: "Memory Foam Mattress",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    slug: "memory-foam",
    description: "Body-contouring comfort"
  },
  {
    id: 4,
    name: "Super-Soft Mattress",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=300&fit=crop",
    slug: "super-soft",
    description: "Cloud-like sleeping experience"
  },
  {
    id: 5,
    name: "Spring Mattress",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
    slug: "spring",
    description: "Classic bounce & support"
  },
  {
    id: 6,
    name: "HR (High Resilience)",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
    slug: "hr-foam",
    description: "Long-lasting firmness"
  },
  {
    id: 7,
    name: "Pocket Spring Mattress",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop",
    slug: "pocket-spring",
    description: "Zero motion transfer"
  },
  {
    id: 8,
    name: "SN Regular",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    slug: "sn-regular",
    description: "Budget-friendly comfort"
  },
  {
    id: 9,
    name: "Pillows & Accessories",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=300&fit=crop",
    slug: "accessories",
    description: "Complete your sleep setup"
  }
];

export const products = [
  // ORTHOPEDIC MATTRESSES
  {
    id: 1,
    name: "SpineGuard Pro Orthopedic",
    category: "orthopedic",
    type: "mattress",
    price: 24999,
    originalPrice: 34999,
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop"
    ],
    description: "Doctor-recommended orthopedic mattress with advanced spine alignment technology. Perfect for back pain relief.",
    features: ["7-Zone Support System", "Medical Grade Foam", "Anti-Microbial Fabric", "Breathable Design"],
    benefits: ["Relieves Back Pain", "Improves Posture", "Deep Sleep Quality", "Pressure Point Relief"],
    availableColors: ["white", "grey", "cream"],
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    defaultWarranty: "5",
    tag: "Best Seller",
    isNew: false,
    isFeatured: true
  },
  {
    id: 2,
    name: "MediFlex Orthopedic Plus",
    category: "orthopedic",
    type: "mattress",
    price: 32999,
    originalPrice: 45999,
    rating: 4.8,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop"
    ],
    description: "Premium orthopedic mattress with advanced lumbar support and cooling gel technology.",
    features: ["Cooling Gel Layer", "Lumbar Support Zone", "Hypoallergenic", "Euro Top Design"],
    benefits: ["Temperature Control", "Spinal Alignment", "Allergy Free Sleep", "Luxury Comfort"],
    availableColors: ["white", "blue", "grey"],
    availableThickness: ["5", "6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    defaultWarranty: "10",
    tag: "Premium",
    isNew: true,
    isFeatured: true
  },

  // LATEX MATTRESSES
  {
    id: 3,
    name: "NaturaBounce Latex Elite",
    category: "latex",
    type: "mattress",
    price: 38999,
    originalPrice: 52999,
    rating: 4.9,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop"
    ],
    description: "100% natural latex mattress with superior bounce and eco-friendly materials.",
    features: ["100% Natural Latex", "Pinhole Technology", "Organic Cotton Cover", "Eco-Certified"],
    benefits: ["Natural Bounce", "Eco-Friendly", "Dust Mite Resistant", "15+ Years Durability"],
    availableColors: ["white", "cream"],
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    defaultWarranty: "10",
    tag: "Eco-Friendly",
    isNew: false,
    isFeatured: true
  },
  {
    id: 4,
    name: "PureRest Latex Comfort",
    category: "latex",
    type: "mattress",
    price: 28999,
    originalPrice: 38999,
    rating: 4.7,
    reviews: 38,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop"
    ],
    description: "Hybrid latex mattress combining natural comfort with modern technology.",
    features: ["Hybrid Latex Core", "Breathable Layers", "Anti-Bacterial", "Medium-Firm Feel"],
    benefits: ["Cool Sleep", "Natural Materials", "Long Lasting", "Body Support"],
    availableColors: ["white", "cream", "grey"],
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king"],
    defaultWarranty: "5",
    tag: "",
    isNew: false,
    isFeatured: false
  },

  // MEMORY FOAM MATTRESSES
  {
    id: 5,
    name: "CloudDream Memory Luxe",
    category: "memory-foam",
    type: "mattress",
    price: 22999,
    originalPrice: 32999,
    rating: 4.9,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop"
    ],
    description: "Premium memory foam mattress with cooling gel infusion for the ultimate sleep experience.",
    features: ["Cooling Gel Memory Foam", "Zero Motion Transfer", "Pressure Relief", "Removable Cover"],
    benefits: ["Body Contouring", "Partner-Friendly", "Pain Relief", "Easy Maintenance"],
    availableColors: ["white", "grey", "blue"],
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    defaultWarranty: "5",
    tag: "Most Popular",
    isNew: false,
    isFeatured: true
  },
  {
    id: 6,
    name: "SleepWell Memory Pro",
    category: "memory-foam",
    type: "mattress",
    price: 18999,
    originalPrice: 26999,
    rating: 4.7,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop"
    ],
    description: "High-density memory foam mattress perfect for everyday comfort and support.",
    features: ["High-Density Foam", "Quilted Top", "Anti-Dust Mite", "Fire Retardant"],
    benefits: ["Affordable Luxury", "Durable", "Hygienic", "Safe Materials"],
    availableColors: ["white", "cream", "maroon"],
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king"],
    defaultWarranty: "2",
    tag: "Value Pick",
    isNew: false,
    isFeatured: false
  },

  // SUPER-SOFT MATTRESSES
  {
    id: 7,
    name: "PlushCloud Ultra Soft",
    category: "super-soft",
    type: "mattress",
    price: 26999,
    originalPrice: 36999,
    rating: 4.8,
    reviews: 76,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop"
    ],
    description: "Luxuriously soft mattress with pillow-top design for cloud-like comfort.",
    features: ["Pillow Top Layer", "Ultra Soft Foam", "Silk Touch Fabric", "Multi-Layer Design"],
    benefits: ["Cloud-Like Feel", "Luxury Sleep", "Soft Landing", "Premium Comfort"],
    availableColors: ["white", "cream", "blue"],
    availableThickness: ["5", "6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    defaultWarranty: "5",
    tag: "Luxury",
    isNew: true,
    isFeatured: true
  },
  {
    id: 8,
    name: "DreamSoft Feather Touch",
    category: "super-soft",
    type: "mattress",
    price: 19999,
    originalPrice: 28999,
    rating: 4.6,
    reviews: 54,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop"
    ],
    description: "Extra soft mattress with feather-like comfort for side sleepers.",
    features: ["Feather Touch Foam", "Side Sleeper Friendly", "Soft Quilted Cover", "Edge Support"],
    benefits: ["Side Sleeper Comfort", "Gentle Support", "Cozy Feel", "Stable Edges"],
    availableColors: ["white", "cream", "grey"],
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king"],
    defaultWarranty: "2",
    tag: "",
    isNew: false,
    isFeatured: false
  },

  // SPRING MATTRESSES
  {
    id: 9,
    name: "BounceMax Spring Royal",
    category: "spring",
    type: "mattress",
    price: 16999,
    originalPrice: 24999,
    rating: 4.7,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop"
    ],
    description: "Classic Bonnell spring mattress with excellent bounce and traditional support.",
    features: ["Bonnell Spring System", "Foam Padding", "Quilted Surface", "Reinforced Edges"],
    benefits: ["Classic Bounce", "Firm Support", "Affordable", "Durable"],
    availableColors: ["white", "maroon", "blue", "coffee"],
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    defaultWarranty: "2",
    tag: "Budget Friendly",
    isNew: false,
    isFeatured: true
  },
  {
    id: 10,
    name: "SpringFlex Comfort Plus",
    category: "spring",
    type: "mattress",
    price: 14999,
    originalPrice: 21999,
    rating: 4.5,
    reviews: 68,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop"
    ],
    description: "Value-oriented spring mattress with good support and comfort layers.",
    features: ["Spring Core", "Comfort Foam Layer", "Cotton Fabric", "Good Ventilation"],
    benefits: ["Value for Money", "Good Support", "Breathable", "Easy Care"],
    availableColors: ["white", "cream", "maroon"],
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king"],
    defaultWarranty: "1",
    tag: "",
    isNew: false,
    isFeatured: false
  },

  // HR (HIGH RESILIENCE) MATTRESSES
  {
    id: 11,
    name: "EnduraFlex HR Premium",
    category: "hr-foam",
    type: "mattress",
    price: 21999,
    originalPrice: 30999,
    rating: 4.8,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop"
    ],
    description: "High resilience foam mattress that maintains shape and firmness for years.",
    features: ["HR 40 Density Foam", "Shape Memory", "Anti-Sag Technology", "Premium Cover"],
    benefits: ["Long Lasting Firmness", "No Sagging", "Consistent Support", "15+ Years Life"],
    availableColors: ["white", "grey", "coffee"],
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    defaultWarranty: "10",
    tag: "Long Lasting",
    isNew: false,
    isFeatured: true
  },
  {
    id: 12,
    name: "ResilientRest HR Plus",
    category: "hr-foam",
    type: "mattress",
    price: 17999,
    originalPrice: 25999,
    rating: 4.6,
    reviews: 43,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop"
    ],
    description: "Affordable HR foam mattress with excellent bounce-back properties.",
    features: ["HR 35 Density", "Quick Recovery", "Firm Feel", "Durable Construction"],
    benefits: ["Quick Bounce Back", "Firm Support", "Budget Friendly", "Good Durability"],
    availableColors: ["white", "cream", "blue"],
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king"],
    defaultWarranty: "5",
    tag: "",
    isNew: false,
    isFeatured: false
  },

  // POCKET SPRING MATTRESSES
  {
    id: 13,
    name: "ZeroMotion Pocket Elite",
    category: "pocket-spring",
    type: "mattress",
    price: 34999,
    originalPrice: 48999,
    rating: 4.9,
    reviews: 72,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop"
    ],
    description: "Premium pocket spring mattress with 1000+ individually wrapped coils for zero motion transfer.",
    features: ["1000+ Pocket Springs", "Zero Motion Transfer", "Memory Foam Top", "Luxury Knit Cover"],
    benefits: ["Partner-Friendly", "Individual Support", "Luxury Feel", "Silent Sleep"],
    availableColors: ["white", "grey", "blue"],
    availableThickness: ["6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    defaultWarranty: "10",
    tag: "Premium Choice",
    isNew: true,
    isFeatured: true
  },
  {
    id: 14,
    name: "PocketComfort Hybrid",
    category: "pocket-spring",
    type: "mattress",
    price: 27999,
    originalPrice: 38999,
    rating: 4.7,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop"
    ],
    description: "Hybrid pocket spring mattress combining spring support with foam comfort.",
    features: ["750 Pocket Coils", "Foam Comfort Layer", "Edge Support", "Breathable Design"],
    benefits: ["Best of Both", "Good Support", "Stable Edges", "Cool Sleep"],
    availableColors: ["white", "cream", "maroon"],
    availableThickness: ["5", "6", "8"],
    availableSizes: ["double", "queen", "king"],
    defaultWarranty: "5",
    tag: "",
    isNew: false,
    isFeatured: false
  },

  // SN REGULAR (BUDGET) MATTRESSES
  {
    id: 15,
    name: "SN Regular Comfort",
    category: "sn-regular",
    type: "mattress",
    price: 6999,
    originalPrice: 10999,
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop"
    ],
    description: "Our signature budget-friendly mattress with reliable comfort for everyday use.",
    features: ["PU Foam Core", "Cotton Cover", "Basic Quilting", "Lightweight"],
    benefits: ["Most Affordable", "Good Basic Comfort", "Easy to Handle", "Quick Delivery"],
    availableColors: ["white", "maroon", "blue", "cream", "coffee", "grey"],
    availableThickness: ["2", "4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    defaultWarranty: "1",
    tag: "Best Value",
    isNew: false,
    isFeatured: true
  },
  {
    id: 16,
    name: "SN Regular Plus",
    category: "sn-regular",
    type: "mattress",
    price: 8999,
    originalPrice: 13999,
    rating: 4.6,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop"
    ],
    description: "Upgraded budget mattress with extra padding and better durability.",
    features: ["Enhanced Foam", "Better Quilting", "Fabric Options", "Improved Edges"],
    benefits: ["Better Than Basic", "More Durable", "Color Options", "Better Support"],
    availableColors: ["white", "maroon", "blue", "cream", "coffee", "grey"],
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    defaultWarranty: "2",
    tag: "",
    isNew: false,
    isFeatured: false
  },

  // ACCESSORIES - PILLOWS
  {
    id: 17,
    name: "CloudRest Memory Pillow",
    category: "accessories",
    type: "pillow",
    subType: "memory",
    price: 1499,
    originalPrice: 2499,
    rating: 4.8,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop"
    ],
    description: "Ergonomic memory foam pillow with cervical support for neck pain relief.",
    features: ["Memory Foam Core", "Cervical Contour", "Breathable Cover", "Washable Case"],
    benefits: ["Neck Pain Relief", "Maintains Shape", "Cool Sleep", "Easy Care"],
    availableColors: ["white", "grey"],
    sizes: ["Standard", "King Size"],
    tag: "Best Seller",
    isNew: false,
    isFeatured: true
  },
  {
    id: 18,
    name: "SoftNest Memory Pillow Deluxe",
    category: "accessories",
    type: "pillow",
    subType: "memory",
    price: 1999,
    originalPrice: 3299,
    rating: 4.9,
    reviews: 167,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop"
    ],
    description: "Premium gel-infused memory pillow with cooling technology.",
    features: ["Gel-Infused Memory Foam", "Cooling Gel Layer", "Bamboo Cover", "Orthopedic Design"],
    benefits: ["Stay Cool", "Premium Support", "Eco-Friendly", "Doctor Recommended"],
    availableColors: ["white", "blue"],
    sizes: ["Standard", "Queen", "King Size"],
    tag: "Premium",
    isNew: true,
    isFeatured: true
  },
  {
    id: 19,
    name: "ComfortCloud Fabric Pillow",
    category: "accessories",
    type: "pillow",
    subType: "fabric",
    price: 599,
    originalPrice: 999,
    rating: 4.5,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop"
    ],
    description: "Classic cotton-filled pillow with soft, plush feel.",
    features: ["Cotton Filling", "Soft Feel", "Breathable", "Machine Washable"],
    benefits: ["Affordable", "Traditional Comfort", "Easy to Wash", "Lightweight"],
    availableColors: ["white"],
    sizes: ["Standard", "King Size"],
    tag: "Budget Pick",
    isNew: false,
    isFeatured: false
  },
  {
    id: 20,
    name: "SilkTouch Fabric Pillow Premium",
    category: "accessories",
    type: "pillow",
    subType: "fabric",
    price: 899,
    originalPrice: 1499,
    rating: 4.6,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop"
    ],
    description: "Microfiber filled pillow with silky-smooth cover for luxury feel.",
    features: ["Microfiber Fill", "Silky Cover", "Anti-Allergen", "Durable"],
    benefits: ["Luxury Feel", "Hypoallergenic", "Long Lasting", "Soft Touch"],
    availableColors: ["white", "cream"],
    sizes: ["Standard", "Queen", "King Size"],
    tag: "",
    isNew: false,
    isFeatured: false
  },

  // MATTRESS PROTECTORS
  {
    id: 21,
    name: "ShieldGuard Mattress Protector",
    category: "accessories",
    type: "protector",
    price: 1299,
    originalPrice: 1999,
    rating: 4.7,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop"
    ],
    description: "Waterproof mattress protector with breathable membrane technology.",
    features: ["100% Waterproof", "Breathable Membrane", "Deep Pocket Design", "Noiseless"],
    benefits: ["Protects Mattress", "Cool Sleep", "Fits All Mattresses", "Silent"],
    availableColors: ["white"],
    availableSizes: ["single", "diwan", "double", "queen", "king"],
    tag: "Essential",
    isNew: false,
    isFeatured: true
  },
  {
    id: 22,
    name: "UltraShield Premium Protector",
    category: "accessories",
    type: "protector",
    price: 1999,
    originalPrice: 2999,
    rating: 4.9,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop"
    ],
    description: "Premium quilted mattress protector with anti-bacterial treatment.",
    features: ["Quilted Design", "Anti-Bacterial", "Waterproof", "Terry Cotton Top"],
    benefits: ["Extra Comfort", "Hygienic", "Full Protection", "Soft Feel"],
    availableColors: ["white", "grey"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Premium",
    isNew: true,
    isFeatured: true
  }
];

export const whyChooseUs = [
  {
    id: 1,
    title: "Best Quality Materials",
    description: "We use only premium, certified materials in all our mattresses.",
    icon: "ShieldCheck"
  },
  {
    id: 2,
    title: "Wholesale Prices",
    description: "Direct manufacturer pricing - no middleman, maximum savings.",
    icon: "Percent"
  },
  {
    id: 3,
    title: "Long Durability",
    description: "Our mattresses are built to last 15+ years with proper care.",
    icon: "Clock"
  },
  {
    id: 4,
    title: "Comfortable Sleep",
    description: "Designed for optimal sleep comfort and pressure relief.",
    icon: "Moon"
  },
  {
    id: 5,
    title: "Trusted by Customers",
    description: "4.9 rating from 118+ happy customers across Hyderabad.",
    icon: "Users"
  },
  {
    id: 6,
    title: "Free Delivery",
    description: "Complimentary delivery and installation in Hyderabad.",
    icon: "Truck"
  }
];

export const reviews = [
  {
    id: 1,
    name: "Rajesh Kumar",
    rating: 5,
    date: "2 weeks ago",
    review: "Best behavior of staff and owner, VALUE FOR MONEY. The mattress quality is excellent and delivery was on time. Highly recommended for anyone looking for affordable luxury mattresses.",
    avatar: "RK",
    product: "SpineGuard Pro Orthopedic"
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 5,
    date: "1 month ago",
    review: "Service is very good and quality is very very good. I bought an orthopedic mattress for my parents and they are sleeping much better now. Thank you SN Mattresses!",
    avatar: "PS",
    product: "MediFlex Orthopedic Plus"
  },
  {
    id: 3,
    name: "Mohammed Ali",
    rating: 5,
    date: "3 weeks ago",
    review: "Good price and good quality best place for mattresses. I compared prices with other shops and SN Mattresses gave the best deal with superior quality.",
    avatar: "MA",
    product: "CloudDream Memory Luxe"
  },
  {
    id: 4,
    name: "Lakshmi Devi",
    rating: 4,
    date: "2 months ago",
    review: "Very happy with my purchase. The memory foam mattress is so comfortable. Staff was helpful in explaining all options. Will definitely buy again.",
    avatar: "LD",
    product: "SleepWell Memory Pro"
  },
  {
    id: 5,
    name: "Srinivas Rao",
    rating: 5,
    date: "1 week ago",
    review: "Excellent quality mattress at wholesale price. Being a hotel owner, I ordered 20 mattresses and the quality is outstanding. Great bulk discount too!",
    avatar: "SR",
    product: "SN Regular Plus"
  },
  {
    id: 6,
    name: "Anitha Reddy",
    rating: 5,
    date: "1 month ago",
    review: "Finally found the perfect mattress! The custom size option was exactly what I needed for my bedroom. Professional service from start to finish.",
    avatar: "AR",
    product: "ZeroMotion Pocket Elite"
  }
];

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "About Us", path: "/about" },
  { name: "Reviews", path: "/reviews" },
  { name: "Contact", path: "/contact" }
];

// Special Offers
export const specialOffers = [
  {
    id: 1,
    title: "Flat 30% OFF",
    subtitle: "On All Orthopedic Mattresses",
    code: "SPINE30",
    validTill: "Limited Time",
    bgColor: "from-blue-600 to-blue-800"
  },
  {
    id: 2,
    title: "Buy 1 Get 1 FREE",
    subtitle: "On Memory Pillows",
    code: "PILLOW2X",
    validTill: "This Week Only",
    bgColor: "from-emerald-500 to-teal-600"
  },
  {
    id: 3,
    title: "FREE Protector",
    subtitle: "On Orders Above ₹25,000",
    code: "FREECOVER",
    validTill: "August 2025",
    bgColor: "from-amber-500 to-orange-600"
  }
];

// Sleep Quiz Questions
export const sleepQuizQuestions = [
  {
    id: 1,
    question: "What's your preferred sleeping position?",
    options: [
      { value: "back", label: "Back Sleeper", icon: "🔙" },
      { value: "side", label: "Side Sleeper", icon: "↔️" },
      { value: "stomach", label: "Stomach Sleeper", icon: "⬇️" },
      { value: "combination", label: "Combination", icon: "🔄" }
    ]
  },
  {
    id: 2,
    question: "Do you have any back or joint pain?",
    options: [
      { value: "none", label: "No Pain", icon: "✅" },
      { value: "back", label: "Back Pain", icon: "🔴" },
      { value: "joint", label: "Joint Pain", icon: "🦴" },
      { value: "both", label: "Both", icon: "⚠️" }
    ]
  },
  {
    id: 3,
    question: "What firmness do you prefer?",
    options: [
      { value: "soft", label: "Soft", icon: "☁️" },
      { value: "medium", label: "Medium", icon: "⚖️" },
      { value: "firm", label: "Firm", icon: "🪨" },
      { value: "extra-firm", label: "Extra Firm", icon: "💎" }
    ]
  },
  {
    id: 4,
    question: "What's your budget range?",
    options: [
      { value: "budget", label: "Under ₹10,000", icon: "💰" },
      { value: "mid", label: "₹10,000 - ₹25,000", icon: "💵" },
      { value: "premium", label: "₹25,000 - ₹40,000", icon: "💎" },
      { value: "luxury", label: "Above ₹40,000", icon: "👑" }
    ]
  }
];

// Mattress Recommendations based on quiz
export const mattressRecommendations = {
  "back-none-firm": ["orthopedic", "hr-foam"],
  "back-back-firm": ["orthopedic"],
  "side-none-soft": ["super-soft", "memory-foam"],
  "side-none-medium": ["memory-foam", "latex"],
  "stomach-none-firm": ["hr-foam", "spring"],
  "default": ["memory-foam", "orthopedic"]
};
