'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const heroSlides = [
  {
    image: '/phone.PNG',
    alt: 'Vesphe food delivery',
  },
  {
    image: '/phone2.png',
    alt: 'Vesphe personalized health guidance',
  },
  {
    image: '/phone3.png',
    alt: 'Vesphe food recommendations',
  },
  {
    image: '/phone4.png',
    alt: 'Vesphe order tracking',
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a] pt-24">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-0 w-80 h-80 bg-[#f97316]/10 rounded-full blur-[120px]" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#f43f5e]/10 rounded-full blur-[140px]" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#f97316]/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 mb-7"
            >
              <Sparkles
                size={14}
                className="text-[#f97316]"
              />

              <span className="text-xs text-gray-300">
                Food delivery, made smarter
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-5xl font-bold tracking-tight leading-[1.05] mb-7"
            >
              Food Delivery,
              <br />

              <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
                With a Smarter Side.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.2,
              }}
              className="text-gray-400 text-lg leading-relaxed max-w-xl mb-9"
            >
              Order from your favorite vendors while Vesphe
              helps you make more informed choices based on your
              personal food and health goals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3,
              }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="group flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#f97316] to-[#f43f5e] font-medium text-white hover:opacity-90 transition-all">
                Explore Food

                <ArrowRight
                  size={17}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

              <a
                href="#how-it-works"
                className="flex items-center justify-center px-6 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white hover:bg-white/[0.07] transition-all"
              >
                How Vesphe Works
              </a>
            </motion.div>
          </div>

          {/* RIGHT */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
            className="relative"
          >
            {/* Background VESPHE text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[120px] sm:text-[170px] lg:text-[210px] font-black opacity-[0.04]">
                VESPHE
              </span>
            </div>

            {/* IMAGE SLIDER */}
            <div className="relative z-10 w-full aspect-square">
              <AnimatePresence mode="sync">
                <motion.div
                  key={heroSlides[currentSlide].image}
                  initial={{
                    opacity: 0,
                    scale: 0.985,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 1.015,
                  }}
                  transition={{
                    opacity: {
                      duration: 1.1,
                      ease: 'easeInOut',
                    },
                    scale: {
                      duration: 1.4,
                      ease: 'easeOut',
                    },
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={heroSlides[currentSlide].image}
                    alt={heroSlides[currentSlide].alt}
                    fill
                    priority={currentSlide === 0}
                    className="object-contain"
                    sizes="(max-width: 1024px) 90vw, 600px"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Floating Guidance Card */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute left-0 bottom-12 sm:left-4 bg-[#151515]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#f97316]/10 flex items-center justify-center">
                  <Sparkles
                    size={19}
                    className="text-[#f97316]"
                  />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Vesphe Guidance
                  </p>

                  <p className="text-sm font-medium">
                    Your goals matter.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Slider indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    currentSlide === index
                      ? 'w-7 bg-[#f97316]'
                      : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            {/* Decorative glow */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#f97316]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="absolute -bottom-10 -right-5 w-40 h-40 bg-[#f43f5e]/10 rounded-full blur-3xl pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}