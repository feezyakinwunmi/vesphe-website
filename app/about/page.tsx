'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  Zap,
  Shield,
  Heart,
  Award,
  Brain,
  Utensils,
  Target,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const values = [
  {
    icon: Zap,
    color: '#f97316',
    title: 'Speed',
    desc: 'We believe getting your food should be simple, fast, and reliable.',
  },
  {
    icon: Shield,
    color: '#f43f5e',
    title: 'Trust',
    desc: 'From secure payments to reliable vendors, we build with trust at the center.',
  },
  {
    icon: Heart,
    color: '#f97316',
    title: 'People First',
    desc: 'Customers, vendors, riders and communities are at the heart of what we build.',
  },
  {
    icon: Award,
    color: '#f43f5e',
    title: 'Excellence',
    desc: 'We continuously improve the experience instead of settling for average.',
  },
];

const team = [
  {
    name: 'Akinwunmi Femi',
    role: 'C0-Founder & CTO',
    image: '/founder.jpeg',
    bio: 'Technology entrepreneur focused on building practical solutions that improve everyday experiences.',
  },
  {
    name: 'Ogungbesan Covenant',
    role: 'Co-Founder & COO',
    image: '/founder2.jpeg',
    bio: 'Focused on operations, growth and building the infrastructure behind the Vesphe experience.',
  },
];

