// Mock data for SN Mattresses - Warranty Based Categories

export const brandInfo = {
  name: "SN MATTRESSES",
  tagline: "Experience the sleep by SN Mattress",
  shortDescription: "Luxury Comfort | Own Manufacturer | Best Price",
  rating: 4.9,
  reviewCount: 118,
  phone: "9550443925",
  whatsapp: "919550443925",
  instagram: "@sleep_nice_mattresses",
  instagramUrl: "https://instagram.com/sleep_nice_mattresses",
  address: "Mir Mehamood Pahadi Rd, opposite Rhamat Function Hall, Jala Baba Nagar, Kishan Bagh, Hyderabad, Telangana 500048",
  upiId: "snmattresses@ybl"
};

// All colors available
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
  { id: "2", label: '2 inch', inches: 2 },
  { id: "4", label: '4 inch', inches: 4 },
  { id: "5", label: '5 inch', inches: 5 },
  { id: "6", label: '6 inch', inches: 6 },
  { id: "8", label: '8 inch', inches: 8 }
];

export const sizeOptions = [
  { id: "single", name: "Single", dimensions: '72" x 36"', dimensionsCm: "183 x 91 cm" },
  { id: "diwan", name: "Diwan", dimensions: '72" x 48"', dimensionsCm: "183 x 122 cm" },
  { id: "double", name: "Double", dimensions: '72" x 54"', dimensionsCm: "183 x 137 cm" },
  { id: "queen", name: "Queen", dimensions: '78" x 60"', dimensionsCm: "198 x 152 cm" },
  { id: "king", name: "King", dimensions: '78" x 72"', dimensionsCm: "198 x 183 cm" },
  { id: "custom", name: "Custom Size", dimensions: "Your Choice", dimensionsCm: "As per requirement" }
];

// Warranty categories with material info
export const warrantyCategories = [
  {
    id: "1-year",
    name: "1 Year Warranty",
    warranty: 1,
    material: "Standard PU Foam",
    layers: 2,
    layerDetails: ["PU Foam Core", "Cotton Cover"],
    description: "Budget-friendly mattresses with reliable comfort",
    color: "#f59e0b"
  },
  {
    id: "2-year",
    name: "2 Year Warranty",
    warranty: 2,
    material: "High-Density Foam",
    layers: 3,
    layerDetails: ["HD Foam Core", "Comfort Layer", "Quilted Cover"],
    description: "Enhanced durability with better support",
    color: "#10b981"
  },
  {
    id: "5-year",
    name: "5 Year Warranty",
    warranty: 5,
    material: "HR Foam + Memory Foam",
    layers: 4,
    layerDetails: ["HR Support Base", "Memory Foam Layer", "Comfort Zone", "Premium Cover"],
    description: "Premium quality with advanced comfort technology",
    color: "#8b5cf6"
  },
  {
    id: "10-year",
    name: "10 Year Warranty",
    warranty: 10,
    material: "Natural Latex + Memory Foam + Pocket Spring",
    layers: 5,
    layerDetails: ["Pocket Spring Base", "HR Support Core", "Memory Foam", "Latex Comfort", "Premium Knit Cover"],
    description: "Luxury mattresses with lifetime quality assurance",
    color: "#ec4899"
  }
];

// Mattress images (only mattress images)
export const mattressImages = [
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
  "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=500&h=400&fit=crop",
  "https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=500&h=400&fit=crop"
];

