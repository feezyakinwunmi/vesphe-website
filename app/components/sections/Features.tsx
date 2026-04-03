'use client';

import { motion } from 'framer-motion';
import { 
  Zap, MapPin, Calendar, Gift, Truck, Star, 
  Shield, Clock, Users, CreditCard, Package, Award 
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Speed of a Bee',
    description: 'Lightning fast delivery in 30 minutes or less. Just like a bee, we never waste time.',
    color: '#f97316',
    stat: 'VZZZZ...',
    statLabel: 'Fastest Delivery'
  },
  {
    icon: MapPin,
    title: 'Bees Near You',
    description: 'Discover local vendors in your area. Our worker bees are everywhere!',
    color: '#f43f5e',
    stat: '500+',
    statLabel: 'Local Vendors'
  },
  {
    icon: Calendar,
    title: 'Schedule Your Order',
    description: 'Order now, eat when you want. Plan your meals like a busy bee.',
    color: '#f97316',
    stat: '24/7',
    statLabel: 'Available'
  },
  {
    icon: Gift,
    title: 'First Order Treat',
    description: '10% off your first order + free delivery on ₦10,000+',
    color: '#f43f5e',
    stat: '10% OFF',
    statLabel: 'First Order'
  },
  {
    icon: Truck,
    title: 'Free Delivery',
    description: 'On all orders above ₦10,000. No hidden fees, just sweet deals.',
    color: '#f97316',
    stat: '₦10k+',
    statLabel: 'Free Shipping'
  },
  {
    icon: Star,
    title: 'Top Rated Vendors',
    description: 'Only the best restaurants with 4.5+ star ratings',
    color: '#f43f5e',
    stat: '4.8',
    statLabel: 'Avg Rating'
  }
];

export function Features() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Bee Theme */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f97316] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f97316]"></span>
            </span>
            <span className="text-[#f97316] text-xs font-medium">The Vesphe Difference</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The Speed of a{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">Bee</span>
              <div className="absolute -top-6 -right-8 text-2xl animate-bounce">🐝</div>
            </span>
          </h2>
          
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Fast, reliable, and always buzzing with great deals. VZZZZ... your food is on its way!
          </p>
        </motion.div>

        {/* Horizontal Scrolling Features - One Row */}
        <div className="relative overflow-x-auto pb-8 hide-scrollbar">
          <div className="flex gap-6 min-w-max px-4">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="w-[320px] group relative"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-[${feature.color}]/5 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative bg-[#1a1a1a] rounded-2xl p-8 border border-white/10 hover:border-[#f97316]/30 transition-all duration-300 h-[320px] flex flex-col">
                    {/* Icon with gradient circle */}
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#f97316]/20 to-[#f43f5e]/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br from-[${feature.color}]/20 to-[${feature.color}]/5 flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent size={28} color={feature.color} strokeWidth={1.5} />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                    
                    {/* Description */}
                    <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                      {feature.description}
                    </p>

                    {/* Stats Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 w-fit">
                      <span className={`text-[${feature.color}] text-sm font-bold`}>{feature.stat}</span>
                      <span className="text-gray-500 text-xs">{feature.statLabel}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bee Quote Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-[#f97316]/5 to-[#f43f5e]/5 rounded-2xl p-8 text-center border border-white/5"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="text-4xl animate-bounce">🐝</div>
              <div className="text-left">
                <p className="text-gray-300 italic">"Like a bee, we're always buzzing to deliver your food with speed and care."</p>
                <p className="text-[#f97316] text-sm mt-1">- The Vesphe Team</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span className="text-[#f97316] font-mono text-sm">VZZZZ... Delivery in progress</span>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}