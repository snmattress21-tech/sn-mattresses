import React, { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Filter, X, Phone, Settings2, Palette, Ruler, SlidersHorizontal, ArrowLeft } from "lucide-react";
import Header3D from "../components/layout/Header3D";
import Footer3D from "../components/layout/Footer3D";
import MobileFloatingCTA3D from "../components/layout/MobileFloatingCTA3D";
import Card3D from "../components/3d/Card3D";
import { Button } from "../components/ui/button";
import { products, categories, brandInfo, colorOptions, thicknessOptions, allColorIds } from "../data/mock";

const ProductCard = ({ product, index }) => {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleEnquiry = () => {
    const message = `Hi, I'm interested in ${product.name}. Please share more details.`;
    window.open(`https://wa.me/${brandInfo.whatsapp}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card3D glowColor={categories.find(c => c.slug === product.category)?.color || '#06b6d4'}>
        <div
          className="rounded-2xl overflow-hidden group"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div className="relative overflow-hidden aspect-[4/3]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span
                className="px-3 py-1 rounded-full text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' }}
              >
                {discount}% OFF
              </span>
              {product.tag && (
                <span
                  className="px-3 py-1 rounded-full text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)' }}
                >
                  {product.tag}
                </span>
              )}
              {product.isNew && (
                <span
                  className="px-3 py-1 rounded-full text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}
                >
                  NEW
                </span>
              )}
            </div>
          </div>

          <div className="p-5">
            {/* Rating */}
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "fill-gray-600 text-gray-600"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-400">({product.reviews})</span>
            </div>

            {/* Category Badge */}
            <span
              className="text-xs px-2 py-1 rounded-full font-medium"
              style={{
                background: `${categories.find(c => c.slug === product.category)?.color}20`,
                color: categories.find(c => c.slug === product.category)?.color || '#06b6d4',
              }}
            >
              {product.type === "pillow" ? product.subType + " Pillow" : 
               product.type === "protector" ? "Mattress Protector" :
               categories.find(c => c.slug === product.category)?.name || product.category}
            </span>

            {/* Title */}
            <h3 className="font-bold text-white text-lg mt-2 mb-2 line-clamp-1">
              {product.name}
            </h3>

            {/* Description */}
            <p className="text-gray-400 text-sm mb-3 line-clamp-2">
              {product.description}
            </p>

            {/* Available Colors - ALL 6 COLORS */}
            {product.availableColors && (
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-gray-500">Colors:</span>
                <div className="flex gap-1">
                  {product.availableColors.map((colorId) => {
                    const color = colorOptions.find(c => c.id === colorId);
                    return (
                      <div
                        key={colorId}
                        className="w-5 h-5 rounded-full border border-gray-600"
                        style={{ backgroundColor: color?.hex }}
                        title={color?.name}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                ₹{product.price.toLocaleString()}
              </span>
              <span className="text-gray-500 line-through text-sm">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            </div>

            {/* CTA */}
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleEnquiry}
                className="flex-1 py-3 rounded-xl font-medium text-white"
                style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)' }}
              >
                Enquire Now
              </motion.button>
              <motion.a
                href={`tel:${brandInfo.phone}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <Phone className="w-5 h-5 text-cyan-400" />
              </motion.a>
            </div>
          </div>
        </div>
      </Card3D>
    </motion.div>
  );
};

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedThickness, setSelectedThickness] = useState([]);
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      const matchesType = selectedType === "all" || product.type === selectedType;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesColor = selectedColors.length === 0 || 
        (product.availableColors && selectedColors.some(c => product.availableColors.includes(c)));
      const matchesThickness = selectedThickness.length === 0 ||
        (product.availableThickness && selectedThickness.some(t => product.availableThickness.includes(t)));

      return matchesCategory && matchesType && matchesPrice && matchesColor && matchesThickness;
    });

    switch (sortBy) {
      case "price-low": result = result.sort((a, b) => a.price - b.price); break;
      case "price-high": result = result.sort((a, b) => b.price - a.price); break;
      case "rating": result = result.sort((a, b) => b.rating - a.rating); break;
      default: result = result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }
    return result;
  }, [selectedCategory, selectedType, priceRange, selectedColors, selectedThickness, sortBy]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "all") { searchParams.delete("category"); }
    else { searchParams.set("category", category); }
    setSearchParams(searchParams);
  };

  const toggleColor = (colorId) => {
    setSelectedColors(prev => prev.includes(colorId) ? prev.filter(c => c !== colorId) : [...prev, colorId]);
  };

  const toggleThickness = (thicknessId) => {
    setSelectedThickness(prev => prev.includes(thicknessId) ? prev.filter(t => t !== thicknessId) : [...prev, thicknessId]);
  };

  const clearAllFilters = () => {
    setSelectedCategory("all"); setSelectedType("all"); setPriceRange([0, 50000]);
    setSelectedColors([]); setSelectedThickness([]); setSortBy("featured");
    searchParams.delete("category"); setSearchParams(searchParams);
  };

  const hasActiveFilters = selectedCategory !== "all" || selectedType !== "all" || 
    selectedColors.length > 0 || selectedThickness.length > 0;

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Product Type */}
      <div>
        <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-cyan-400" />Product Type
        </h4>
        <div className="space-y-2">
          {["all", "mattress", "pillow", "protector"].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`w-full text-left px-4 py-2 rounded-xl transition-all ${
                selectedType === type
                  ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30"
                  : "text-gray-400 hover:bg-white/5"
              }`}
            >
              {type === "all" ? "All Products" : type === "mattress" ? "Mattresses" : type === "pillow" ? "Pillows" : "Protectors"}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h4 className="font-semibold text-white mb-4">Mattress Types</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          <button
            onClick={() => handleCategoryChange("all")}
            className={`w-full text-left px-4 py-2 rounded-xl transition-all ${
              selectedCategory === "all" ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400" : "text-gray-400 hover:bg-white/5"
            }`}
          >All Categories</button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`w-full text-left px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                selectedCategory === cat.slug ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400" : "text-gray-400 hover:bg-white/5"
              }`}
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Palette className="w-4 h-4 text-purple-400" />Colors
        </h4>
        <div className="flex flex-wrap gap-3">
          {colorOptions.map((color) => (
            <motion.button
              key={color.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleColor(color.id)}
              className={`relative w-9 h-9 rounded-full transition-all ${
                selectedColors.includes(color.id) ? "ring-2 ring-cyan-400 ring-offset-2 ring-offset-[#0a0a1a]" : ""
              }`}
              style={{ backgroundColor: color.hex, border: color.border ? `2px solid ${color.border}` : "2px solid rgba(255,255,255,0.1)" }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Thickness */}
      <div>
        <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Ruler className="w-4 h-4 text-pink-400" />Thickness
        </h4>
        <div className="flex flex-wrap gap-2">
          {thicknessOptions.map((thickness) => (
            <button
              key={thickness.id}
              onClick={() => toggleThickness(thickness.id)}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${
                selectedThickness.includes(thickness.id)
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10"
              }`}
            >{thickness.label}</button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-white mb-4">Price Range</h4>
        <div className="space-y-2">
          {[
            { label: "All Prices", range: [0, 50000] },
            { label: "Under ₹10,000", range: [0, 10000] },
            { label: "₹10,000 - ₹25,000", range: [10000, 25000] },
            { label: "Above ₹25,000", range: [25000, 50000] }
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => setPriceRange(item.range)}
              className={`w-full text-left px-4 py-2 rounded-xl transition-all ${
                priceRange[0] === item.range[0] && priceRange[1] === item.range[1]
                  ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400" : "text-gray-400 hover:bg-white/5"
              }`}
            >{item.label}</button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          onClick={clearAllFilters}
          className="w-full py-3 rounded-xl text-red-400 hover:bg-red-500/10 border border-red-500/30 transition-all"
        >Clear All Filters</button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#030014]">
      <Header3D />
      
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">Products</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              12+ Products across 9 categories • All 6 colors available • Custom sizes
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-28 p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h3 className="font-bold text-lg text-white mb-6 flex items-center gap-2">
                <Filter className="w-5 h-5 text-cyan-400" /> Filters
              </h3>
              <FilterContent />
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <div className="lg:hidden flex gap-3">
            <button
              onClick={() => setShowFilters(true)}
              className="flex-1 py-3 rounded-xl text-white flex items-center justify-center gap-2"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            ><Filter className="w-4 h-4" /> Filters</button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-white px-4"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Mobile Filters Drawer */}
          <AnimatePresence>
            {showFilters && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <div className="absolute inset-0 bg-black/70" onClick={() => setShowFilters(false)} />
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  className="absolute right-0 top-0 bottom-0 w-80 p-6 overflow-y-auto"
                  style={{ background: '#0a0a1a' }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg text-white">Filters</h3>
                    <button onClick={() => setShowFilters(false)} className="text-white"><X className="w-6 h-6" /></button>
                  </div>
                  <FilterContent />
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-400">Showing <span className="text-cyan-400 font-semibold">{filteredProducts.length}</span> products</p>
              <div className="hidden lg:block">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="py-2 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 rounded-2xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <p className="text-gray-400 text-lg mb-4">No products found</p>
                <button onClick={clearAllFilters} className="px-6 py-3 rounded-xl text-white" style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)' }}>
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer3D />
      <MobileFloatingCTA3D />
    </div>
  );
};

export default ProductsPage;
