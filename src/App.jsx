import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// COMPONENTS
import MagneticButton from './MagneticButton';

// ASSETS (Images & Video)
import heroImg from './assets/hero.png';
import chipImg from './assets/chip.png';
import strapImg from './assets/strap.png';
import bgVideo from './assets/bg-video.mp4'; // Video download karke yahan rakhna

gsap.registerPlugin(ScrollTrigger);

const ASSETS = { heroWatch: heroImg, chip: chipImg, strap: strapImg };

function App() {
  const mainRef = useRef(null);
  const [loading, setLoading] = useState(true);
  
  // FAQ Logic
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  useEffect(() => { setTimeout(() => setLoading(false), 2000); }, []);

  useLayoutEffect(() => {
    if (loading) return;
    const ctx = gsap.context(() => {
      
      // --- MOVIE SCENES ---
      // Scene 1: Hero
      const tl1 = gsap.timeline({ scrollTrigger: { trigger: "#scene-1", start: "top top", end: "+=150%", pin: true, scrub: 1 } });
      tl1.fromTo("#hero-watch-img", { scale: 1.5, y: -50, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 1.5 });
      tl1.to("#hero-title", { y: -150, opacity: 0, scale: 0.8, duration: 1 }, "+=0.2");

      // Scene 2: Chip
      const tl2 = gsap.timeline({ scrollTrigger: { trigger: "#scene-2", start: "top top", end: "+=150%", pin: true, scrub: 1 } });
      tl2.to("#hero-watch-img", { filter: "blur(20px)", opacity: 0, scale: 0.5, duration: 0.5 });
      tl2.fromTo("#chip-img", { scale: 0, rotateY: 180, opacity: 0 }, { scale: 1, rotateY: 0, opacity: 1, duration: 1.5 });

      // Scene 3: Strap
      const tl3 = gsap.timeline({ scrollTrigger: { trigger: "#scene-3", start: "top top", end: "+=150%", pin: true, scrub: 1 } });
      tl3.to("#chip-img", { y: -200, opacity: 0, duration: 0.5 });
      tl3.fromTo("#strap-img", { x: "100%", rotate: 10 }, { x: "0%", rotate: -5, duration: 1.5 });

      // Specs Animation
      gsap.from(".bento-item", {
        scrollTrigger: { trigger: "#tech-specs", start: "top 80%" },
        y: 100, opacity: 0, duration: 0.8, stagger: 0.1
      });

    }, mainRef);
    return () => ctx.revert();
  }, [loading]);

  if (loading) return <div className="h-screen bg-black flex items-center justify-center text-orange-500 font-display animate-pulse">LOADING DUBAI.TECH...</div>;

  return (
    <div ref={mainRef} className="bg-black text-white overflow-x-hidden font-sans">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-50 mix-blend-difference">
        <div className="text-2xl font-bold font-display tracking-widest uppercase">Dubai.Tech</div>
        
        {/* Magnetic Button Wrapper */}
        <MagneticButton>
          <button className="border border-white/20 px-6 py-2 rounded-full hover:bg-white hover:text-black transition-all text-xs font-bold tracking-widest bg-black/50 backdrop-blur-md">
            PRE-ORDER V1
          </button>
        </MagneticButton>
      </nav>

      {/* --- SCENE 1: HERO (With Video BG) --- */}
      <section id="scene-1" className="h-screen w-full relative flex items-center justify-center overflow-hidden">
        
        {/* VIDEO BACKGROUND */}
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-40">
            <source src={bgVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black"></div>
        </div>

        <div id="hero-title" className="absolute z-10 text-center">
           <h2 className="text-orange-500 tracking-[0.5em] text-sm mb-4 uppercase font-bold">The Pinnacle</h2>
           <h1 className="text-[5rem] md:text-[12rem] font-bold font-display leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-800 opacity-80 mix-blend-overlay">ULTRA</h1>
        </div>
        <img id="hero-watch-img" src={ASSETS.heroWatch} alt="Watch" className="relative z-20 w-[350px] md:w-[600px] object-contain drop-shadow-[0_20px_50px_rgba(255,165,0,0.2)]" />
      </section>

      {/* --- SCENE 2: CHIP --- */}
      <section id="scene-2" className="h-screen w-full relative flex flex-col items-center justify-center bg-black overflow-hidden">
         <div className="z-20 text-center mb-10"><h2 className="text-6xl md:text-8xl font-bold font-display">A17 PRO</h2><p className="text-gray-400 mt-2">Titanium Class Performance</p></div>
         <img id="chip-img" src={ASSETS.chip} alt="Processor" className="w-[300px] md:w-[400px] rounded-2xl relative z-10" />
      </section>

      {/* --- SCENE 3: STRAP --- */}
      <section id="scene-3" className="h-screen w-full relative flex items-center justify-between px-6 md:px-20 overflow-hidden">
         <div className="w-full md:w-1/2 z-20"><h2 className="text-5xl md:text-8xl font-bold font-display">RUGGED <br/> <span className="text-orange-500">TITANIUM.</span></h2></div>
         <img id="strap-img" src={ASSETS.strap} alt="Strap" className="absolute right-[-20%] md:right-[-10%] w-[600px] md:w-[900px] drop-shadow-2xl z-10" />
      </section>

      {/* --- TECH SPECS --- */}
      <section id="tech-specs" className="min-h-screen bg-[#050505] py-20 px-6 relative z-30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-16 text-center text-white">ALL SYSTEMS <span className="text-orange-500">GO.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
            <div className="bento-item md:col-span-2 row-span-2 bg-gray-900/50 border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-orange-500/50 transition-all">
              <div className="text-orange-500 text-6xl font-bold font-display">60h</div>
              <div><h3 className="text-2xl font-bold text-white">Nuclear Battery</h3><p className="text-gray-400">Multi-day adventure life.</p></div>
            </div>
            <div className="bento-item bg-gray-900/50 border border-white/10 rounded-3xl p-6 flex flex-col justify-center items-center text-center">
              <div className="text-4xl font-bold mb-2 text-blue-400">100m</div><p className="text-sm text-gray-400 uppercase">Water Resistant</p>
            </div>
            <div className="bento-item bg-gray-900/50 border border-white/10 rounded-3xl p-6 flex flex-col justify-center items-center text-center">
              <div className="text-4xl font-bold mb-2 text-green-400">L1+L5</div><p className="text-sm text-gray-400 uppercase">Precision GPS</p>
            </div>
            <div className="bento-item md:col-span-2 bg-gray-900/50 border border-white/10 rounded-3xl p-8 flex items-center justify-between">
               <div><h3 className="text-2xl font-bold">Blood Oxygen</h3><p className="text-gray-400">Advanced Health Sensors</p></div>
               <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 text-2xl font-bold">O2</div>
            </div>
            <div className="bento-item md:col-span-2 bg-white text-black rounded-3xl p-8 flex flex-col justify-center">
               <div className="text-5xl font-bold font-display">3000 Nits</div><p className="font-bold mt-2">Brightest Display Ever.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- AS SEEN IN (Marquee) --- */}
      <div className="py-12 bg-black border-y border-white/10 overflow-hidden relative z-30">
        <div className="flex w-[200%] animate-scroll">
          {[...Array(2)].map((_, i) => (
             <div key={i} className="flex justify-around w-1/2 min-w-max gap-20 px-10">
                {["FORBES", "WIRED", "TECHCRUNCH", "THE VERGE", "HYPEBEAST", "GQ", "VOGUE"].map((brand, idx) => (
                   <span key={idx} className="text-2xl font-display font-bold text-gray-600 hover:text-white transition-colors cursor-default">{brand}</span>
                ))}
             </div>
          ))}
        </div>
      </div>

      {/* --- REVIEWS --- */}
      <section className="py-24 px-6 bg-[#080808] relative z-30">
         <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-gray-400 uppercase tracking-widest">Trusted by 10,000+ Elite Users</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { name: "Ahmed Al-Fayed", role: "CEO, Dubai Motors", text: "I own a Rolex and a Patek, but this is the only watch I wear daily. The build quality is unmatched." },
                 { name: "Sarah Jenkins", role: "Professional Diver", text: "Took it 40m underwater in the Maldives. The depth gauge is insanely accurate. A lifesaver." },
                 { name: "Rajiv Mehta", role: "Tech Reviewer", text: "The A17 chip makes everything instant. I've never seen animations this smooth on a wearable." }
               ].map((review, idx) => (
                  <div key={idx} className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                     <div className="flex gap-1 mb-4 text-orange-500">★★★★★</div>
                     <p className="text-lg text-gray-300 mb-6">"{review.text}"</p>
                     <div>
                        <div className="font-bold text-white">{review.name}</div>
                        <div className="text-sm text-gray-500">{review.role}</div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- TRUST STRIP --- */}
      <div className="py-16 bg-gradient-to-r from-gray-900 to-black border-y border-white/10 relative z-30">
         <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between gap-8 px-6 text-center md:text-left">
            {[
               { title: "2-YEAR WARRANTY", desc: "Comprehensive global coverage." },
               { title: "FREE GLOBAL SHIPPING", desc: "Express delivery via DHL." },
               { title: "30-DAY RETURNS", desc: "No questions asked refund." },
               { title: "24/7 CONCIERGE", desc: "Dedicated support line." }
            ].map((item, idx) => (
               <div key={idx} className="flex flex-col items-center md:items-start">
                  <h3 className="text-orange-500 font-bold font-display text-xl mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
               </div>
            ))}
         </div>
      </div>

      {/* --- FAQ --- */}
      <section className="py-24 px-6 bg-black relative z-30">
         <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-display font-bold mb-12 text-center">FREQUENTLY ASKED</h2>
            <div className="space-y-4">
               {[
                  { q: "Does it work with Android and iOS?", a: "Yes, Dubai.Tech Ultra seamlessly syncs with both ecosystems via our proprietary app." },
                  { q: "Is the Titanium real?", a: "Absolutely. We use Grade 5 Aerospace Titanium, the same alloy used in Mars rovers." },
                  { q: "How long does shipping take?", a: "We ship worldwide within 3-5 business days via express courier." },
                  { q: "Is it waterproof for swimming?", a: "Yes, rated WR100. It is safe for swimming, snorkeling, and high-speed water sports." }
               ].map((item, idx) => (
                  <div key={idx} className="border-b border-white/10">
                     <button onClick={() => toggleFaq(idx)} className="w-full py-6 flex justify-between items-center text-left hover:text-orange-500 transition-colors">
                        <span className="text-xl font-medium">{item.q}</span>
                        <span className="text-2xl">{openFaq === idx ? "−" : "+"}</span>
                     </button>
                     <div className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? 'max-h-40 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                        <p className="text-gray-400 leading-relaxed">{item.a}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 bg-[#050505] border-t border-white/10 text-center relative overflow-hidden z-30">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <h2 className="text-3xl font-bold mb-8 relative z-10">CHOOSE YOUR FINISH</h2>
        <div className="flex justify-center gap-6 mb-12 relative z-10">
          <div className="w-12 h-12 rounded-full bg-gray-300 cursor-pointer border-4 border-black ring-2 ring-white hover:scale-110 transition-transform"></div>
          <div className="w-12 h-12 rounded-full bg-orange-500 cursor-pointer border-4 border-black ring-2 ring-gray-600 hover:scale-110 transition-transform"></div>
          <div className="w-12 h-12 rounded-full bg-gray-800 cursor-pointer border-4 border-black ring-2 ring-gray-600 hover:scale-110 transition-transform"></div>
        </div>
        
        {/* Magnetic Button Wrapper */}
        <div className="flex justify-center">
            <MagneticButton>
              <button className="relative z-10 px-16 py-6 bg-white text-black text-2xl font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_50px_rgba(255,255,255,0.4)]">
                PRE-ORDER $799
              </button>
            </MagneticButton>
        </div>

        <div className="mt-12 flex justify-center gap-8 text-sm text-gray-500 relative z-10">
           <span>Privacy Policy</span>
           <span>Terms of Service</span>
           <span>Contact Support</span>
        </div>
        <p className="mt-8 text-gray-700 text-xs">© 2026 ATASS Solutions. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;