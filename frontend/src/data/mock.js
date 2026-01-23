// Mock data for SN Mattresses - 3D Premium Experience

export const brandInfo = {
  name: "SN MATTRESSES",
  tagline: "Experience the sleep by SN Mattress",
  shortDescription: "Luxury Comfort | Own Manufacturer | Best Price",
  rating: 4.9,
  reviewCount: 118,
  phone: "082476 10564",
  whatsapp: "918247610564",
  instagram: "@sleep_nice_mattresses",
  instagramUrl: "https://instagram.com/sleep_nice_mattresses",
  address: "Mir Mehamood Pahadi Rd, opposite Rhamat Function Hall, Jala Baba Nagar, Kishan Bagh, Hyderabad, Telangana 500048"
};

// All colors available for all products
export const colorOptions = [
  { id: "white", name: "Pearl White", hex: "#FFFFFF", border: "#e5e7eb" },
  { id: "maroon", name: "Royal Maroon", hex: "#800020" },
  { id: "cream", name: "Ivory Cream", hex: "#FFFDD0" },
  { id: "blue", name: "Ocean Blue", hex: "#1e40af" },
  { id: "coffee", name: "Coffee Brown", hex: "#6F4E37" },
  { id: "grey", name: "Slate Grey", hex: "#708090" }
];

export const allColorIds = ["white", "maroon", "cream", "blue", "coffee", "grey"];

export const thicknessOptions = [
  { id: "2", label: '2"', inches: 2 },
  { id: "4", label: '4"', inches: 4 },
  { id: "5", label: '5"', inches: 5 },
  { id: "6", label: '6"', inches: 6 },
  { id: "8", label: '8"', inches: 8 }
];

export const sizeOptions = [
  { id: "single", name: "Single", dimensions: "72\" x 36\"" },
  { id: "diwan", name: "Diwan", dimensions: "72\" x 48\"" },
  { id: "double", name: "Double", dimensions: "72\" x 54\"" },
  { id: "queen", name: "Queen", dimensions: "78\" x 60\"" },
  { id: "king", name: "King", dimensions: "78\" x 72\"" },
  { id: "custom", name: "Custom Size", dimensions: "Your Choice" }
];

export const warrantyOptions = [
  { id: "1", years: 1, label: "1 Year", badge: "Standard" },
  { id: "2", years: 2, label: "2 Years", badge: "Extended" },
  { id: "5", years: 5, label: "5 Years", badge: "Premium" },
  { id: "10", years: 10, label: "10 Years", badge: "Lifetime Care" }
];

export const categories = [
  { id: 1, name: "Orthopedic", slug: "orthopedic", icon: "spine", color: "#06b6d4" },
  { id: 2, name: "Memory Foam", slug: "memory-foam", icon: "cloud", color: "#8b5cf6" },
  { id: 3, name: "Spring", slug: "spring", icon: "bounce", color: "#f59e0b" },
  { id: 4, name: "Latex", slug: "latex", icon: "leaf", color: "#10b981" },
  { id: 5, name: "Super-Soft", slug: "super-soft", icon: "feather", color: "#ec4899" },
  { id: 6, name: "HR Foam", slug: "hr-foam", icon: "shield", color: "#3b82f6" },
  { id: 7, name: "Pocket Spring", slug: "pocket-spring", icon: "target", color: "#ef4444" },
  { id: 8, name: "SN Regular", slug: "sn-regular", icon: "star", color: "#6366f1" },
  { id: 9, name: "Accessories", slug: "accessories", icon: "pillow", color: "#14b8a6" }
];

export const mattressLayers = [
  { name: "Premium Fabric Cover", color: "#f8fafc", description: "Soft, breathable fabric" },
  { name: "Cooling Gel Layer", color: "#06b6d4", description: "Temperature regulation" },
  { name: "Memory Foam", color: "#8b5cf6", description: "Body contouring comfort" },
  { name: "HR Support Core", color: "#f59e0b", description: "High resilience base" },
  { name: "Anti-Slip Base", color: "#1e293b", description: "Stable foundation" }
];

