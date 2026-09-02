'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const traditional = [
  'Find food',
  'Place an order',
  'Track delivery',
];

const vesphe = [
  'Discover food',
  'Set personal goals',
  'Get relevant guidance',
  'Receive personalized recommendations',
  'Order and track delivery',
];

export function WhyVesphe() {
  return (
    <section className="py-28 bg-[#0f0f0f]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Not just another
            <br />
            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              food delivery app.
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Vesphe combines food discovery, personalized guidance and
            convenient delivery into one experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">

          {/* TRADITIONAL */}
          <div className="rounded-2xl bg-[#151515] border border-white/10 p-7">
            <p className="text-sm text-gray-500 mb-6">
              TRADITIONAL DELIVERY
            </p>

            <div className="space-y-4">
              {traditional.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center">
                    <Check size={14} className="text-gray-500" />
                  </div>

                  <span className="text-gray-400">
                    {item}
                  </span>
                </div>
              ))}

              {vesphe.slice(1, 4).map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 opacity-40"
                >
                  <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center">
                    <X size={14} />
                  </div>

                  <span className="text-gray-500">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* VESPHE */}
          <div className="rounded-2xl bg-gradient-to-b from-[#f97316]/10 to-[#f43f5e]/5 border border-[#f97316]/20 p-7">

            <p className="text-sm text-[#f97316] mb-6">
              VESPHE
            </p>

            <div className="space-y-4">
              {vesphe.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="w-7 h-7 rounded-full bg-[#f97316]/10 flex items-center justify-center">
                    <Check
                      size={14}
                      className="text-[#f97316]"
                    />
                  </div>

                  <span>
                    {item}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}