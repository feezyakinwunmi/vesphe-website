'use client';

import { motion } from 'framer-motion';
import {
  Target,
  Check,
  ArrowRight,
} from 'lucide-react';

const goals = [
  'Make healthier choices',
  'Be more intentional with meals',
  'Explore new food options',
  'Manage dietary preferences',
];

export function Goals() {
  return (
    <section className="py-28 bg-[#0f0f0f] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f43f5e]/10 border border-[#f43f5e]/20 mb-6">
              <Target size={14} className="text-[#f43f5e]" />
              <span className="text-xs text-[#f43f5e]">
                Personalized Experience
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Your goals.
              <br />
              <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
                Your choices.
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Everyone eats differently. That's why Vesphe lets you choose
              what matters to you and uses that information to make your food
              experience more relevant.
            </p>

            <button className="flex items-center gap-2 text-sm font-medium text-white hover:text-[#f97316] transition-colors">
              Learn how it works
              <ArrowRight size={16} />
            </button>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#f97316]/10 blur-[100px] rounded-full" />

            <div className="relative bg-[#151515] border border-white/10 rounded-3xl p-7">

              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-xl bg-[#f97316]/10 flex items-center justify-center">
                  <Target
                    size={21}
                    className="text-[#f97316]"
                  />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    PERSONALIZE VESPHE
                  </p>

                  <h3 className="font-semibold">
                    What matters to you?
                  </h3>
                </div>
              </div>

              <div className="space-y-3">
                {goals.map((goal) => (
                  <div
                    key={goal}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#f97316] flex items-center justify-center">
                      <Check
                        size={14}
                        className="text-white"
                      />
                    </div>

                    <span className="text-sm">
                      {goal}
                    </span>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-[#f97316] to-[#f43f5e] text-sm font-medium">
                Save My Goals
              </button>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}