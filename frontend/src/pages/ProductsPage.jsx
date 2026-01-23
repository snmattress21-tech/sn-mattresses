import React, { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Filter, X, Phone, Settings2, Palette, Ruler, Shield, SlidersHorizontal } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import MobileFloatingCTA from "../components/layout/MobileFloatingCTA";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import ProductConfigurator from "../components/features/ProductConfigurator";
import { products, categories, brandInfo, colorOptions, thicknessOptions, warrantyOptions } from "../data/mock";
import { Toaster } from "sonner";

const ProductCard = ({ product, index, onConfigure }) => {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              {discount}% OFF
            </span>
            {product.tag && (
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {product.tag}
              </span>
            )}
            {product.isNew && (
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                NEW
              </span>
            )}
          </div>
          {/* Quick Action */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button
              onClick={() => onConfigure(product)}
              className="bg-white text-gray-900 hover:bg-gray-100 gap-2"
            >
              <Settings2 className="w-4 h-4" />
              Customize
            </Button>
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
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">({product.reviews})</span>
          </div>

          {/* Category Badge */}
          <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-medium">
            {product.type === "pillow" ? product.subType + " Pillow" : 
             product.type === "protector" ? "Mattress Protector" :
             categories.find(c => c.slug === product.category)?.name || product.category}
          </span>

          {/* Title */}
          <h3 className="font-bold text-gray-900 text-lg mt-2 mb-2 line-clamp-1">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-gray-500 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Available Options Preview */}
          {product.availableColors && (
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-gray-500">Colors:</span>
              <div className="flex gap-1">
                {product.availableColors.slice(0, 4).map((colorId) => {
                  const color = colorOptions.find(c => c.id === colorId);
                  return (
                    <div
                      key={colorId}
                      className="w-4 h-4 rounded-full border border-gray-200"
                      style={{ backgroundColor: color?.hex }}
                      title={color?.name}
                    />
                  );
                })}
                {product.availableColors.length > 4 && (
                  <span className="text-xs text-gray-400">+{product.availableColors.length - 4}</span>
                )}
              </div>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-blue-600">
              ₹{product.price.toLocaleString()}
            </span>
            <span className="text-gray-400 line-through text-sm">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          </div>

          {/* CTA */}
          <div className="flex gap-2">
            <Button
              onClick={() => onConfigure(product)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {product.type === "mattress" ? "Configure & Buy" : "Buy Now"}
            </Button>
            <a href={`tel:${brandInfo.phone}`}>
              <Button variant="outline" className="border-blue-600 text-blue-600">
                <Phone className="w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [configuringProduct, setConfiguringProduct] = useState(null);
  
  // Filter states
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [selectedType, setSelectedType] = useState("all"); // mattress, pillow, protector
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedThickness, setSelectedThickness] = useState([]);
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      // Category filter
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      
      // Type filter
      const matchesType = selectedType === "all" || product.type === selectedType;
      
      // Price filter
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      
      // Color filter
      const matchesColor = selectedColors.length === 0 || 
        (product.availableColors && selectedColors.some(c => product.availableColors.includes(c)));
      
      // Thickness filter
      const matchesThickness = selectedThickness.length === 0 ||
        (product.availableThickness && selectedThickness.some(t => product.availableThickness.includes(t)));

      return matchesCategory && matchesType && matchesPrice && matchesColor && matchesThickness;
    });

    // Sorting
    switch (sortBy) {
      case "price-low":
        result = result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result = result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result = result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        result = result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [selectedCategory, selectedType, priceRange, selectedColors, selectedThickness, sortBy]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }
    setSearchParams(searchParams);
  };

  const toggleColor = (colorId) => {
    setSelectedColors(prev => 
      prev.includes(colorId) ? prev.filter(c => c !== colorId) : [...prev, colorId]
    );
  };

  const toggleThickness = (thicknessId) => {
    setSelectedThickness(prev =>
      prev.includes(thicknessId) ? prev.filter(t => t !== thicknessId) : [...prev, thicknessId]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSelectedType("all");
    setPriceRange([0, 50000]);
    setSelectedColors([]);
    setSelectedThickness([]);
    setSortBy("featured");
    searchParams.delete("category");
    setSearchParams(searchParams);
  };

  const hasActiveFilters = selectedCategory !== "all" || selectedType !== "all" || 
    selectedColors.length > 0 || selectedThickness.length > 0 || 
    priceRange[0] !== 0 || priceRange[1] !== 50000;

  // Filter sidebar content
  const FilterContent = () => (
    <div className="space-y-8">
      {/* Product Type */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" />
          Product Type
        </h4>
        <div className="space-y-2">
          {["all", "mattress", "pillow", "protector"].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                selectedType === type
                  ? "bg-blue-100 text-blue-700"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
            >
              {type === "all" ? "All Products" : 
               type === "mattress" ? "Mattresses" :
               type === "pillow" ? "Pillows" : "Protectors"}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-4">Mattress Types</h4>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          <button
            onClick={() => handleCategoryChange("all")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              selectedCategory === "all"
                ? "bg-blue-100 text-blue-700"
                : "hover:bg-gray-100 text-gray-600"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-blue-100 text-blue-700"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <Palette className="w-4 h-4" />
          Colors
        </h4>
        <div className="flex flex-wrap gap-3">
          {colorOptions.map((color) => (
            <button
              key={color.id}
              onClick={() => toggleColor(color.id)}
              className={`relative w-8 h-8 rounded-full transition-all ${
                selectedColors.includes(color.id)
                  ? "ring-2 ring-blue-500 ring-offset-2"
                  : "hover:scale-110"
              }`}
              style={{ 
                backgroundColor: color.hex,
                border: color.border ? `1px solid ${color.border}` : "none"
              }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Thickness */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <Ruler className="w-4 h-4" />
          Thickness
        </h4>
        <div className="flex flex-wrap gap-2">
          {thicknessOptions.map((thickness) => (
            <button
              key={thickness.id}
              onClick={() => toggleThickness(thickness.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedThickness.includes(thickness.id)
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {thickness.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-4">Price Range</h4>
        <div className="space-y-3">
          {[
            { label: "All Prices", range: [0, 50000] },
            { label: "Under ₹10,000", range: [0, 10000] },
            { label: "₹10,000 - ₹20,000", range: [10000, 20000] },
            { label: "₹20,000 - ₹35,000", range: [20000, 35000] },
            { label: "Above ₹35,000", range: [35000, 50000] }
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => setPriceRange(item.range)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                priceRange[0] === item.range[0] && priceRange[1] === item.range[1]
                  ? "bg-blue-100 text-blue-700"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          onClick={clearAllFilters}
          variant="outline"
          className="w-full border-red-300 text-red-600 hover:bg-red-50"
        >
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-center" richColors />
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our Products
            </h1>
            <p className="text-blue-200 text-lg max-w-2xl mx-auto">
              22+ Products across 9 categories with customizable options
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-28">
              <h3 className="font-bold text-lg text-gray-900 mb-6 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </h3>
              <FilterContent />
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <div className="lg:hidden flex gap-3">
            <Button
              onClick={() => setShowFilters(true)}
              className="flex-1 bg-white text-gray-700 border border-gray-300 shadow-sm"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters {hasActiveFilters && `(${selectedColors.length + selectedThickness.length + (selectedCategory !== "all" ? 1 : 0)})`}
            </Button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 bg-white border border-gray-300 rounded-lg px-4 py-2"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest First</option>
            </select>
          </div>

          {/* Mobile Filters Drawer */}
          <AnimatePresence>
            {showFilters && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <div
                  className="absolute inset-0 bg-black/50"
                  onClick={() => setShowFilters(false)}
                />
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg">Filters</h3>
                    <button onClick={() => setShowFilters(false)}>
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <FilterContent />
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort & Results Count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                Showing <span className="font-semibold">{filteredProducts.length}</span> products
              </p>
              <div className="hidden lg:block">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-gray-300 rounded-lg px-4 py-2"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    index={index}
                    onConfigure={setConfiguringProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl">
                <p className="text-gray-500 text-lg mb-4">No products found</p>
                <Button
                  onClick={clearAllFilters}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
      <MobileFloatingCTA />

      {/* Product Configurator Modal */}
      <AnimatePresence>
        {configuringProduct && (
          <ProductConfigurator
            product={configuringProduct}
            onClose={() => setConfiguringProduct(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductsPage;
