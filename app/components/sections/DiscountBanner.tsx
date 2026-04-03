'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Gift, Zap, Smartphone } from 'lucide-react';

export function DiscountBanner() {
  return (
    <section className="py-4 px-4 relative overflow-visible">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-3xl overflow-visible"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 overflow-hidden rounded-3xl">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>

          {/* Animated Bees Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                initial={{ 
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                  y: Math.random() * 500,
                  opacity: 0
                }}
                animate={{ 
                  y: [null, -50, -100],
                  opacity: [0, 0.3, 0],
                  x: [null, (Math.random() - 0.5) * 200]
                }}
                transition={{ 
                  duration: 4 + Math.random() * 3,
                  repeat: Infinity,
                  delay: i * 0.5
                }}
              >
                🐝
              </motion.div>
            ))}
          </div>

          <div className="relative p-6 md:p-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              {/* Left Content */}
              <div className="flex-1 text-center lg:text-left z-10">
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm mb-3"
                >
                  <Zap size={14} className="text-white" />
                  <span className="text-white text-xs font-bold">WELCOME OFFER</span>
                </motion.div>

                <motion.h3
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-2xl md:text-3xl font-bold text-white mb-2"
                >
                  First Time on Vesphe?
                </motion.h3>

                <motion.p
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="text-white/90 text-base mb-1"
                >
                  Get <span className="font-bold text-xl">10% OFF</span> your first order
                </motion.p>

                <motion.p
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="text-white/80 text-xs mb-4"
                >
                  Plus <span className="font-semibold">FREE delivery</span> on orders above ₦10,000
                </motion.p>

                {/* Terms */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  viewport={{ once: true }}
                  className="text-white/50 text-[10px] mt-2"
                >
                  *Valid for first-time users. Minimum order ₦10,000 for free delivery.
                </motion.p>
              </div>

              {/* Right Side - Your Image with Gift Box */}
              <div className="flex-1 relative flex justify-center items-center min-h-[250px]">
                {/* Gift Box Shooting Out */}
                <motion.div
                  initial={{ y: 100, scale: 0, rotate: -10 }}
                  whileInView={{ y: 0, scale: 1, rotate: 0 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.3
                  }}
                  className="absolute -top-20 -right-4 z-20"
                >
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                    className="relative"
                  >
                    <div className="relative">
                      {/* Gift Box */}
                      <div className="w-16 h-16 bg-gradient-to-br from-[#f97316] to-[#f43f5e] rounded-xl shadow-2xl flex items-center justify-center relative">
                        <Gift size={28} className="text-white" />
                        {/* Ribbon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-1 h-full bg-white/30" />
                          <div className="w-full h-1 bg-white/30" />
                        </div>
                      </div>
                      {/* Sparkles */}
                      <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute -top-2 -right-2 text-yellow-300 text-sm"
                      >
                        ✨
                      </motion.div>
                      <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                        className="absolute -bottom-1 -left-2 text-yellow-300 text-xs"
                      >
                        ✨
                      </motion.div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Your Image - Popping out with negative margin */}
                <motion.div
                  initial={{ x: 50, scale: 0.8, opacity: 0 }}
                  whileInView={{ x: 0, scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
                  viewport={{ once: true }}
                  className="relative w-full max-w-sm lg:-mt-40 -mb-8"
                >
                  <Image
                    src="/disc.png"
                    alt="Vesphe Discount Offer"
                    width={350}
                    height={350}
                    className="w-full h-auto object-contain drop-shadow-2xl"
                    priority
                  />

                  {/* Delivery Bee Animation */}
                  <motion.div
                    animate={{ 
                      x: [0, 20, 40, 20, 0],
                      y: [0, -15, 0, -5, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                    className="absolute -bottom-8 -right-8 text-3xl z-10"
                  >
                    🐝
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-tr-full" />
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-bl-full" />
        </motion.div>
      </div>
    </section>
  );
}