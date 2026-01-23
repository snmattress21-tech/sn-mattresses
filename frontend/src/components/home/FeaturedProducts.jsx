import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ArrowRight, Settings2 } from "lucide-react";
import { Button } from "../ui/button";
import { products, brandInfo } from "../../data/mock";
import ProductConfigurator from "../features/ProductConfigurator";

const ProductCard = ({ product, index, onConfigure }) => {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
        {/* Image Container */}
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
          {/* Quick Customize Button */}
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

        {/* Content */}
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

          {/* Title */}
          <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-1">
            {product.name}
          </h3>

          {/* Features Preview */}
          <div className="flex flex-wrap gap-1 mb-3">
            {product.features?.slice(0, 2).map((feature, i) => (
              <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {feature}
              </span>
            ))}
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-blue-600">
              ₹{product.price.toLocaleString()}
            </span>
            <span className="text-gray-400 line-through text-sm">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={() => onConfigure(product)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              Configure & Buy
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturedProducts = () => {
  const [configuringProduct, setConfiguringProduct] = useState(null);
  
  // Get featured mattresses only
  const featuredProducts = products
    .filter(p => p.type === "mattress" && p.isFeatured)
    .slice(0, 6);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Top Sellers
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Featured Mattresses
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our most loved mattresses with customizable options - choose your size, color, thickness & warranty
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index} 
              onConfigure={setConfiguringProduct}
            />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/products">
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8"
            >
              View All Products
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Product Configurator Modal */}
      <AnimatePresence>
        {configuringProduct && (
          <ProductConfigurator
            product={configuringProduct}
            onClose={() => setConfiguringProduct(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default FeaturedProducts;
