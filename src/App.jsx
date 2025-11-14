// FIXED: Added missing imports for React, Canvas, and all components
import React from 'react';
import { Canvas } from '@react-three/fiber';
import Scene3D from './components/Scene3D';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="relative w-full bg-black">
      {/* Fixed 3D Canvas Background */}
      <div className="fixed inset-0 w-full h-full">
        <Canvas camera={{ position: [0, 0, 1 ], fov: 75 }}>
          <Scene3D />
        </Canvas>
      </div>

      {/* Scrollable 2D Content Overlay */}
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ContactSection />
      </div>
    </div>
  );
}