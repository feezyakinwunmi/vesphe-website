'use client';

import { motion } from 'framer-motion';
import {
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const meals = [
  {
    time: '08:00 AM',
    meal: 'Breakfast',
    food: 'Light & balanced options',
    status: 'Recommended',
  },
  {
    time: '01:00 PM',
    meal: 'Lunch',
    food: 'Explore meals around you',
    status: 'Recommended',
  },
  {
    time: '07:00 PM',
    meal: 'Dinner',
    food: 'Something satisfying',
    status: 'Recommended',
  },
];

export function Recommendations() {
  return (
    <section className="py-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* TIMETABLE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="relative max-w-lg mx-auto">

              <div className="absolute inset-0 bg-gradient-to-r from-[#f97316]/10 to-[#f43f5e]/10 blur-[100px]" />

              <div className="relative bg-[#151515] border border-white/10 rounded-3xl p-6">

                <div className="flex items-center justify-between mb-7">
                  <div>
                    <p className="text-xs text-gray-500">
                      YOUR DAY
                    </p>

                    <h3 className="text-xl font-semibold">
                      Meal recommendations
                    </h3>
                  </div>

                  <Clock
                    size={20}
                    className="text-[#f97316]"
                  />
                </div>

                <div className="space-y-3">
                  {meals.map((meal) => (
                    <div
                      key={meal.time}
                      className="p-4 rounded-2xl bg-white/[0.03] border border-white/10"
                    >
                      <div className="flex items-start justify-between">

                        <div>
                          <p className="text-xs text-gray-500 mb-1">
                            {meal.time}
                          </p>

                          <p className="font-medium mb-1">
                            {meal.meal}
                          </p>

                          <p className="text-xs text-gray-500">
                            {meal.food}
                          </p>
                        </div>

                        <span className="text-[10px] px-2 py-1 rounded-full bg-[#f97316]/10 text-[#f97316]">
                          {meal.status}
                        </span>

                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 mb-6">
              <Sparkles
                size={14}
                className="text-[#f97316]"
              />

              <span className="text-xs text-[#f97316]">
                Personalized Recommendations
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Know what to eat
              <br />
              <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
                next.
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Vesphe can help turn your food choices into a more intentional
              routine by providing recommendations based on the goals and
              preferences you choose.
            </p>

            <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm hover:bg-white/[0.07] transition-all">
              Explore recommendations
              <ArrowRight size={16} />
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}