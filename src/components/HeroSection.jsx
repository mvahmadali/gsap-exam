// FIXED: Added missing React and GSAP imports
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// FIXED: Registered ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// HeroSection Component
function HeroSection() {
  const heroRef = useRef();
  const titleRef = useRef();
  const subtitleRef = useRef();
  const buttonRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.fromTo(titleRef.current,
        { opacity: 0, y: -50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      )
      .fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.5'
      )
      .fromTo(buttonRef.current,
        { opacity: 0, scale: 0.8 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.6, 
          ease: 'back.out(1.7)'
        },
        '-=0.4'
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="hero-section relative h-screen flex items-center justify-center">
      <div className="text-center z-10">
        <h1 ref={titleRef} className="text-7xl font-bold text-white mb-4">
          MvSTUDIO
        </h1>
        <p ref={subtitleRef} className="text-xl text-gray-300 mb-8">
          Where creativity meets technology
        </p>
        <button 
          ref={buttonRef}
          className="px-8 py-3 bg-indigo-500 text-white rounded-full hover:bg-indigo-600 transition-colors"
        >
Scroll down it gets better ⇊        </button>
      </div>
    </div>
  );
}

// FIXED: Added missing export statement
export default HeroSection;