'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Zap, Shield, Heart, Award, Truck, Users } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      
      {/* Hero Section - Balanced Size */}
      <section className="relative py-28 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f97316]/10 via-[#f43f5e]/10 to-transparent" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 bg-white/10 px-6 py-2.5 rounded-full mb-6"
          >
            <span className="text-[#f97316] text-xl">🐝</span>
            <span className="font-medium tracking-widest text-sm">OUR STORY</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Delivering Happiness,<br className="hidden md:block" />
            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              One Order at a Time
            </span>
          </h1>

          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            We are building the fastest and most reliable delivery platform for local businesses across Nigeria.
          </p>
        </div>
      </section>

      {/* Visual Story Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-[#f97316] uppercase tracking-widest text-sm font-medium">Born in Lagos</div>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                From frustration to solution
              </h2>
              <div className="text-gray-400 text-[17px] leading-relaxed space-y-4">
                <p>
                  Vesphe started in the busy streets of Lagos when we experienced firsthand how difficult 
                  it was for local vendors to get their products to customers quickly and reliably.
                </p>
                <p>
                  Today, we connect restaurants, markets, pharmacies, and shops with thousands of happy customers 
                  every day with the promise of speed, trust, and support.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative rounded-3xl overflow-hidden aspect-video lg:aspect-square"
            >
              <Image
                src="/phone.png"
                alt="Vesphe Delivery in Lagos"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-sm opacity-75">Lagos, Nigeria</p>
                <p className="text-2xl font-semibold">Our Home Base</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-[#1a1a1a] rounded-3xl p-10">
              <div className="text-[#f97316] text-sm font-semibold mb-4">OUR MISSION</div>
              <h3 className="text-3xl font-bold mb-6">Making local commerce faster and easier</h3>
              <p className="text-gray-400 text-[17px] leading-relaxed">
                We exist to help small and medium businesses thrive by giving them access to fast, 
                affordable, and reliable delivery without the stress.
              </p>
            </div>

            <div className="bg-[#1a1a1a] rounded-3xl p-10">
              <div className="text-[#f43f5e] text-sm font-semibold mb-4">OUR VISION</div>
              <h3 className="text-3xl font-bold mb-6">Nigeria’s most loved delivery platform</h3>
              <p className="text-gray-400 text-[17px] leading-relaxed">
                We dream of a Nigeria where no one waits too long for food, medicine, groceries, 
                or any essential item. Fast delivery should be normal, not a luxury.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values - More Visual */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">What We Stand For</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                icon: Zap, 
                color: "#f97316", 
                title: "Lightning Speed", 
                desc: "30 minutes delivery is our benchmark" 
              },
              { 
                icon: Shield, 
                color: "#f43f5e", 
                title: "Trust & Safety", 
                desc: "Secure payments and real-time tracking" 
              },
              { 
                icon: Heart, 
                color: "#f97316", 
                title: "Community First", 
                desc: "Supporting local vendors and riders" 
              },
              { 
                icon: Award, 
                color: "#f43f5e", 
                title: "Excellence", 
                desc: "Obsessed with great experience" 
              }
            ].map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-[#1a1a1a] rounded-3xl p-8 hover:scale-105 transition-all duration-300 border border-white/5 hover:border-white/10"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon size={32} color={value.color} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats with Visuals */}
      <section className="py-20 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Active Vendors", icon: Truck },
              { number: "50K+", label: "Orders Delivered", icon: Users },
              { number: "300+", label: "Happy Riders", icon: Award },
              { number: "4.9", label: "Average Rating", icon: Heart }
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-4"
                >
                  <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center">
                      <Icon size={34} color="#f97316" />
                    </div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-gray-400 mt-1">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to be part of the movement?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-md mx-auto">
            Whether you're a vendor, rider, or customer  there's a place for you at Vesphe.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/vendor" className="px-10 py-4 bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-2xl font-semibold hover:scale-105 transition-all">
              Become a Vendor
            </a>
            <a href="/riders" className="px-10 py-4 border border-white/30 rounded-2xl font-semibold hover:bg-white/10 transition-all">
              Become a Rider
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}