import React, { Suspense } from 'react';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';

export default function App() {
  return (
    <div className="bg-[#030303] min-h-screen text-white overflow-x-hidden selection:bg-white selection:text-black">
      
      {/* 3D Hero Section & Portals */}
      <Suspense fallback={<div className="h-screen w-full flex items-center justify-center text-gray-400 font-mono text-sm uppercase tracking-widest">Initializing Engine...</div>}>
        <HeroSection />
      </Suspense>
      
      {/* About Me Section (Scroll down to view) */}
      <Suspense fallback={<div className="text-gray-400 p-6">Loading Profile...</div>}>
        <AboutSection />
      </Suspense>

    </div>
  );
}