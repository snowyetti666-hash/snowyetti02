import { useRef } from "react";
import { motion } from "motion/react";
import { ChevronDown, Sparkles, HelpCircle, Landmark } from "lucide-react";
import GoldenParticles from "./components/GoldenParticles";
import HanCarousel from "./components/HanCarousel";

export default function App() {
  const secondPartRef = useRef<HTMLDivElement | null>(null);

  // Smooth scroll handler to slide down to the second part
  const handleScrollDown = () => {
    secondPartRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-brown-darkest text-gold-base selection:bg-gold-deep/30 selection:text-gold-light" id="app-root">
      {/* 1. Slow gold-particle twinkling background layer */}
      <GoldenParticles />

      {/* Decorative Outer Border for the whole application - styled like a Han Dynasty tomb lacquer board */}
      <div className="fixed inset-4 border border-gold-deep/15 pointer-events-none z-40 hidden md:block">
        <div className="absolute top-1 left-1 w-6 h-6 border-t border-l border-gold-base/30" />
        <div className="absolute top-1 right-1 w-6 h-6 border-t border-r border-gold-base/30" />
        <div className="absolute bottom-1 left-1 w-6 h-6 border-b border-l border-gold-base/30" />
        <div className="absolute bottom-1 right-1 w-6 h-6 border-b border-r border-gold-base/30" />
      </div>

      {/* App Header/Logo - Floating and very minimal */}
      <header className="absolute top-6 left-6 md:left-12 z-30 flex items-center gap-2" id="site-header">
        <Landmark className="w-5 h-5 text-gold-base opacity-75" />
        <div className="flex flex-col">
          <span className="font-fangsong text-sm tracking-widest text-gold-light">漢墓千秋</span>
          <span className="text-[9px] font-mono tracking-widest text-gold-dark/60 uppercase">The Han Dynasty Tombs</span>
        </div>
      </header>

      {/* ==================== PART 1: Full-screen Landing Page ==================== */}
      <section 
        className="relative h-screen w-full flex flex-col items-center justify-center px-6 text-center overflow-hidden select-none z-10"
        id="landing-section"
      >
        {/* Subtle abstract golden screen pattern */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-brown-darkest/95 pointer-events-none" />

        {/* Ambient glow centerpiece */}
        <div className="absolute w-[280px] md:w-[450px] h-[280px] md:h-[450px] rounded-full bg-gold-deep/5 filter blur-[60px] md:blur-[120px] pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="max-w-3xl flex flex-col items-center gap-8 md:gap-10 relative"
          id="landing-content"
        >
          {/* Classical double golden frame enclosing the title */}
          <div className="relative p-6 md:p-10 border border-gold-deep/30 rounded-lg bg-brown-dark/20 backdrop-blur-sm shadow-xl" id="title-frame">
            {/* Corners decorative brackets */}
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-gold-base" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-gold-base" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-gold-base" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-gold-base" />

            {/* Title (手写仿宋风格) */}
            <h1 className="text-5xl md:text-7xl font-fangsong text-gold-base tracking-[0.2em] md:tracking-[0.3em] pl-[0.2em] md:pl-[0.3em] font-bold leading-tight gold-glow-strong animate-pulse-slow">
              汉墓千秋
            </h1>
          </div>

          {/* Dividing Sparkle Accent */}
          <div className="flex items-center gap-4 text-gold-dark opacity-60" id="landing-divider">
            <div className="h-[0.5px] w-16 md:w-28 bg-gradient-to-r from-transparent to-gold-dark" />
            <Sparkles className="w-4 h-4 text-gold-base animate-pulse" />
            <div className="h-[0.5px] w-16 md:w-28 bg-gradient-to-l from-transparent to-gold-dark" />
          </div>

          {/* Description Paragraph (正文) */}
          <p className="text-sm md:text-lg leading-relaxed md:leading-loose text-gold-light/90 tracking-widest font-serif max-w-2xl px-2 md:px-6 md:indent-8">
            在汉代的丧葬文化中，墓葬不是冰冷的终结，而是一座为永恒灵魂构建的地下家园，再现着汉人的生活百态。
          </p>
        </motion.div>

        {/* Page Bottom Blinking Text (探索地下世界) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.0 }}
          className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-2 cursor-pointer z-20 group"
          onClick={handleScrollDown}
          id="explore-trigger"
        >
          <span className="text-xs tracking-[0.4em] pl-[0.4em] text-gold-base/80 uppercase font-fangsong animate-gold-pulse group-hover:text-gold-light transition-colors duration-300">
            探索地下世界
          </span>
          <motion.div 
            className="text-gold-base/60 group-hover:text-gold-light transition-colors duration-300"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* ==================== PART 2: Interactive Slide Gallery ==================== */}
      <section 
        ref={secondPartRef}
        className="relative min-h-screen w-full flex flex-col items-center justify-start pt-32 md:pt-40 pb-20 px-4 md:px-8 z-10 overflow-hidden bg-gradient-to-b from-[#0D0703] to-[#080402]"
        id="exhibition-section"
      >
        {/* Subtle layout boundary line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-gold-deep/40 to-transparent" />

        {/* The Carousel holding the 5 Slides with left-image right-text layouts */}
        <HanCarousel />

        {/* Museum Curatorial Legend */}
        <div className="mt-16 text-center text-[11px] md:text-xs text-gold-dark/40 font-serif tracking-widest flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 opacity-75 z-10" id="curatorial-footer">
          <span>历史周期：公元前202年 - 公元220年</span>
        </div>
      </section>
    </div>
  );
}
