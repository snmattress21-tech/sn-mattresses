import React, { useEffect } from 'react';
import Header3D from '../components/layout/Header3D';
import Footer3D from '../components/layout/Footer3D';
import MobileFloatingCTA3D from '../components/layout/MobileFloatingCTA3D';
import Hero3D from '../components/home/Hero3D';
import MattressLayers3D from '../components/home/MattressLayers3D';
import Categories3D from '../components/home/Categories3D';
import Reviews3D from '../components/home/Reviews3D';
import Contact3D from '../components/home/Contact3D';
import CustomCursor from '../components/3d/CustomCursor';

const HomePage3D = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#030014]">
      <CustomCursor />
      <Header3D />
      <main>
        <Hero3D />
        <MattressLayers3D />
        <Categories3D />
        <Reviews3D />
        <Contact3D />
      </main>
      <Footer3D />
      <MobileFloatingCTA3D />
    </div>
  );
};

export default HomePage3D;