// Products organized by warranty
export const products = [
  // 1 YEAR WARRANTY MATTRESSES
  {
    id: 1,
    name: "SN Basic Comfort",
    warranty: "1-year",
    warrantyYears: 1,
    material: "Standard PU Foam",
    layers: 2,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Budget-friendly mattress perfect for everyday use with basic comfort.",
    features: ["PU Foam Core", "Cotton Cover", "Lightweight", "Easy Handling"],
    availableColors: allColorIds,
    availableThickness: ["2", "4", "5"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Budget Pick",
    isNew: false
  },
  {
    id: 2,
    name: "SN Economy Plus",
    warranty: "1-year",
    warrantyYears: 1,
    material: "Standard PU Foam",
    layers: 2,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    description: "Affordable mattress with improved cushioning for value seekers.",
    features: ["Enhanced PU Foam", "Soft Cover", "Good Support", "Affordable"],
    availableColors: allColorIds,
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Value Deal",
    isNew: false
  },
  {
    id: 3,
    name: "SN Student Special",
    warranty: "1-year",
    warrantyYears: 1,
    material: "Standard PU Foam",
    layers: 2,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
    description: "Perfect for hostels and PGs with reliable basic comfort.",
    features: ["Light Weight", "Easy to Carry", "Durable", "Budget Friendly"],
    availableColors: allColorIds,
    availableThickness: ["2", "4"],
    availableSizes: ["single", "diwan", "double"],
    tag: "Student Choice",
    isNew: false
  },
  {
    id: 4,
    name: "SN Home Essential",
    warranty: "1-year",
    warrantyYears: 1,
    material: "Standard PU Foam",
    layers: 2,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    description: "Essential home mattress for guest rooms and daily use.",
    features: ["Firm Support", "Anti-Dust", "Easy Care", "Value Pack"],
    availableColors: allColorIds,
    availableThickness: ["4", "5"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "",
    isNew: false
  },
  {
    id: 5,
    name: "SN Rental Pro",
    warranty: "1-year",
    warrantyYears: 1,
    material: "Standard PU Foam",
    layers: 2,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Ideal for rental properties and temporary setups.",
    features: ["Durable", "Cost Effective", "Easy Replace", "Bulk Available"],
    availableColors: allColorIds,
    availableThickness: ["4", "5"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Bulk Order",
    isNew: false
  },
  {
    id: 6,
    name: "SN Quick Comfort",
    warranty: "1-year",
    warrantyYears: 1,
    material: "Standard PU Foam",
    layers: 2,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    description: "Quick delivery mattress for immediate needs.",
    features: ["Fast Delivery", "Ready Stock", "Good Quality", "Affordable"],
    availableColors: allColorIds,
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Quick Ship",
    isNew: true
  },

  // 2 YEAR WARRANTY MATTRESSES
  {
    id: 7,
    name: "SN Comfort Plus",
    warranty: "2-year",
    warrantyYears: 2,
    material: "High-Density Foam",
    layers: 3,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
    description: "Enhanced comfort with high-density foam for better support.",
    features: ["HD Foam Core", "Quilted Top", "Better Durability", "Comfortable"],
    availableColors: allColorIds,
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Popular",
    isNew: false
  },
  {
    id: 8,
    name: "SN Family Choice",
    warranty: "2-year",
    warrantyYears: 2,
    material: "High-Density Foam",
    layers: 3,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    description: "Perfect family mattress with balanced comfort and support.",
    features: ["Family Friendly", "Medium Firm", "Durable", "Value"],
    availableColors: allColorIds,
    availableThickness: ["5", "6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    tag: "Family Pick",
    isNew: false
  },
  {
    id: 9,
    name: "SN Back Support",
    warranty: "2-year",
    warrantyYears: 2,
    material: "High-Density Foam",
    layers: 3,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Designed for better back support with firm base.",
    features: ["Firm Base", "Back Support", "Posture Care", "Durable"],
    availableColors: allColorIds,
    availableThickness: ["5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Back Care",
    isNew: false
  },
  {
    id: 10,
    name: "SN Cloud Soft",
    warranty: "2-year",
    warrantyYears: 2,
    material: "High-Density Foam",
    layers: 3,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    description: "Soft feel mattress for side sleepers and comfort lovers.",
    features: ["Soft Feel", "Side Sleeper", "Plush Top", "Cozy"],
    availableColors: allColorIds,
    availableThickness: ["5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Soft Feel",
    isNew: false
  },
  {
    id: 11,
    name: "SN Hotel Standard",
    warranty: "2-year",
    warrantyYears: 2,
    material: "High-Density Foam",
    layers: 3,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
    description: "Hotel quality mattress for commercial and home use.",
    features: ["Hotel Quality", "Commercial Grade", "Long Lasting", "Bulk Available"],
    availableColors: allColorIds,
    availableThickness: ["5", "6"],
    availableSizes: ["single", "double", "queen", "king", "custom"],
    tag: "Hotel Grade",
    isNew: false
  },
  {
    id: 12,
    name: "SN Daily Comfort",
    warranty: "2-year",
    warrantyYears: 2,
    material: "High-Density Foam",
    layers: 3,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    description: "Everyday comfort mattress with reliable quality.",
    features: ["Daily Use", "Good Support", "Easy Care", "Reliable"],
    availableColors: allColorIds,
    availableThickness: ["4", "5", "6"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "",
    isNew: true
  },

  // 5 YEAR WARRANTY MATTRESSES
  {
    id: 13,
    name: "SN Memory Pro",
    warranty: "5-year",
    warrantyYears: 5,
    material: "HR Foam + Memory Foam",
    layers: 4,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Premium memory foam mattress with body-contouring comfort.",
    features: ["Memory Foam", "Body Contour", "Pressure Relief", "Premium Quality"],
    availableColors: allColorIds,
    availableThickness: ["5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Premium",
    isNew: false
  },
  {
    id: 14,
    name: "SN Ortho Care",
    warranty: "5-year",
    warrantyYears: 5,
    material: "HR Foam + Memory Foam",
    layers: 4,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    description: "Orthopedic mattress for spine alignment and back pain relief.",
    features: ["Orthopedic", "Spine Support", "Back Pain Relief", "Doctor Recommended"],
    availableColors: allColorIds,
    availableThickness: ["5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Ortho",
    isNew: false
  },
  {
    id: 15,
    name: "SN Cool Gel",
    warranty: "5-year",
    warrantyYears: 5,
    material: "HR Foam + Memory Foam",
    layers: 4,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
    description: "Cooling gel infused mattress for temperature regulation.",
    features: ["Cooling Gel", "Temperature Control", "Cool Sleep", "Breathable"],
    availableColors: allColorIds,
    availableThickness: ["6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    tag: "Cool Tech",
    isNew: true
  },
  {
    id: 16,
    name: "SN Luxury Comfort",
    warranty: "5-year",
    warrantyYears: 5,
    material: "HR Foam + Memory Foam",
    layers: 4,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    description: "Luxury feel mattress with pillow top design.",
    features: ["Pillow Top", "Luxury Feel", "Soft Surface", "Premium Fabric"],
    availableColors: allColorIds,
    availableThickness: ["6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    tag: "Luxury",
    isNew: false
  },
  {
    id: 17,
    name: "SN Dual Comfort",
    warranty: "5-year",
    warrantyYears: 5,
    material: "HR Foam + Memory Foam",
    layers: 4,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Reversible mattress with soft and firm sides.",
    features: ["Dual Side", "Soft & Firm", "Reversible", "Versatile"],
    availableColors: allColorIds,
    availableThickness: ["6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Dual Side",
    isNew: false
  },
  {
    id: 18,
    name: "SN Health Plus",
    warranty: "5-year",
    warrantyYears: 5,
    material: "HR Foam + Memory Foam",
    layers: 4,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    description: "Health-focused mattress with anti-microbial properties.",
    features: ["Anti-Microbial", "Hypoallergenic", "Health Safe", "Clean Sleep"],
    availableColors: allColorIds,
    availableThickness: ["5", "6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Health+",
    isNew: false
  },

  // 10 YEAR WARRANTY MATTRESSES
  {
    id: 19,
    name: "SN Royal Elite",
    warranty: "10-year",
    warrantyYears: 10,
    material: "Natural Latex + Memory Foam + Pocket Spring",
    layers: 5,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Ultimate luxury mattress with natural latex and pocket springs.",
    features: ["Natural Latex", "Pocket Spring", "Zero Motion", "Lifetime Quality"],
    availableColors: allColorIds,
    availableThickness: ["8"],
    availableSizes: ["double", "queen", "king", "custom"],
    tag: "Royal",
    isNew: false
  },
  {
    id: 20,
    name: "SN Grand Master",
    warranty: "10-year",
    warrantyYears: 10,
    material: "Natural Latex + Memory Foam + Pocket Spring",
    layers: 5,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    description: "Grand master piece with 5-layer premium construction.",
    features: ["5-Layer Design", "Premium Materials", "Hotel Luxury", "10 Year Care"],
    availableColors: allColorIds,
    availableThickness: ["8"],
    availableSizes: ["queen", "king", "custom"],
    tag: "Grand",
    isNew: true
  },
  {
    id: 21,
    name: "SN Spine Master",
    warranty: "10-year",
    warrantyYears: 10,
    material: "Natural Latex + Memory Foam + Pocket Spring",
    layers: 5,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
    description: "Medical grade spine support with advanced technology.",
    features: ["Medical Grade", "7-Zone Support", "Spine Alignment", "Doctor Approved"],
    availableColors: allColorIds,
    availableThickness: ["6", "8"],
    availableSizes: ["single", "diwan", "double", "queen", "king", "custom"],
    tag: "Medical",
    isNew: false
  },
  {
    id: 22,
    name: "SN Natural Bliss",
    warranty: "10-year",
    warrantyYears: 10,
    material: "Natural Latex + Memory Foam + Pocket Spring",
    layers: 5,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop",
    description: "100% natural latex mattress for eco-conscious sleepers.",
    features: ["100% Natural Latex", "Eco-Friendly", "Organic Cover", "Sustainable"],
    availableColors: allColorIds,
    availableThickness: ["6", "8"],
    availableSizes: ["double", "queen", "king", "custom"],
    tag: "Natural",
    isNew: false
  },
  {
    id: 23,
    name: "SN Platinum Pro",
    warranty: "10-year",
    warrantyYears: 10,
    material: "Natural Latex + Memory Foam + Pocket Spring",
    layers: 5,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    description: "Platinum series with advanced comfort technology.",
    features: ["Platinum Quality", "Advanced Tech", "Premium Comfort", "Long Life"],
    availableColors: allColorIds,
    availableThickness: ["8"],
    availableSizes: ["double", "queen", "king", "custom"],
    tag: "Platinum",
    isNew: false
  },
  {
    id: 24,
    name: "SN Diamond Luxe",
    warranty: "10-year",
    warrantyYears: 10,
    material: "Natural Latex + Memory Foam + Pocket Spring",
    layers: 5,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=400&fit=crop",
    description: "Diamond collection - our finest mattress ever made.",
    features: ["Diamond Quality", "Ultimate Luxury", "Best Materials", "Exclusive"],
    availableColors: allColorIds,
    availableThickness: ["8"],
    availableSizes: ["king", "custom"],
    tag: "Diamond",
    isNew: true
  }
];

export const reviews = [
  {
    id: 1,
    name: "Rajesh Kumar",
    rating: 5,
    review: "VALUE FOR MONEY! Best mattress quality. Very comfortable.",
    avatar: "RK"
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 5,
    review: "Service very good and quality very very good!",
    avatar: "PS"
  },
  {
    id: 3,
    name: "Mohammed Ali",
    rating: 5,
    review: "Best price, best quality! Highly recommended.",
    avatar: "MA"
  },
  {
    id: 4,
    name: "Srinivas Rao",
    rating: 5,
    review: "Ordered 20 mattresses for hotel. Outstanding quality!",
    avatar: "SR"
  },
  {
    id: 5,
    name: "Anitha Reddy",
    rating: 5,
    review: "Custom size option was perfect. Professional service!",
    avatar: "AR"
  }
];

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "About", path: "/about" },
  { name: "Reviews", path: "/reviews" },
  { name: "Contact", path: "/contact" }
];

// UPI Payment Options
export const paymentOptions = [
  { id: "phonepe", name: "PhonePe", icon: "phonepe", color: "#5f259f" },
  { id: "gpay", name: "Google Pay", icon: "gpay", color: "#4285f4" },
  { id: "paytm", name: "Paytm", icon: "paytm", color: "#00baf2" },
  { id: "upi", name: "Any UPI App", icon: "upi", color: "#ff6b00" }
];
