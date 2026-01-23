import React, { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Filter, X, Phone } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import MobileFloatingCTA from "../components/layout/MobileFloatingCTA";
import { Button } from "../components/ui/button";
import { products, categories, brandInfo } from "../data/mock";

const ProductCard = ({ product, index }) => {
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
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {discount}% OFF
          </div>
        </div>

        <div className="p-5">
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

          <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-1">
            {product.name}
          </h3>

          <p className="text-gray-500 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-blue-600">
              ₹{product.price.toLocaleString()}
            </span>
            <span className="text-gray-400 line-through text-sm">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          </div>

          <div className="flex gap-2">
            <a
              href={`https://wa.me/${brandInfo.whatsapp}?text=Hi, I'm interested in ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Enquiry
              </Button>
            </a>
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
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesCategory && matchesPrice;
    });
  }, [selectedCategory, priceRange]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen bg-gray-50">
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
              Explore our complete range of premium mattresses designed for every comfort need
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-28">
              <h3 className="font-bold text-lg text-gray-900 mb-6">Filters</h3>

              {/* Categories */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-700 mb-4">Categories</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => handleCategoryChange("all")}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === "all"
                        ? "bg-blue-100 text-blue-700"
                        : "hover:bg-gray-100 text-gray-600"
                    }`}
                  >
                    All Products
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

              {/* Price Range */}
              <div>
                <h4 className="font-semibold text-gray-700 mb-4">Price Range</h4>
                <div className="space-y-3">
                  {[
                    { label: "All Prices", range: [0, 50000] },
                    { label: "Under ₹10,000", range: [0, 10000] },
                    { label: "₹10,000 - ₹20,000", range: [10000, 20000] },
                    { label: "₹20,000 - ₹30,000", range: [20000, 30000] },
                    { label: "Above ₹30,000", range: [30000, 50000] }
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
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <div className="lg:hidden">
            <Button
              onClick={() => setShowFilters(true)}
              className="w-full bg-white text-gray-700 border border-gray-300 shadow-sm"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Mobile Filters Drawer */}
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

                {/* Categories */}
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-700 mb-4">Categories</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        handleCategoryChange("all");
                        setShowFilters(false);
                      }}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === "all"
                          ? "bg-blue-100 text-blue-700"
                          : "hover:bg-gray-100 text-gray-600"
                      }`}
                    >
                      All Products
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          handleCategoryChange(cat.slug);
                          setShowFilters(false);
                        }}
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

                {/* Price Range */}
                <div>
                  <h4 className="font-semibold text-gray-700 mb-4">Price Range</h4>
                  <div className="space-y-3">
                    {[
                      { label: "All Prices", range: [0, 50000] },
                      { label: "Under ₹10,000", range: [0, 10000] },
                      { label: "₹10,000 - ₹20,000", range: [10000, 20000] },
                      { label: "₹20,000 - ₹30,000", range: [20000, 30000] },
                      { label: "Above ₹30,000", range: [30000, 50000] }
                    ].map((item, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setPriceRange(item.range);
                          setShowFilters(false);
                        }}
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
              </motion.div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                Showing {filteredProducts.length} products
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl">
                <p className="text-gray-500 text-lg">No products found</p>
                <Button
                  onClick={() => {
                    setSelectedCategory("all");
                    setPriceRange([0, 50000]);
                  }}
                  className="mt-4 bg-blue-600 hover:bg-blue-700"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
      <MobileFloatingCTA />
    </div>
  );
};

export default ProductsPage;
