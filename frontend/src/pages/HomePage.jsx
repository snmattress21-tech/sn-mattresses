import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import MobileFloatingCTA from "../components/layout/MobileFloatingCTA";
import HeroSection from "../components/home/HeroSection";
import FloatingHighlights from "../components/home/FloatingHighlights";
import CategoriesSection from "../components/home/CategoriesSection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ReviewsSection from "../components/home/ReviewsSection";
import LocationSection from "../components/home/LocationSection";

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FloatingHighlights />
        <CategoriesSection />
        <FeaturedProducts />
        <WhyChooseUs />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
      <MobileFloatingCTA />
    </div>
  );
};

export default HomePage;
