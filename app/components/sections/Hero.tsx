'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-30">
      {/* Animated Background Elements - Removed green, focused on orange/pink */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#f97316]/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#f43f5e]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#f97316]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6"
            >
              <span className="w-2 h-2 bg-[#f97316] rounded-full mr-2 animate-pulse" />
              <span className="text-xs text-gray-300">Now Available in Lagos</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
                Order Food
              </span>
              <br />
              <span className="text-white">From Your Favorite</span>
              <br />
              <span className="bg-gradient-to-r from-[#f43f5e] to-[#f97316] bg-clip-text text-transparent">
                 Vendors
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-400 text-base max-w-lg mb-8"
            >
              Discover the best local restaurants and vendors in your area. 
              Fast delivery, secure payments, and exclusive deals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="px-6 py-3 bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-lg font-medium text-white hover:opacity-90 transition-all hover:scale-105">
                Order Now
              </button>
              <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg font-medium hover:bg-white/10 transition-all">
              <a 
              href="/vendor"
              >            
                Become a Vendor
              </a>  
              </button>
            </motion.div>
          </div>

          {/* Right Side - Single Image with Text Behind Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            {/* Text Behind Image - Now orange/pink gradient */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
              <span className="text-[120px] sm:text-[180px] lg:text-[220px] font-black whitespace-nowrap bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
                VESPHE
              </span>
            </div>

            {/* Single Image */}
            <div className="relative z-10">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden"
              >
                <Image
                  src="/phone.PNG"
                  alt="Delicious food"
                  width={600}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            </div>

            {/* Floating Elements - Only orange now, removed green */}
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-[#f97316]/20 rounded-full blur-xl animate-bounce" />
            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-[#f43f5e]/15 rounded-full blur-xl animate-bounce delay-700" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}