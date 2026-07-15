import { motion } from "motion/react";

interface IllustrationProps {
  type: string;
}

export default function HanIllustration({ type }: IllustrationProps) {
  // Common vector gradients and filters to share
  const SVGDefs = () => (
    <defs>
      {/* Shining gold gradient */}
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF1D0" />
        <stop offset="35%" stopColor="#DFBA73" />
        <stop offset="70%" stopColor="#B38F44" />
        <stop offset="100%" stopColor="#8E7037" />
      </linearGradient>

      {/* Deep lacquerware background gradient */}
      <radialGradient id="lacquerGrad" cx="50%" cy="50%" r="70%">
        <stop offset="0%" stopColor="#1E120A" />
        <stop offset="60%" stopColor="#0F0804" />
        <stop offset="100%" stopColor="#060301" />
      </radialGradient>

      {/* Jade green gradient for immortality slide */}
      <linearGradient id="jadeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2D5A43" />
        <stop offset="50%" stopColor="#1C3D2B" />
        <stop offset="100%" stopColor="#0E2317" />
      </linearGradient>

      {/* Subtle gold glow filter */}
      <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComponentTransfer in="blur" result="glow1">
          <feFuncA type="linear" slope="0.6" />
        </feComponentTransfer>
        <feMerge>
          <feMergeNode in="glow1" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );

  const getIllustration = () => {
    switch (type) {
      case "courtyard":
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-brown-dark to-brown-darkest p-4 overflow-hidden rounded-xl">
            {/* Lacquer borders on top of the image to keep the aesthetic cohesive */}
            <div className="absolute inset-2 border border-gold-base/35 rounded-lg pointer-events-none z-10" />
            <div className="absolute inset-3 border border-gold-base/10 border-dashed rounded-lg pointer-events-none z-10" />

            {/* Corner geometric guards */}
            <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-gold-base z-20" />
            <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-gold-base z-20" />
            <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-gold-base z-20" />
            <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-gold-base z-20" />

            {/* Decorative classic Han cloud (祥云) patterns overlaid in corners with low opacity */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25 z-10" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <SVGDefs />
              <path d="M 15 15 H 35 V 35 H 25 V 25 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 15 H 365 V 35 H 375 V 25 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 15 285 H 35 V 265 H 25 V 275 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 285 H 365 V 265 H 375 V 275 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              
              <path d="M 40 45 Q 60 35 70 50 T 90 45 Q 100 60 80 65 H 30 Q 20 55 40 45 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
              <path d="M 340 235 Q 360 225 370 240 T 390 235 Q 400 250 380 255 H 330 Q 320 245 340 235 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
            </svg>

            {/* The beautiful museum clay tower artifact image */}
            <img
              src="https://raw.githubusercontent.com/snowyetti666-hash/-01/main/taolou.png"
              alt="庭院深深 - 汉代陶楼"
              className="w-full h-full object-contain z-0 drop-shadow-[0_10px_15px_rgba(223,186,115,0.15)]"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Safe fallback to raw if there is any issue with cache
                (e.target as HTMLImageElement).src = "https://raw.githubusercontent.com/snowyetti666-hash/-01/main/taolou.png";
              }}
            />
          </div>
        );
      case "banquet":
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-brown-dark to-brown-darkest p-4 overflow-hidden rounded-xl">
            {/* Lacquer borders on top of the image to keep the aesthetic cohesive */}
            <div className="absolute inset-2 border border-gold-base/35 rounded-lg pointer-events-none z-10" />
            <div className="absolute inset-3 border border-gold-base/10 border-dashed rounded-lg pointer-events-none z-10" />

            {/* Corner geometric guards */}
            <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-gold-base z-20" />
            <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-gold-base z-20" />
            <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-gold-base z-20" />
            <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-gold-base z-20" />

            {/* Decorative classic Han cloud (祥云) patterns overlaid in corners with low opacity */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25 z-10" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <SVGDefs />
              <path d="M 15 15 H 35 V 35 H 25 V 25 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 15 H 365 V 35 H 375 V 25 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 15 285 H 35 V 265 H 25 V 275 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 285 H 365 V 265 H 375 V 275 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              
              <path d="M 40 45 Q 60 35 70 50 T 90 45 Q 100 60 80 65 H 30 Q 20 55 40 45 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
              <path d="M 340 235 Q 360 225 370 240 T 390 235 Q 400 250 380 255 H 330 Q 320 245 340 235 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
            </svg>

            {/* The beautiful kitchen/banquet museum brick artifact image */}
            <img
              src="https://raw.githubusercontent.com/snowyetti666-hash/-01/main/paochuyanyin.png"
              alt="庖厨宴饮 - 汉代画像砖"
              className="w-full h-full object-contain z-0 drop-shadow-[0_10px_15px_rgba(223,186,115,0.15)] animate-pulse"
              style={{ animationDuration: '6s' }}
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Safe fallback to raw if there is any issue with cache
                (e.target as HTMLImageElement).src = "https://raw.githubusercontent.com/snowyetti666-hash/-01/main/paochuyanyin.png";
              }}
            />
          </div>
        );
      case "chariot":
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-brown-dark to-brown-darkest p-4 overflow-hidden rounded-xl">
            {/* Lacquer borders on top of the image to keep the aesthetic cohesive */}
            <div className="absolute inset-2 border border-gold-base/35 rounded-lg pointer-events-none z-10" />
            <div className="absolute inset-3 border border-gold-base/10 border-dashed rounded-lg pointer-events-none z-10" />

            {/* Corner geometric guards */}
            <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-gold-base z-20" />
            <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-gold-base z-20" />
            <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-gold-base z-20" />
            <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-gold-base z-20" />

            {/* Decorative classic Han cloud (祥云) patterns overlaid in corners with low opacity */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25 z-10" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <SVGDefs />
              <path d="M 15 15 H 35 V 35 H 25 V 25 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 15 H 365 V 35 H 375 V 25 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 15 285 H 35 V 265 H 25 V 275 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 285 H 365 V 265 H 375 V 275 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              
              <path d="M 40 45 Q 60 35 70 50 T 90 45 Q 100 60 80 65 H 30 Q 20 55 40 45 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
              <path d="M 340 235 Q 360 225 370 240 T 390 235 Q 400 250 380 255 H 330 Q 320 245 340 235 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
            </svg>

            {/* The beautiful chariot travel museum relief artifact image */}
            <img
              src="https://raw.githubusercontent.com/snowyetti666-hash/-01/main/chema.png"
              alt="车马出行 - 汉代画像石"
              className="w-full h-full object-contain z-0 drop-shadow-[0_10px_15px_rgba(223,186,115,0.15)]"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Safe fallback to raw if there is any issue with cache
                (e.target as HTMLImageElement).src = "https://raw.githubusercontent.com/snowyetti666-hash/-01/main/chema.png";
              }}
            />
          </div>
        );
      case "dancer":
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-brown-dark to-brown-darkest p-4 overflow-hidden rounded-xl">
            {/* Lacquer borders on top of the image to keep the aesthetic cohesive */}
            <div className="absolute inset-2 border border-gold-base/35 rounded-lg pointer-events-none z-10" />
            <div className="absolute inset-3 border border-gold-base/10 border-dashed rounded-lg pointer-events-none z-10" />

            {/* Corner geometric guards */}
            <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-gold-base z-20" />
            <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-gold-base z-20" />
            <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-gold-base z-20" />
            <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-gold-base z-20" />

            {/* Decorative classic Han cloud (祥云) patterns overlaid in corners with low opacity */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25 z-10" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <SVGDefs />
              <path d="M 15 15 H 35 V 35 H 25 V 25 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 15 H 365 V 35 H 375 V 25 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 15 285 H 35 V 265 H 25 V 275 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 285 H 365 V 265 H 375 V 275 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              
              <path d="M 40 45 Q 60 35 70 50 T 90 45 Q 100 60 80 65 H 30 Q 20 55 40 45 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
              <path d="M 340 235 Q 360 225 370 240 T 390 235 Q 400 250 380 255 H 330 Q 320 245 340 235 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
            </svg>

            {/* The beautiful court dancer museum relic artifact image */}
            <img
              src="https://raw.githubusercontent.com/snowyetti666-hash/-01/main/yuewuyong.png"
              alt="歌舞升平 - 汉代乐舞俑"
              className="w-full h-full object-contain z-0 drop-shadow-[0_10px_15px_rgba(223,186,115,0.15)]"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Safe fallback to raw if there is any issue with cache
                (e.target as HTMLImageElement).src = "https://raw.githubusercontent.com/snowyetti666-hash/-01/main/yuewuyong.png";
              }}
            />
          </div>
        );
      case "immortality":
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-brown-dark to-brown-darkest p-4 overflow-hidden rounded-xl">
            {/* Lacquer borders on top of the image to keep the aesthetic cohesive */}
            <div className="absolute inset-2 border border-gold-base/35 rounded-lg pointer-events-none z-10" />
            <div className="absolute inset-3 border border-gold-base/10 border-dashed rounded-lg pointer-events-none z-10" />

            {/* Corner geometric guards */}
            <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-gold-base z-20" />
            <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-gold-base z-20" />
            <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-gold-base z-20" />
            <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-gold-base z-20" />

            {/* Decorative classic Han cloud (祥云) patterns overlaid in corners with low opacity */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25 z-10" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <SVGDefs />
              <path d="M 15 15 H 35 V 35 H 25 V 25 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 15 H 365 V 35 H 375 V 25 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 15 285 H 35 V 265 H 25 V 275 H 35" stroke="url(#goldGrad)" strokeWidth="0.8" />
              <path d="M 385 285 H 365 V 265 H 375 V 275 H 365" stroke="url(#goldGrad)" strokeWidth="0.8" />
              
              <path d="M 40 45 Q 60 35 70 50 T 90 45 Q 100 60 80 65 H 30 Q 20 55 40 45 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
              <path d="M 340 235 Q 360 225 370 240 T 390 235 Q 400 250 380 255 H 330 Q 320 245 340 235 Z" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.4" />
            </svg>

            {/* The beautiful silk banner museum relic artifact image */}
            <img
              src="https://raw.githubusercontent.com/snowyetti666-hash/-01/main/bohua.png"
              alt="长乐无极 - 马王堆帛画"
              className="w-full h-full object-contain z-0 drop-shadow-[0_10px_15px_rgba(223,186,115,0.15)]"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Safe fallback to raw if there is any issue with cache
                (e.target as HTMLImageElement).src = "https://raw.githubusercontent.com/snowyetti666-hash/-01/main/bohua.png";
              }}
            />
          </div>
        );
      default:
        return null;
    }
  };

  const isCourtyard = type === "courtyard";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 0 }}
      animate={
        isCourtyard
          ? { opacity: 1, scale: 1, y: [0, -8, 0] }
          : { opacity: 1, scale: 1, y: 0 }
      }
      transition={
        isCourtyard
          ? {
              opacity: { duration: 0.8 },
              scale: { duration: 0.8 },
              y: {
                repeat: Infinity,
                duration: 4.5,
                ease: "easeInOut",
              },
            }
          : { duration: 0.8 }
      }
      className="w-full aspect-[4/3] rounded-xl overflow-hidden shadow-2xl relative border border-gold-dark/20 bg-brown-darkest"
      id={`illustration-container-${type}`}
    >
      {/* Decorative metal corner guards */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold-base/60 z-10 pointer-events-none rounded-tl" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold-base/60 z-10 pointer-events-none rounded-tr" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold-base/60 z-10 pointer-events-none rounded-bl" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold-base/60 z-10 pointer-events-none rounded-br" />
      
      {/* Lacquer sheen overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold-light/5 to-transparent pointer-events-none mix-blend-overlay" />
      
      {getIllustration()}
    </motion.div>
  );
}