export default function AboutUs() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen overflow-hidden">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#f97316]/10 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#f43f5e]/10 rounded-full blur-[150px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 mb-7"
          >
            <Sparkles size={15} className="text-[#f97316]" />
            <span className="text-xs text-gray-300 tracking-wide">
              THE VESPHE STORY
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] mb-7"
          >
            Food delivery was only
            <br />

            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              the beginning.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
          >
            Vesphe is building a smarter way to discover, order and enjoy
            food — combining convenient delivery with personalized health guidance
            around the choices you make.
          </motion.p>
        </div>
      </section>


      {/* =========================================================
          OUR STORY
      ========================================================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-[#f97316]" />
                <span className="text-[#f97316] text-sm uppercase tracking-[0.2em] font-medium">
                  Our Story
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-7">
                We saw a problem
                <br />
                <span className="text-gray-500">
                  worth solving.
                </span>
              </h2>

              <div className="space-y-5 text-gray-400 text-[17px] leading-relaxed">
                <p>
                  Vesphe started with a simple observation: ordering food
                  should be easy, but the experience can often be fragmented.
                </p>

                <p>
                  You find something you want, place an order, wait for it,
                  and that's it. There is very little consideration for
                  what the food means for your individual preferences,
                  goals or dietary needs.
                </p>

                <p>
                  We wanted to build something different.
                </p>

                <p>
                  Vesphe brings food discovery, delivery and personalized
                  guidance into one experience — helping people not only
                  get the food they want, but make more informed choices
                  along the way.
                </p>
              </div>
            </motion.div>


            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="absolute -inset-5 bg-gradient-to-br from-[#f97316]/10 to-[#f43f5e]/10 rounded-[40px] blur-2xl" />

              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-white/10 bg-[#151515]">
                <Image
                  src="/phone.PNG"
                  alt="Vesphe"
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute bottom-7 left-7 right-7">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
                    <span className="text-xs text-gray-300">
                      Built in Nigeria
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold">
                    Starting local.
                    <br />
                    Thinking much bigger.
                  </h3>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* =========================================================
          WHAT WE ARE BUILDING
      ========================================================= */}
      <section className="py-24 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-[#f97316] text-sm uppercase tracking-[0.2em] font-medium mb-4">
              More Than Delivery
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              We are building a
              <br />
              <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
                smarter food experience.
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed">
              Vesphe connects the convenience of food delivery with
              technology that helps people make choices that better
              fit their individual goals.
            </p>
          </div>


          <div className="grid md:grid-cols-3 gap-6">

            {/* Delivery */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group bg-[#151515] border border-white/10 rounded-3xl p-8 hover:border-[#f97316]/30 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#f97316]/10 flex items-center justify-center mb-7">
                <Utensils
                  size={26}
                  className="text-[#f97316]"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                Food Delivery
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Discover food from local vendors and get what you want
                delivered conveniently to your door.
              </p>
            </motion.div>


            {/* Guidance */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group bg-[#151515] border border-white/10 rounded-3xl p-8 hover:border-[#f43f5e]/30 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#f43f5e]/10 flex items-center justify-center mb-7">
                <Brain
                  size={26}
                  className="text-[#f43f5e]"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                Personalized Guidance
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Set your personal food and health goals and receive
                relevant guidance when your choices may conflict with them.
              </p>
            </motion.div>


            {/* Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group bg-[#151515] border border-white/10 rounded-3xl p-8 hover:border-[#f97316]/30 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#f97316]/10 flex items-center justify-center mb-7">
                <Target
                  size={26}
                  className="text-[#f97316]"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                Smarter Choices
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Receive recommendations designed around your preferences,
                goals and the way you choose to eat.
              </p>
            </motion.div>

          </div>
        </div>
      </section>


      {/* =========================================================
          TEAM / FOUNDERS
      ========================================================= */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="text-[#f97316] text-sm uppercase tracking-[0.2em] font-medium mb-4">
              The People Behind Vesphe
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              Built by people who
              <br />
              <span className="text-gray-500">
                believe it can be better.
              </span>
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Vesphe is being built by a team passionate about technology,
              food, local businesses and creating better everyday experiences.
            </p>
          </div>


          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="group"
              >
                <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-[#151515] border border-white/10 mb-6">

                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                  <div className="absolute bottom-6 left-6">
                    <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 mb-3">
                      <span className="text-xs text-gray-200">
                        {member.role}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold">
                      {member.name}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-400 leading-relaxed px-1">
                  {member.bio}
                </p>
              </motion.div>
            ))}

          </div>


          {/* Team statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 max-w-3xl mx-auto text-center"
          >
            <div className="h-px bg-white/10 mb-10" />

            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              “We are not trying to build another food delivery app.
              We are building an experience that understands that
              <span className="text-white font-medium">
                {' '}what you eat matters.
              </span>
              ”
            </p>
          </motion.div>

        </div>
      </section>


      {/* =========================================================
          MISSION & VISION
      ========================================================= */}
      <section className="py-24 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid md:grid-cols-2 gap-6">

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#151515] rounded-3xl p-9 md:p-12 border border-white/5"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#f97316]/10 rounded-full blur-[80px]" />

              <div className="relative">
                <div className="text-[#f97316] text-sm font-semibold tracking-[0.2em] mb-5">
                  OUR MISSION
                </div>

                <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  Make food delivery more useful, not just faster.
                </h3>

                <p className="text-gray-400 text-[17px] leading-relaxed">
                  We want to make it easier for people to discover food,
                  support local vendors and make more informed choices
                  through technology that works around their individual needs.
                </p>
              </div>
            </motion.div>


            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#151515] rounded-3xl p-9 md:p-12 border border-white/5"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#f43f5e]/10 rounded-full blur-[80px]" />

              <div className="relative">
                <div className="text-[#f43f5e] text-sm font-semibold tracking-[0.2em] mb-5">
                  OUR VISION
                </div>

                <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  A world where food technology works for the individual.
                </h3>

                <p className="text-gray-400 text-[17px] leading-relaxed">
                  Our ambition goes beyond delivery. We envision a future
                  where technology can help people understand their choices,
                  discover better options and enjoy food without compromising
                  convenience.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* =========================================================
          VALUES
      ========================================================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-14">
            <div className="text-[#f97316] text-sm uppercase tracking-[0.2em] font-medium mb-4">
              Our Principles
            </div>

            <h2 className="text-4xl md:text-5xl font-bold">
              What we stand for.
            </h2>
          </div>


          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="bg-[#151515] rounded-3xl p-7 border border-white/5 hover:border-white/10 transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                    style={{
                      backgroundColor: `${value.color}15`,
                    }}
                  >
                    <Icon
                      size={24}
                      style={{
                        color: value.color,
                      }}
                    />
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    {value.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {value.desc}
                  </p>
                </motion.div>
              );
            })}

          </div>
        </div>
      </section>


      {/* =========================================================
          CTA
      ========================================================= */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f97316]/10 via-[#f43f5e]/10 to-transparent" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">

          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#f97316] to-[#f43f5e] flex items-center justify-center mx-auto mb-7">
            <Sparkles size={25} />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            The future of food
            <br />
            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              starts here.
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-9">
            Whether you're ordering your next meal, growing your food
            business or joining our network of riders, there's a place
            for you at Vesphe.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <a
              href="/vendor"
              className="group flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#f97316] to-[#f43f5e] font-medium hover:opacity-90 transition-all"
            >
              Become a Vendor

              <ArrowRight
                size={17}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>

            <a
              href="/riders"
              className="flex items-center justify-center px-7 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] transition-all"
            >
              Become a Rider
            </a>

          </div>

        </div>
      </section>

    </main>
  );
}