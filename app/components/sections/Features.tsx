'use client';

import { motion } from 'framer-motion';
import {
  Search,
  Brain,
  Target,
  Sparkles,
  Truck,
  Store,
} from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Discover Food',
    description:
      'Find restaurants and local food vendors around you and discover meals you will love.',
  },
  {
    icon: Brain,
    title: 'Smart Guidance',
    description:
      'Get useful guidance when your selected goals are relevant to the food you are considering.',
  },
  {
    icon: Target,
    title: 'Personal Goals',
    description:
      'Choose the goals and preferences that matter to you and make your Vesphe experience more personal.',
  },
  {
    icon: Sparkles,
    title: 'Recommendations',
    description:
      'Discover food options and meal ideas that can better fit your preferences and goals.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description:
      'Order from your favorite vendors and track your delivery from the kitchen to your door.',
  },
  {
    icon: Store,
    title: 'Local Vendors',
    description:
      'Support and discover food businesses around you while enjoying convenient delivery.',
  },
];

export function Features() {
  return (
    <section className="py-28 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex px-3 py-1.5 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 mb-5">
            <span className="text-xs font-medium text-[#f97316]">
              The Vesphe Difference
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            More than{' '}
            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              delivery.
            </span>
          </h2>

          <p className="text-gray-400 text-lg">
            Everything you need to discover, understand and enjoy your food
            better.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="h-full p-7 rounded-2xl bg-[#151515] border border-white/10 hover:border-[#f97316]/30 transition-all">

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f97316]/15 to-[#f43f5e]/10 flex items-center justify-center mb-6">
                    <Icon
                      size={23}
                      className="text-[#f97316]"
                    />
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}