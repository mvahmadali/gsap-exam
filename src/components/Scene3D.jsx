
// FIXED: Removed unused useState import
import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Scene3D Component - Contains all 3D elements
function Scene3D() {
  const torusRef = useRef();
  const cubeRef = useRef();
  const sphereRef = useRef();
  const cameraRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero section - Torus animation
      gsap.to(torusRef.current.rotation, {
        y: Math.PI * 2,
        duration: 3,
        ease: 'power2.inOut',
        repeat: -1
      });

      // Scroll-triggered camera movement
      gsap.to(cameraRef.current.position, {
        z: 3,
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top center',
          end: 'bottom center',
          scrub: 1
        }
      });

      // Cube appears on scroll
      gsap.fromTo(cubeRef.current.position,
        { x: -5, opacity: 0 },
        {
          x: 2,
          scrollTrigger: {
            trigger: '.about-section',
            start: 'top center',
            end: 'center center',
            scrub: 1
          }
        }
      );

      gsap.fromTo(cubeRef.current.rotation,
        { x: 0, y: 0 },
        {
          x: Math.PI * 2,
          y: Math.PI * 2,
          scrollTrigger: {
            trigger: '.about-section',
            start: 'top center',
            end: 'bottom center',
            scrub: 1
          }
        }
      );

      // Sphere appears on scroll
      gsap.fromTo(sphereRef.current.position,
        { y: -5, opacity: 0 },
        {
          y: 0,
          scrollTrigger: {
            trigger: '.contact-section',
            start: 'top center',
            end: 'center center',
            scrub: 1
          }
        }
      );

      gsap.fromTo(sphereRef.current.scale,
        { x: 0.1, y: 0.1, z: 0.1 },
        {
          x: 1.5,
          y: 1.5,
          z: 1.5,
          scrollTrigger: {
            trigger: '.contact-section',
            start: 'top center',
            end: 'center center',
            scrub: 1
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useFrame((state) => {
    if (cameraRef.current) {
      state.camera.position.lerp(cameraRef.current.position, 0.05);
    }
  });

  return (
    <>
      <perspectiveCamera ref={cameraRef} position={[0, 0, 5]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />

      {/* Hero - Torus */}
      <Float speed={2} rotationIntensity={0.5}>
        <mesh ref={torusRef} position={[0, 0, 0]}>
          <torusGeometry args={[1, 0.4, 16, 100]} />
          <meshStandardMaterial color="#6366f1" wireframe />
        </mesh>
      </Float>

      {/* About - Cube */}
      <mesh ref={cubeRef} position={[-5, 0, 0]}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color="#ec4899" />
      </mesh>

      {/* Contact - Sphere */}
      <mesh ref={sphereRef} position={[0, -5, 0]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#10b981" wireframe />
      </mesh>
    </>
  );
}

// FIXED: Added missing export statement
export default Scene3D;