import { useState, useRef, TouchEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { slidesData } from "../data";
import HanIllustration from "./HanIllustrations";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 180, damping: 25 },
      opacity: { duration: 0.6 },
      scale: { duration: 0.6 }
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.98,
    transition: {
      x: { type: "spring", stiffness: 180, damping: 25 },
      opacity: { duration: 0.4 },
      scale: { duration: 0.4 }
    },
  }),
};

export default function HanCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isAnimating, setIsAnimating] = useState(false);

  // Swipe detection refs
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const slideCount = slidesData.length;

  const nextSlide = () => {
    if (isAnimating) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slideCount);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Touch handlers for mobile swipe gestures
  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diffX = touchStartX.current - touchEndX.current;
    const threshold = 50; // swipe threshold in px

    if (diffX > threshold) {
      // Swiped Left -> go to Next slide
      nextSlide();
    } else if (diffX < -threshold) {
      // Swiped Right -> go to Prev slide
      prevSlide();
    }

    // Reset refs
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const currentSlide = slidesData[currentIndex];

  return (
    <div 
      className="w-full max-w-6xl mx-auto px-4 md:px-12 flex flex-col justify-start pt-8 md:pt-12 relative z-10"
      id="carousel-main-container"
    >
      {/* Decorative top header divider */}
      <div className="flex items-center justify-center gap-4 mb-8" id="carousel-header-decorative">
        <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent to-gold-base/50" />
        <div className="flex items-center gap-1.5 text-gold-base opacity-80">
          <Compass className="w-4 h-4 animate-spin-slow text-gold-base/75" style={{ animationDuration: "12s" }} />
          <span className="font-fangsong text-sm tracking-widest text-gold-dark">地下画廊 · 汉墓五境</span>
        </div>
        <div className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent to-gold-base/50" />
      </div>

      {/* Slide frame with classical inner shadow */}
      <div 
        className="relative overflow-hidden min-h-[550px] md:min-h-[460px] flex items-center justify-center rounded-2xl bg-brown-dark/35 border border-gold-deep/20 shadow-inner p-6 md:p-10 select-none touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        id="slide-touch-area"
      >
        <AnimatePresence 
          initial={false} 
          custom={direction}
          onExitComplete={() => setIsAnimating(false)}
        >
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            onAnimationStart={() => setIsAnimating(true)}
            className="w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center absolute px-6 md:px-10"
            id={`slide-wrapper-${currentIndex}`}
          >
            {/* 1. Top Part / Left Side on Desktop: Subtitle (小标题) & Illustration */}
            <div className="lg:col-span-5 flex flex-col gap-4" id={`slide-left-${currentIndex}`}>
              {/* Title Section (小标题) */}
              <div className="flex flex-col gap-1.5 border-b border-gold-deep/15 pb-4">
                <span className="text-xs font-mono tracking-[0.3em] text-gold-dark/70 uppercase">
                  SECTION 0{currentSlide.id}
                </span>
                <h3 className="text-2xl md:text-3xl font-fangsong text-gold-base tracking-widest gold-glow">
                  {currentSlide.title}
                </h3>
                <span className="text-xs md:text-sm text-gold-light/60 font-serif italic tracking-wider">
                  — {currentSlide.subtitle}
                </span>
              </div>

              {/* Vector Illustration */}
              <HanIllustration type={currentSlide.key} />
            </div>

            {/* 2. Right Part / Bottom Part on Mobile: Paragraph Text Content */}
            <div className="lg:col-span-7 flex flex-col justify-center" id={`slide-right-${currentIndex}`}>
              <div className="relative p-6 md:p-8 rounded-xl bg-brown-medium/20 border border-gold-dark/5 backdrop-blur-sm">
                {/* Decorative background watermarks */}
                <div className="absolute right-4 bottom-4 opacity-5 pointer-events-none select-none font-fangsong text-8xl text-gold-base writing-vertical">
                  {currentSlide.title}
                </div>

                {/* Ancient double corner brackets */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold-base/30 rounded-tl-sm" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold-base/30 rounded-br-sm" />

                {/* Text Content */}
                <p className="text-sm md:text-base leading-relaxed text-gold-light/85 tracking-wide font-serif text-justify indent-8 first-letter:text-xl first-letter:font-fangsong first-letter:text-gold-base first-letter:mr-1">
                  {currentSlide.paragraph}
                </p>
              </div>

              {/* Quick info-tag */}
              <div className="mt-4 flex items-center justify-end gap-2 text-xs text-gold-dark/50 font-serif italic">
                <span>西汉至东汉墓室文物写照</span>
                <div className="w-1.5 h-1.5 rounded-full bg-gold-dark/40" />
                <span>事死如事生</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls: Arrows and Dots */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-8" id="carousel-controls">
        {/* Left Arrow Button */}
        <div className="flex items-center gap-4 order-2 sm:order-1">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-gold-dark/30 flex items-center justify-center text-gold-base hover:bg-gold-base/15 hover:border-gold-base transition-all duration-300 backdrop-blur-sm"
            aria-label="Previous Slide"
            id="prev-slide-btn"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-gold-dark/30 flex items-center justify-center text-gold-base hover:bg-gold-base/15 hover:border-gold-base transition-all duration-300 backdrop-blur-sm"
            aria-label="Next Slide"
            id="next-slide-btn"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Dots Pagination */}
        <div className="flex items-center gap-3 order-1 sm:order-2" id="carousel-dots-pagination">
          {slidesData.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(idx)}
              className="group flex flex-col items-center focus:outline-none"
              id={`dot-btn-${slide.id}`}
            >
              {/* Slide index number above dot */}
              <span className={`text-[10px] font-mono mb-1 transition-all duration-300 ${
                idx === currentIndex ? "text-gold-base opacity-100 font-bold" : "text-gold-dark/40 opacity-0 group-hover:opacity-60"
              }`}>
                0{slide.id}
              </span>
              
              {/* Dot Shape */}
              <div className="relative w-8 h-2 flex items-center justify-center">
                <div className={`h-[2px] transition-all duration-300 ${
                  idx === currentIndex 
                    ? "w-7 bg-gradient-to-r from-gold-base to-gold-light shadow-sm" 
                    : "w-3 bg-gold-dark/30 group-hover:bg-gold-dark/60"
                }`} />
              </div>

              {/* Sub-label under dot */}
              <span className={`text-[9px] font-fangsong tracking-wider mt-1 transition-all duration-300 ${
                idx === currentIndex ? "text-gold-base opacity-100" : "text-gold-dark/30 opacity-0 group-hover:opacity-50"
              }`}>
                {slide.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
