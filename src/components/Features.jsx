import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const comp = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".bento-item", {
        scrollTrigger: {
          trigger: "#bento-grid",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out"
      });
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={comp} className="min-h-screen bg-[#030014] py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl md:text-6xl font-bold text-center mb-20">
          DESIGNED FOR <span className="text-purple-500">HUMANS</span>
        </h2>

        {/* BENTO GRID LAYOUT */}
        <div id="bento-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Item 1: Large Box */}
          <div className="bento-item md:col-span-2 row-span-1 p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all flex flex-col justify-between group overflow-hidden relative">
            <div className="absolute right-0 top-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] group-hover:bg-cyan-500/30 transition-all"></div>
            <div>
              <h3 className="text-3xl font-bold font-display text-white">Holographic Display</h3>
              <p className="text-gray-400 mt-2">Projects UI into mid-air.</p>
            </div>
            <div className="w-full h-32 bg-gradient-to-t from-cyan-500/20 to-transparent rounded-xl mt-4 border border-cyan-500/20"></div>
          </div>

          {/* Item 2: Tall Box */}
          <div className="bento-item md:col-span-1 row-span-2 p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all flex flex-col items-center justify-center text-center group">
            <div className="w-32 h-32 rounded-full border-4 border-purple-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
              <span className="text-4xl font-bold">50h</span>
            </div>
            <h3 className="text-2xl font-bold font-display">Nuclear Battery</h3>
            <p className="text-gray-400 mt-2 text-sm">Lasts longer than your weekend.</p>
          </div>

          {/* Item 3: Small Box */}
          <div className="bento-item p-8 rounded-3xl bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-white/10 flex flex-col justify-center hover:scale-[1.02] transition-transform">
            <h3 className="text-2xl font-bold font-display mb-2">Titanium Alloy</h3>
            <p className="text-gray-400 text-sm">Aerospace grade durability.</p>
          </div>

          {/* Item 4: Small Box */}
          <div className="bento-item p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/50 transition-colors">
            <h3 className="text-2xl font-bold font-display text-cyan-400 mb-2">AI Core</h3>
            <p className="text-gray-400 text-sm">Powered by GPT-4o integration.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Features;