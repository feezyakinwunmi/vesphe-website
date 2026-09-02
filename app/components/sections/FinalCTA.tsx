'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="relative py-32 bg-[#0a0a0a] overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f97316]/10 blur-[140px] rounded-full" />

      </div>

      <div className="relative max-w-4xl mx-auto px-4 text-center">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 mb-7">

            <Sparkles
              size={14}
              className="text-[#f97316]"
            />

            <span className="text-xs text-gray-400">
              The future of food delivery
            </span>

          </div>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Eat better.
            <br />

            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              Order smarter.
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-9">
            Discover food you love, make choices that fit your goals and get
            it delivered when you need it.
          </p>

          <button className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#f97316] to-[#f43f5e] font-medium hover:opacity-90 transition-all">

            Get Started

            <ArrowRight size={18} />

          </button>

        </motion.div>

      </div>
    </section>
  );
}