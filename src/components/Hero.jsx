import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import watchImg from '../assets/watch.png';

const Hero = () => {
  const comp = useRef(null);
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // 1. Initial Load Animations (Pehle jaise)
      tl.from(".hero-text-line", { y: 100, opacity: 0, duration: 1, stagger: 0.2, ease: "power4.out" })
        .from("#hero-desc", { opacity: 0, y: 20, duration: 0.8 }, "-=0.5")
        .from("#hero-btn", { scale: 0.8, opacity: 0, duration: 0.5 }, "-=0.3");

      gsap.from("#hero-watch", { 
        y: 200, opacity: 0, duration: 1.5, ease: "power3.out", delay: 0.5 
      });

      // 2. Mouse Parallax Effect (Ye hai Nayi Cheez 🔥)
      const handleMouseMove = (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20; // -10 se 10 tak
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        // Watch mouse ke opposite direction me move karegi (Depth feel)
        gsap.to("#hero-watch", {
          x: x * 2, // Thoda zyada move karega
          y: y * 2,
          rotationY: x * 2, // Watch ghumegi bhi!
          rotationX: -y * 2,
          duration: 1,
          ease: "power2.out"
        });

        // Text thoda kam move karega (Layering effect)
        gsap.to(".hero-text-layer", {
          x: -x,
          y: -y,
          duration: 1.5,
          ease: "power2.out"
        });
      };

      // Listener add karo
      window.addEventListener("mousemove", handleMouseMove);

      // Cleanup (Zaruri hai)
      return () => window.removeEventListener("mousemove", handleMouseMove);

    }, comp);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={comp} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#030014] pt-20">
      
      {/* Animated Background Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000"></div>

      {/* Main Content */}
      <div className="z-10 text-center relative px-4 hero-text-layer">
        <h1 className="font-display text-6xl md:text-[8rem] font-bold leading-none tracking-tight text-white mb-6">
          <div className="overflow-hidden"><span className="hero-text-line block">BEYOND</span></div>
          <div className="overflow-hidden"><span className="hero-text-line block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">REALITY.</span></div>
        </h1>
        
        <p id="hero-desc" className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-10 font-light font-sans">
          Not just a smartwatch. An extension of your neural network.
          <br/>Crafted from aerospace titanium.
        </p>

        <button id="hero-btn" className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
          <span className="relative z-10 group-hover:text-white transition-colors">PRE-ORDER $299</span>
          <div className="absolute inset-0 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
        </button>
      </div>

      {/* Watch Image */}
      <div className="relative z-20 mt-10 w-full max-w-4xl flex justify-center perspective-1000">
        <img 
          id="hero-watch" 
          src={watchImg} 
          alt="Future Watch" 
          className="w-[80%] md:w-[600px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] will-change-transform"
        />
        {/* Reflection Gradient */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#030014] to-transparent z-30 pointer-events-none"></div>
      </div>

    </div>
  );
};

export default Hero;