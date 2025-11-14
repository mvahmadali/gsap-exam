// FIXED: Added missing React and GSAP imports
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// FIXED: Registered ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// ContactSection Component
function ContactSection() {
  const sectionRef = useRef();
  const contentRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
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
    <div ref={sectionRef} className="contact-section relative h-screen flex items-center justify-center">
      <div ref={contentRef} className="text-center z-10">
        <h2 className="text-5xl font-bold text-white mb-6">
          Let's Connect
        </h2>
        <p className="text-lg text-gray-300 mb-8">
          Ready to build something amazing together?
        </p>
        <button className="px-8 py-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors">
          Get In Touch
        </button>
        <p className="text-sm text-gray-500 mt-12">
          © 2025 Studio. Built with GSAP + R3F
        </p>
      </div>
    </div>
  );
}

// FIXED: Added missing export statement
export default ContactSection;