import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Calculator, Gift, Star, Truck, Shield, RefreshCw, Clock } from "lucide-react";
import { Button } from "../ui/button";

const MindblowingFeatures = ({ onOpenQuiz, onOpenEMI }) => {
  const features = [
    {
      icon: Sparkles,
      title: "Find Your Perfect Match",
      description: "Take our 60-second Sleep Quiz and discover your ideal mattress",
      action: "Take Quiz",
      onClick: onOpenQuiz,
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Calculator,
      title: "0% EMI Available",
      description: "Split your payment into easy monthly installments",
      action: "Calculate EMI",
      onClick: onOpenEMI,
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Gift,
      title: "Free Pillow Worth ₹1,499",
      description: "Get a FREE memory pillow on orders above ₹15,000",
      action: "Shop Now",
      onClick: () => window.location.href = "/products",
      gradient: "from-amber-500 to-orange-500"
    }
  ];

  const trustBadges = [
    { icon: Truck, text: "Free Delivery & Installation" },
    { icon: Shield, text: "Up to 10 Year Warranty" },
    { icon: RefreshCw, text: "7 Day Easy Returns" },
    { icon: Clock, text: "Same Day Dispatch" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl`} />
              <div className="relative bg-white border-2 border-gray-100 group-hover:border-transparent rounded-2xl p-6 h-full transition-all shadow-lg group-hover:shadow-xl">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 mb-4">{feature.description}</p>
                <Button
                  onClick={feature.onClick}
                  className={`w-full bg-gradient-to-r ${feature.gradient} text-white border-0 hover:opacity-90`}
                >
                  {feature.action}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-3">
                  <badge.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-gray-700 font-medium text-sm">{badge.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Limited Time Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 p-8 text-white"
        >
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <Star className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">100 Night Sleep Trial</h3>
                <p className="text-blue-100">Not satisfied? Full refund, no questions asked!</p>
              </div>
            </div>
            <Button
              onClick={() => window.location.href = "/products"}
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-semibold"
            >
              Start Your Trial
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MindblowingFeatures;
