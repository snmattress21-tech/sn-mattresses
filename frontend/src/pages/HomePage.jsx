import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import MobileFloatingCTA from "../components/layout/MobileFloatingCTA";
import HeroSection from "../components/home/HeroSection";
import FloatingHighlights from "../components/home/FloatingHighlights";
import CategoriesSection from "../components/home/CategoriesSection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import MindblowingFeatures from "../components/features/MindblowingFeatures";
import SpecialOffers from "../components/features/SpecialOffers";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ReviewsSection from "../components/home/ReviewsSection";
import LocationSection from "../components/home/LocationSection";
import SleepQuiz from "../components/features/SleepQuiz";
import EMICalculator from "../components/features/EMICalculator";
import { Toaster } from "sonner";

const HomePage = () => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [showEMI, setShowEMI] = useState(false);

  return (
    <div className="min-h-screen">
      <Toaster position="top-center" richColors />
      <Header />
      <main>
        <HeroSection onOpenQuiz={() => setShowQuiz(true)} />
        <FloatingHighlights />
        <MindblowingFeatures 
          onOpenQuiz={() => setShowQuiz(true)} 
          onOpenEMI={() => setShowEMI(true)} 
        />
        <CategoriesSection />
        <FeaturedProducts />
        <SpecialOffers />
        <WhyChooseUs />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
      <MobileFloatingCTA />

      {/* Modals */}
      <AnimatePresence>
        {showQuiz && <SleepQuiz onClose={() => setShowQuiz(false)} />}
        {showEMI && <EMICalculator onClose={() => setShowEMI(false)} />}
      </AnimatePresence>
    </div>
  );
};

export default HomePage;
