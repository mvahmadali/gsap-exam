// FIXED: Removed unused imports (useState, Canvas, useFrame, OrbitControls, Float)
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// FIXED: Registered ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);
// AboutSection Component
function AboutSection() {
  const sectionRef = useRef();
  const textRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center',
            end: 'center center',
            scrub: 1
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="about-section relative h-screen flex items-center justify-start px-20">
      <div ref={textRef} className="max-w-lg z-10">
        <h2 className="text-5xl font-bold text-white mb-6">
          What We Do
        </h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          We craft immersive digital experiences that blend cutting-edge 3D graphics 
          with seamless interactions. Every project is a journey into innovation.
        </p>
      </div>
    </div>
  );
}

// FIXED: Added missing export statement
export default AboutSection;
