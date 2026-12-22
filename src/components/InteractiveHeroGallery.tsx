import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BrushStrokeUnderline } from './RaffiaLogo';

export interface HeroSlide {
  id: string;
  theme: string;
  title: string;
  image: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: '01',
    theme: 'THE MOVEMENT',
    title: 'Heritage, Creativity & Opportunity',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1280px-Raffia_Basket_Making.jpg',
    caption: 'Celebrating raffia as a symbol of African heritage, sustainable creativity, innovation and economic opportunity.',
  },
  {
    id: '02',
    theme: 'CREATIVITY',
    title: 'Fashion, Art & Performance',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Woman%27s_ceremonial_overskirt%2C_Shoowa%2C_late_19th_century%2C_raffia_palm_fiber%2C_plain_weave%2C_cut-pile_embroidery%2C_HMA.JPG',
    caption: 'Where traditional techniques meet contemporary fashion, art, design, music and performance.',
  },
  {
    id: '03',
    theme: 'THE MAKERS',
    title: 'Traditional Knowledge & Craft',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1280px-Raffia_Basket_Making.jpg',
    caption: 'Artisans, designers and creatives turn heritage into new products, fashion, art, performance and design.',
  },
  {
    id: '04',
    theme: 'THE FESTIVAL',
    title: 'The Flagship Gathering',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1280px-Raffia_Basket_Making.jpg',
    caption: 'Bringing together communities, artisans, farmers, designers, artists, young people, businesses, visitors and investors.',
  },
  {
    id: '05',
    theme: 'THE VILLAGE',
    title: 'From Palm to Craft',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Panel%2C_Bushong_people%2C_mid-20th_century%2C_raffia_palm_fiber%2C_plain_weave%2C_openwork_embroidery%2C_and_wrapping%2C_HMA.JPG',
    caption: 'Step into the world of raffia—from palm to craft.',
  },
];

interface InteractiveHeroGalleryProps {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  onExploreLegacy: () => void;
  onShopCollection: () => void;
  onGetTicket: () => void;
}

export const InteractiveHeroGallery: React.FC<InteractiveHeroGalleryProps> = ({
  days,
  hours,
  minutes,
  seconds,
  onExploreLegacy,
  onShopCollection,
  onGetTicket,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const SLIDE_DURATION = 7000;

  useEffect(() => {
    if (isHovered) return;

    const intervalStep = 50;
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIdx((current) => (current + 1) % HERO_SLIDES.length);
          return 0;
        }
        return prev + (intervalStep / SLIDE_DURATION) * 100;
      });
    }, intervalStep);

    return () => clearInterval(progressTimer);
  }, [isHovered, currentIdx]);

  const slide = HERO_SLIDES[currentIdx];

  const prevSlide = () => {
    setProgress(0);
    setCurrentIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setProgress(0);
    setCurrentIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const selectSlide = (idx: number) => {
    setProgress(0);
    setCurrentIdx(idx);
  };

  return (
    <div
      className="relative w-full min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#11100E] select-none dark-section"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Cinematic Ken Burns Animated Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{
            opacity: 1,
            scale: [1.02, 1.09],
            x: [0, -10],
          }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{
            opacity: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 8, ease: 'linear' },
            x: { duration: 8, ease: 'linear' },
          }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05]"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#11100E]/80 via-transparent to-[#11100E]" />
          <div className="absolute inset-0 bg-[#241A14]/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(17,16,14,0.85)_100%)]" />
        </motion.div>
      </AnimatePresence>

      {/* Main Event Lockup: High-Impact Typography Grounded in Imagery */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-10 py-20 sm:py-28 text-center flex flex-col items-center justify-center mt-12 sm:mt-8">
        {/* Festival identity */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mb-7 sm:mb-9 flex flex-col items-center"
        >
          <p className="mb-4 text-xs sm:text-sm font-sans font-bold tracking-[0.28em] text-[#C8A978] uppercase drop-shadow-md">
            THE FLAGSHIP CELEBRATION
          </p>
          <h1 className="text-[#F3EBDD] font-black tracking-[-0.055em] leading-[0.88] drop-shadow-2xl text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
            RAFFIA <span className="block text-[#B65332]">FESTIVAL</span>
          </h1>
        </motion.div>

        {/* Festival Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mb-9 w-full max-w-lg border border-white/20 bg-[#241A14]/85 p-4 shadow-2xl backdrop-blur-md sm:p-5"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 mb-3 text-sm font-sans tracking-[0.12em] uppercase text-[#C8A978]">
            <span className="font-bold">THE RAFFIA FESTIVAL</span>
            <strong className="font-bold text-white">29 NOVEMBER 2026</strong>
          </div>
          <div className="grid grid-cols-4 gap-2 sm:gap-3 text-center text-white">
            {[
              { value: days, label: 'DAYS' },
              { value: hours, label: 'HOURS' },
              { value: minutes, label: 'MINUTES' },
              { value: seconds, label: 'SECONDS' },
            ].map((unit) => (
              <div key={unit.label} className="border border-white/10 bg-white/5 p-2.5 sm:p-3">
                <b className="block text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-[#F3EBDD] tabular-nums leading-none">
                  {String(unit.value).padStart(2, '0')}
                </b>
                <small className="mt-2 block text-xs sm:text-sm font-sans font-bold tracking-[0.1em] uppercase text-[#C8A978]">
                  {unit.label}
                </small>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onExploreLegacy}
            className="w-full sm:w-auto button bg-[#B65332] text-white hover:bg-[#a04627] font-bold px-7 sm:px-8 py-4 text-xs sm:text-sm tracking-wider cursor-pointer shadow-xl transition-all flex items-center justify-center gap-2 group"
          >
            <span>EXPLORE THE PROJECT</span>
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onShopCollection}
            className="w-full sm:w-auto button bg-transparent border-2 border-[#F3EBDD]/60 text-[#F3EBDD] hover:bg-[#F3EBDD] hover:text-[#11100E] font-bold px-7 sm:px-8 py-4 text-xs sm:text-sm tracking-wider cursor-pointer transition-all flex items-center justify-center gap-2"
          >
            <span>RAFFIA MARKETPLACE</span>
            <ArrowUpRight size={17} />
          </button>
          <button
            onClick={onGetTicket}
            className="w-full sm:w-auto button bg-[#C8A978] text-[#11100E] hover:bg-[#F3EBDD] font-bold px-7 sm:px-8 py-4 text-xs sm:text-sm tracking-wider cursor-pointer shadow-xl transition-all flex items-center justify-center gap-2"
          >
            <span>GET YOUR TICKET</span>
            <ArrowUpRight size={17} />
          </button>
        </motion.div>
      </div>

      {/* Simple Hero Navigation */}
      <div className="absolute bottom-6 right-6 sm:right-10 z-20 flex items-center gap-2">
        <button
          onClick={prevSlide}
          className="p-3 bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border border-white/20 transition-colors cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={nextSlide}
          className="p-3 bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border border-white/20 transition-colors cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};
