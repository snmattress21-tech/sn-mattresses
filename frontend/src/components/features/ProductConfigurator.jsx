import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Check, Palette, Ruler, Shield, Package } from "lucide-react";
import { Button } from "../ui/button";
import { colorOptions, thicknessOptions, sizeOptions, warrantyOptions, brandInfo } from "../../data/mock";

const ProductConfigurator = ({ product, onClose, onAddToCart }) => {
  const [selectedColor, setSelectedColor] = useState(product.availableColors?.[0] || "white");
  const [selectedThickness, setSelectedThickness] = useState(product.availableThickness?.[1] || "5");
  const [selectedSize, setSelectedSize] = useState("double");
  const [selectedWarranty, setSelectedWarranty] = useState(product.defaultWarranty || "2");

  const calculatedPrice = useMemo(() => {
    const basePrice = product.price;
    const thickness = thicknessOptions.find(t => t.id === selectedThickness);
    const size = sizeOptions.find(s => s.id === selectedSize);
    const warranty = warrantyOptions.find(w => w.id === selectedWarranty);

    const thicknessMultiplier = thickness?.priceMultiplier || 1;
    const sizeMultiplier = size?.priceMultiplier || 1;
    const warrantyAdd = warranty?.priceAdd || 0;

    return Math.round(basePrice * thicknessMultiplier * sizeMultiplier + warrantyAdd);
  }, [product.price, selectedThickness, selectedSize, selectedWarranty]);

  const handleEnquiry = () => {
    const size = sizeOptions.find(s => s.id === selectedSize);
    const thickness = thicknessOptions.find(t => t.id === selectedThickness);
    const warranty = warrantyOptions.find(w => w.id === selectedWarranty);
    const color = colorOptions.find(c => c.id === selectedColor);

    const message = `Hi, I'm interested in:\n\n*${product.name}*\n- Size: ${size?.name} (${size?.dimensions})\n- Thickness: ${thickness?.label}\n- Color: ${color?.name}\n- Warranty: ${warranty?.label}\n- Price: ₹${calculatedPrice.toLocaleString()}\n\nPlease provide more details.`;
    
    window.open(`https://wa.me/${brandInfo.whatsapp}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        <div className="grid md:grid-cols-2">
          {/* Product Image */}
          <div className="relative bg-gray-100 p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 md:h-full object-cover rounded-2xl"
            />
            {product.tag && (
              <span className="absolute top-12 left-12 px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                {product.tag}
              </span>
            )}
          </div>

          {/* Configuration Options */}
          <div className="p-6 overflow-y-auto max-h-[80vh]">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h2>
            <p className="text-gray-500 text-sm mb-6">{product.description}</p>

            {/* Color Selection */}
            {product.availableColors && (
              <div className="mb-6">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                  <Palette className="w-4 h-4" />
                  Select Color
                </label>
                <div className="flex flex-wrap gap-3">
                  {product.availableColors.map((colorId) => {
                    const color = colorOptions.find(c => c.id === colorId);
                    return (
                      <button
                        key={colorId}
                        onClick={() => setSelectedColor(colorId)}
                        className={`relative w-10 h-10 rounded-full transition-all ${
                          selectedColor === colorId
                            ? "ring-2 ring-blue-500 ring-offset-2"
                            : "hover:scale-110"
                        }`}
                        style={{ 
                          backgroundColor: color?.hex,
                          border: color?.border ? `1px solid ${color.border}` : "none"
                        }}
                        title={color?.name}
                      >
                        {selectedColor === colorId && (
                          <Check className={`w-5 h-5 absolute inset-0 m-auto ${
                            colorId === "white" || colorId === "cream" ? "text-gray-800" : "text-white"
                          }`} />
                        )}
                      </button>
                    );
                  })}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  {colorOptions.find(c => c.id === selectedColor)?.name}
                </p>
              </div>
            )}

            {/* Thickness Selection */}
            {product.availableThickness && (
              <div className="mb-6">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                  <Ruler className="w-4 h-4" />
                  Select Thickness
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.availableThickness.map((thicknessId) => {
                    const thickness = thicknessOptions.find(t => t.id === thicknessId);
                    return (
                      <button
                        key={thicknessId}
                        onClick={() => setSelectedThickness(thicknessId)}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${
                          selectedThickness === thicknessId
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {thickness?.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.availableSizes && (
              <div className="mb-6">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                  <Package className="w-4 h-4" />
                  Select Size
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {product.availableSizes.map((sizeId) => {
                    const size = sizeOptions.find(s => s.id === sizeId);
                    return (
                      <button
                        key={sizeId}
                        onClick={() => setSelectedSize(sizeId)}
                        className={`p-3 rounded-lg text-left transition-all ${
                          selectedSize === sizeId
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        <span className="font-medium block">{size?.name}</span>
                        <span className={`text-xs ${
                          selectedSize === sizeId ? "text-blue-100" : "text-gray-500"
                        }`}>
                          {size?.dimensions}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Warranty Selection */}
            <div className="mb-6">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                <Shield className="w-4 h-4" />
                Select Warranty
              </label>
              <div className="grid grid-cols-2 gap-2">
                {warrantyOptions.map((warranty) => (
                  <button
                    key={warranty.id}
                    onClick={() => setSelectedWarranty(warranty.id)}
                    className={`p-3 rounded-lg text-left transition-all ${
                      selectedWarranty === warranty.id
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <span className="font-medium block">{warranty.label}</span>
                    <span className={`text-xs ${
                      selectedWarranty === warranty.id ? "text-blue-100" : "text-gray-500"
                    }`}>
                      {warranty.badge}{warranty.priceAdd > 0 ? ` (+₹${warranty.priceAdd})` : " (Included)"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">Configured Price</span>
                <div className="text-right">
                  <span className="text-2xl font-bold text-blue-600">
                    ₹{calculatedPrice.toLocaleString()}
                  </span>
                  <span className="text-sm text-gray-400 line-through ml-2">
                    ₹{Math.round(calculatedPrice * 1.3).toLocaleString()}
                  </span>
                </div>
              </div>
              <p className="text-sm text-green-600 font-medium">
                You save ₹{(Math.round(calculatedPrice * 0.3)).toLocaleString()} (30% OFF)
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleEnquiry}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-6"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Enquire Now
              </Button>
              <Button
                onClick={() => window.location.href = `tel:${brandInfo.phone}`}
                variant="outline"
                className="border-blue-600 text-blue-600 py-6"
              >
                Call Us
              </Button>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-black/10 text-gray-600 hover:bg-black/20 transition-colors"
        >
          ×
        </button>
      </motion.div>
    </div>
  );
};

export default ProductConfigurator;
