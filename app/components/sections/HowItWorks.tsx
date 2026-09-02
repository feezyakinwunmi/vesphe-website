'use client';

import { motion } from 'framer-motion';
import {
  UserRound,
  Search,
  Sparkles,
  Bike,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: UserRound,
    title: 'Set Your Goals',
    description:
      'Tell Vesphe about your food preferences and the goals you want to work toward.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Discover',
    description:
      'Explore restaurants, vendors and meals available around you.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Get Guidance',
    description:
      'Vesphe provides relevant guidance when your choices may not align with your selected goals.',
  },
  {
    number: '04',
    icon: Bike,
    title: 'Order & Enjoy',
    description:
      'Place your order, track your delivery and enjoy your meal.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex px-3 py-1.5 rounded-full bg-[#f43f5e]/10 border border-[#f43f5e]/20 mb-5">
            <span className="text-xs text-[#f43f5e]">
              Simple & Personal
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            How{' '}
            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              Vesphe
            </span>{' '}
            works
          </h2>

          <p className="text-gray-400">
            From personal goals to your doorstep in four simple steps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="relative"
              >
                <div className="p-7 rounded-2xl bg-[#151515] border border-white/10 h-full">

                  <div className="flex items-center justify-between mb-8">
                    <span className="text-5xl font-bold text-white/[0.06]">
                      {step.number}
                    </span>

                    <div className="w-11 h-11 rounded-xl bg-[#f97316]/10 flex items-center justify-center">
                      <Icon
                        size={21}
                        className="text-[#f97316]"
                      />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    {step.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>

                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-[#f97316]/40 to-transparent" />
                )}
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}