export const products = [
  // ORTHOPEDIC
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
    description: "Doctor-recommended orthopedic mattress with advanced spine alignment technology.",
    features: ["7-Zone Support", "Medical Grade Foam", "Anti-Microbial", "Breathable"],
    availableColors: allColorIds,
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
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
    description: "Premium orthopedic mattress with cooling gel and lumbar support.",
    features: ["Cooling Gel", "Lumbar Zone", "Hypoallergenic", "Euro Top"],
    availableColors: allColorIds,
    availableThickness: ["5", "6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    tag: "Premium",
    isNew: true,
    isFeatured: true
  },
  // LATEX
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
    description: "100% natural latex mattress with superior bounce and eco-friendly materials.",
    features: ["100% Natural Latex", "Pinhole Tech", "Organic Cotton", "Eco-Certified"],
    availableColors: allColorIds,
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Eco-Friendly",
    isNew: false,
    isFeatured: true
  },
  // MEMORY FOAM
  {
    id: 4,
    name: "CloudDream Memory Luxe",
    category: "memory-foam",
    type: "mattress",
    price: 22999,
    originalPrice: 32999,
    rating: 4.9,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Premium memory foam with cooling gel infusion for ultimate sleep.",
    features: ["Cooling Gel", "Zero Motion", "Pressure Relief", "Removable Cover"],
    availableColors: allColorIds,
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Most Popular",
    isNew: false,
    isFeatured: true
  },
  // SUPER-SOFT
  {
    id: 5,
    name: "PlushCloud Ultra Soft",
    category: "super-soft",
    type: "mattress",
    price: 26999,
    originalPrice: 36999,
    rating: 4.8,
    reviews: 76,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    description: "Luxuriously soft mattress with pillow-top for cloud-like comfort.",
    features: ["Pillow Top", "Ultra Soft Foam", "Silk Touch", "Multi-Layer"],
    availableColors: allColorIds,
    availableThickness: ["5", "6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    tag: "Luxury",
    isNew: true,
    isFeatured: true
  },
  // SPRING
  {
    id: 6,
    name: "BounceMax Spring Royal",
    category: "spring",
    type: "mattress",
    price: 16999,
    originalPrice: 24999,
    rating: 4.7,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop",
    description: "Classic Bonnell spring mattress with excellent bounce.",
    features: ["Bonnell Springs", "Foam Padding", "Quilted Surface", "Reinforced Edges"],
    availableColors: allColorIds,
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Budget Friendly",
    isNew: false,
    isFeatured: true
  },
  // HR FOAM
  {
    id: 7,
    name: "EnduraFlex HR Premium",
    category: "hr-foam",
    type: "mattress",
    price: 21999,
    originalPrice: 30999,
    rating: 4.8,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    description: "High resilience foam that maintains shape and firmness for years.",
    features: ["HR 40 Density", "Shape Memory", "Anti-Sag", "Premium Cover"],
    availableColors: allColorIds,
    availableThickness: ["4", "5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Long Lasting",
    isNew: false,
    isFeatured: true
  },
  // POCKET SPRING
  {
    id: 8,
    name: "ZeroMotion Pocket Elite",
    category: "pocket-spring",
    type: "mattress",
    price: 34999,
    originalPrice: 48999,
    rating: 4.9,
    reviews: 72,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    description: "Premium pocket spring with 1000+ individually wrapped coils.",
    features: ["1000+ Pockets", "Zero Motion", "Memory Top", "Luxury Knit"],
    availableColors: allColorIds,
    availableThickness: ["6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    tag: "Premium Choice",
    isNew: true,
    isFeatured: true
  },
  // SN REGULAR
  {
    id: 9,
    name: "SN Regular Comfort",
    category: "sn-regular",
    type: "mattress",
    price: 6999,
    originalPrice: 10999,
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Budget-friendly mattress with reliable comfort for everyday use.",
    features: ["PU Foam Core", "Cotton Cover", "Basic Quilting", "Lightweight"],
    availableColors: allColorIds,
    availableThickness: ["2", "4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Best Value",
    isNew: false,
    isFeatured: true
  },
  // ACCESSORIES
  {
    id: 10,
    name: "CloudRest Memory Pillow",
    category: "accessories",
    type: "pillow",
    subType: "memory",
    price: 1499,
    originalPrice: 2499,
    rating: 4.8,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop",
    description: "Ergonomic memory foam pillow with cervical support.",
    features: ["Memory Foam", "Cervical Contour", "Breathable", "Washable"],
    availableColors: ["white", "grey", "cream"],
    tag: "Best Seller",
    isNew: false,
    isFeatured: true
  },
  {
    id: 11,
    name: "SilkTouch Fabric Pillow",
    category: "accessories",
    type: "pillow",
    subType: "fabric",
    price: 899,
    originalPrice: 1499,
    rating: 4.6,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=400&fit=crop",
    description: "Microfiber filled pillow with silky-smooth cover.",
    features: ["Microfiber Fill", "Silky Cover", "Anti-Allergen", "Durable"],
    availableColors: ["white", "cream"],
    tag: "",
    isNew: false,
    isFeatured: false
  },
  {
    id: 12,
    name: "ShieldGuard Mattress Protector",
    category: "accessories",
    type: "protector",
    price: 1299,
    originalPrice: 1999,
    rating: 4.7,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Waterproof mattress protector with breathable membrane.",
    features: ["100% Waterproof", "Breathable", "Deep Pocket", "Noiseless"],
    availableColors: ["white"],
    availableSizes: ["single", "diwan", "double", "queen", "king"],
    tag: "Essential",
    isNew: false,
    isFeatured: true
  }
];

export const reviews = [
  {
    id: 1,
    name: "Rajesh Kumar",
    rating: 5,
    date: "2 weeks ago",
    review: "VALUE FOR MONEY, best staff behavior! The mattress quality is excellent.",
    avatar: "RK",
    product: "SpineGuard Pro"
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 5,
    date: "1 month ago",
    review: "Service very good and quality very very good. My parents sleep so well now!",
    avatar: "PS",
    product: "MediFlex Orthopedic"
  },
  {
    id: 3,
    name: "Mohammed Ali",
    rating: 5,
    date: "3 weeks ago",
    review: "Best price, best quality! Compared many shops, SN Mattresses is the best.",
    avatar: "MA",
    product: "CloudDream Memory"
  },
  {
    id: 4,
    name: "Srinivas Rao",
    rating: 5,
    date: "1 week ago",
    review: "Ordered 20 mattresses for my hotel. Outstanding quality and bulk discount!",
    avatar: "SR",
    product: "SN Regular Plus"
  },
  {
    id: 5,
    name: "Anitha Reddy",
    rating: 5,
    date: "1 month ago",
    review: "Custom size option was perfect for my room. Professional service!",
    avatar: "AR",
    product: "ZeroMotion Pocket"
  }
];

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "About", path: "/about" },
  { name: "Reviews", path: "/reviews" },
  { name: "Contact", path: "/contact" }
];

export const specialOffers = [
  { id: 1, title: "Flat 30% OFF", subtitle: "On Orthopedic Mattresses", code: "SPINE30" },
  { id: 2, title: "Buy 1 Get 1 FREE", subtitle: "On Memory Pillows", code: "PILLOW2X" },
  { id: 3, title: "FREE Protector", subtitle: "On Orders Above ₹25,000", code: "FREECOVER" }
];
