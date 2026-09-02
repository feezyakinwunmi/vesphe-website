'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Search, Clock, MapPin, CreditCard, Truck, 
  User, Phone, MessageCircle 
} from 'lucide-react';

export default function HelpCenter() {
  const faqs = [
    {
      q: "How long does delivery take?",
      a: "Most orders are delivered within 30-45 minutes depending on your location and traffic."
    },
    {
      q: "How do I track my order?",
      a: "Once your order is picked up, you can track it live in the app under 'My Orders'."
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept Card payments, Bank Transfer, Cash on Delivery, and Wallet balance."
    },
    {
      q: "Can I cancel my order?",
      a: "You can cancel your order within 5 minutes of placing it. After that, cancellation may not be possible."
    },
    {
      q: "How do I become a rider?",
      a: "Click on 'Become a Rider' and apply via WhatsApp. Our team will review and create your account."
    },
    {
      q: "Do you deliver outside Lagos?",
      a: "Currently we operate mainly in Lagos. We plan to expand to other major cities soon."
    }
  ];

  const categories = [
    { icon: Truck, title: "Orders & Delivery", count: "12 articles" },
    { icon: CreditCard, title: "Payments & Refunds", count: "8 articles" },
    { icon: User, title: "Account & Profile", count: "6 articles" },
    { icon: Phone, title: "Contact Support", count: "Always available" }
  ];

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen py-30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">How can we help you?</h1>
          <p className="text-gray-400 text-lg">Search our help center or browse topics below</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-16">
          <div className="absolute left-5 top-4 text-gray-400">
            <Search size={22} />
          </div>
          <input
            type="text"
            placeholder="Search for help (e.g. track order, refund, cancel...)"
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder-gray-500 focus:outline-none focus:border-[#f97316]"
          />
        </div>

        {/* Categories */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Browse Topics</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="bg-[#1a1a1a] rounded-2xl p-6 flex items-start gap-5 border border-white/5 hover:border-[#f97316]/30 transition-all cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={28} color="#f97316" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{cat.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">{cat.count}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Popular Questions */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-[#1a1a1a] rounded-2xl p-6 border border-white/5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-medium text-[17px]">{faq.q}</span>
                  <span className="text-[#f97316] group-open:rotate-180 transition-transform">↓</span>
                </summary>
                <p className="mt-4 text-gray-400 text-[15px] leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Still Need Help */}
        <div className="mt-20 text-center bg-[#1a1a1a] rounded-3xl p-12">
          <MessageCircle size={48} className="mx-auto mb-6 text-[#f97316]" />
          <h3 className="text-2xl font-semibold mb-3">Still need help?</h3>
          <p className="text-gray-400 mb-8">Our support team is ready to assist you</p>
          
          <a 
            href="https://wa.me/+2348122658435"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#f97316] to-[#f43f5e] px-10 py-4 rounded-2xl font-semibold hover:scale-105 transition-all"
          >
            Chat with Support on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}