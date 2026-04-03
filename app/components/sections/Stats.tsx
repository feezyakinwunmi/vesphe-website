'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Smartphone, Shield, CreditCard, Clock, 
  Bell, Map, Heart, Star, Zap, Gift,
  UtensilsCrossed, ShoppingBag, Pill, Store
} from 'lucide-react';

const categories = [
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    short: "Food",
    color: "#f97316",
    description: "Order from top restaurants near you — local bukas, fast food & fine dining.",
    extra: "30 min delivery • 500+ vendors"
  },
  {
    icon: ShoppingBag,
    title: "Markets",
    short: "Groceries",
    color: "#f43f5e",
    description: "Fresh produce, meats, spices & everyday essentials from local markets.",
    extra: "Same-hour delivery available"
  },
  {
    icon: Store,
    title: "Shops",
    short: "Retail",
    color: "#f97316",
    description: "Electronics, fashion, household items & more from trusted stores.",
    extra: "Next-day delivery on select items"
  },
  {
    icon: Pill,
    title: "Pharmacy",
    short: "Health",
    color: "#f43f5e",
    description: "Medicines, supplements, personal care & wellness products.",
    extra: "Prescription delivery • Discreet packaging"
  },
  {
    icon: Map,
    title: "Local Vendors",
    short: "Vendors",
    color: "#f97316",
    description: "Support small businesses — artisans, bakers, and neighborhood favorites.",
    extra: "Direct from source"
  },
  {
    icon: Gift,
    title: "More Categories",
    short: "Everything",
    color: "#f43f5e",
    description: "Drinks, snacks, flowers, electronics & whatever you need today.",
    extra: "One app. Endless possibilities."
  }
];

export function Stats() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gradient-to-br from-[#f97316]/5 via-[#f43f5e]/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
            What's on Vesphe
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            One app for everything you need — delivered fast in Lagos and beyond.
          </p>
        </div>

        {/* Horizontal Scrollable Cards */}
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((item, index) => {
            const IconComponent = item.icon;
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                className={`
                  group flex-shrink-0 snap-center bg-[#1a1a1a] rounded-3xl border border-white/5 
                  overflow-hidden transition-all duration-500 cursor-pointer
                  ${isHovered ? 'w-96' : 'w-72'}
                `}
              >
                <div className="p-8 h-full flex flex-col">
                  {/* Icon */}
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${item.color}20, transparent)` }}
                  >
                    <IconComponent size={36} color={item.color} />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-1 transition-all">
                    {item.title}
                  </h3>
                  <p className="text-[#f97316] font-medium text-sm mb-4">{item.short}</p>

                  {/* Description - expands on hover */}
                  <div className={`transition-all duration-500 overflow-hidden ${isHovered ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-gray-400 text-[15px] leading-relaxed">
                      {item.description}
                    </p>
                    <p className="text-xs text-[#f43f5e] mt-4 font-medium">
                      {item.extra}
                    </p>
                  </div>

                  {/* Always visible short info */}
                  {!isHovered && (
                    <p className="text-gray-500 text-sm mt-auto">
                      Tap to explore →
                    </p>
                  )}

                  {/* Hover CTA */}
                  {isHovered && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-auto pt-6"
                    >
                      <button className="w-full py-3 bg-white text-black rounded-2xl font-semibold hover:bg-[#f97316] hover:text-white transition-all flex items-center justify-center gap-2">
                        Browse {item.title}
                        <span className="text-lg">→</span>
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Scroll hint */}
        <div className="text-center text-gray-500 text-sm flex items-center justify-center gap-2 mt-2">
          <div className="w-8 h-[1px] bg-gray-700" />
          Scroll horizontally to see more
          <div className="w-8 h-[1px] bg-gray-700" />
        </div>

        {/* CTA Banner (kept from original) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-3xl p-10 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="text-4xl">🐝</span>
              <span className="text-3xl font-bold text-white tracking-tight">VZZZZ...</span>
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-3">Ready to Experience Vesphe?</h3>
            <p className="text-white/90 text-lg mb-8 max-w-md mx-auto">
              Download the app and enjoy ₦1,000 off your first order
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-[#f97316] rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 text-base">
                <Smartphone size={22} />
                Download on App Store
              </button>
              <button className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-2xl font-bold hover:bg-white/30 transition-all flex items-center justify-center gap-3 text-base">
                <Smartphone size={22} />
                Get it on Google Play
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}