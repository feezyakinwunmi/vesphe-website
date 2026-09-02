'use client';

import { motion } from 'framer-motion';
import {
  Target,
  ShieldCheck,
  Sparkles,
  ChevronRight,
} from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Set Your Goals',
    description:
      'Tell Vesphe what matters to you. Your experience can adapt around the goals and preferences you choose.',
  },
  {
    icon: ShieldCheck,
    title: 'Get Relevant Alerts',
    description:
      'When a meal may not align with one of your selected goals, Vesphe can give you a helpful heads-up before you order.',
  },
  {
    icon: Sparkles,
    title: 'Discover Better Options',
    description:
      'Explore alternatives and recommendations that can help you make more informed food choices.',
  },
];

export function HealthGuidance() {
  return (
    <section className="relative py-28 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#f97316]/10 blur-[130px] rounded-full" />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-[#f43f5e]/10 blur-[130px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 mb-6">
            <Sparkles size={14} className="text-[#f97316]" />
            <span className="text-xs text-[#f97316] font-medium">
              Vesphe Health Guidance
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Your food should know
            <br />
            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              your goals.
            </span>
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            Vesphe goes beyond getting food to your door. Set your personal
            goals and preferences, then get relevant guidance to help you make
            more informed decisions about what you eat.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* PRODUCT MOCKUP */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#f97316]/10 to-[#f43f5e]/10 blur-3xl rounded-full" />

            <div className="relative max-w-md mx-auto bg-[#151515] border border-white/10 rounded-3xl p-6 shadow-2xl">

              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-xs text-gray-500 mb-1">
                    YOUR GOALS
                  </p>

                  <h3 className="text-xl font-semibold">
                    Eat with intention
                  </h3>
                </div>

                <div className="w-10 h-10 rounded-xl bg-[#f97316]/10 flex items-center justify-center">
                  <Target
                    size={20}
                    className="text-[#f97316]"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-400">
                    Selected goal
                  </span>

                  <span className="text-xs px-2 py-1 rounded-full bg-[#f97316]/10 text-[#f97316]">
                    Active
                  </span>
                </div>

                <p className="text-lg font-medium">
                  Make healthier choices
                </p>
              </div>

              <div className="rounded-2xl border border-[#f97316]/20 bg-[#f97316]/5 p-4">

                <div className="flex gap-3">
                  <div className="w-9 h-9 shrink-0 rounded-lg bg-[#f97316]/10 flex items-center justify-center">
                    <ShieldCheck
                      size={18}
                      className="text-[#f97316]"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-1">
                      Before you order
                    </p>

                    <p className="text-xs text-gray-400 leading-relaxed">
                      This meal may not align with one of your selected goals.
                      Review the guidance before continuing.
                    </p>
                  </div>
                </div>

                <button className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#f97316] to-[#f43f5e] text-sm font-medium">
                  View Guidance
                  <ChevronRight size={16} />
                </button>
              </div>

              <p className="text-[11px] text-gray-600 text-center mt-5">
                You always make the final choice.
              </p>
            </div>
          </motion.div>

          {/* FEATURES */}
          <div className="space-y-9">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="flex gap-5"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
                    <Icon
                      size={22}
                      className="text-[#f97316]"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {feature.title}
                    </h3>

                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}