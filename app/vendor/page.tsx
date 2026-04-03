'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  DollarSign, Wallet, Users, TrendingUp, Clock, CheckCircle, 
  Truck, Bell, Award, LayoutDashboard, BarChart3, Shield,
  Zap, Package, CreditCard, Star, Headphones, RefreshCw
} from 'lucide-react';

export default function VendorPage() {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Only 10% Commission',
      description: 'Keep 90% of your earnings with our low commission rate.',
      color: '#f97316',
      badge: 'Best Deal'
    },
    {
      icon: Wallet,
      title: 'Instant Withdrawals',
      description: 'Get paid directly to your bank account with no delays.',
      color: '#f43f5e',
      badge: 'Fast Payout'
    },
    {
      icon: Users,
      title: 'Reach More Customers',
      description: 'Access thousands of active users looking for your food.',
      color: '#f97316',
      badge: 'Growing Network'
    },
    {
      icon: TrendingUp,
      title: 'Boost Your Revenue',
      description: 'Many vendors report significant sales growth after joining.',
      color: '#f43f5e',
      badge: '+150% Growth'
    }
  ];

  const howItWorks = [
    {
      icon: Bell,
      title: 'Receive Order',
      description: 'Instant notification when a customer orders from you',
      step: '01',
      color: '#f97316'
    },
    {
      icon: CheckCircle,
      title: 'Accept Order',
      description: 'Review details and accept within 60 seconds',
      step: '02',
      color: '#f43f5e'
    },
    {
      icon: Clock,
      title: 'Prepare Food',
      description: 'Mark as "Preparing" then "Ready" when done',
      step: '03',
      color: '#f97316'
    },
    {
      icon: Truck,
      title: 'Rider Pickup',
      description: 'Assigned rider comes to collect the order',
      step: '04',
      color: '#f43f5e'
    },
    {
      icon: Award,
      title: 'Get Paid',
      description: 'Instant payment after successful delivery',
      step: '05',
      color: '#f97316'
    }
  ];

  const features = [
    { icon: LayoutDashboard, title: 'Vendor Dashboard', description: 'Manage orders from your phone' },
    { icon: BarChart3, title: 'Sales Analytics', description: 'Track performance and insights' },
    { icon: Shield, title: 'Secure Payments', description: 'Protected transactions' },
    { icon: Zap, title: 'Real-time Updates', description: 'Live order notifications' },
    { icon: Package, title: 'Inventory Tools', description: 'Easy stock management' },
    { icon: CreditCard, title: 'Daily Payouts', description: 'Get paid every day' },
    { icon: Headphones, title: '24/7 Support', description: 'Dedicated help when you need it' },
    { icon: RefreshCw, title: 'Simple Returns', description: 'Hassle-free process' }
  ];

  const stats = [
    { value: '500+', label: 'Active Vendors', icon: Store },
    { value: '50K+', label: 'Monthly Orders', icon: Receipt },
    { value: '4.8', label: 'Average Rating', icon: Star },
    { value: '98%', label: 'Satisfaction', icon: Award }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-64 h-64 bg-[#f97316]/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#f43f5e]/20 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 mb-6"
            >
              <span className="text-[#f97316] text-xs font-medium">PARTNER WITH US</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold leading-tight mb-6"
            >
              Grow Your Business
              <br />
              <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
                With Vesphe
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg max-w-xl mx-auto mb-8"
            >
              Join Nigeria’s fastest-growing delivery platform and reach more customers every day.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/vendor">
                <button className="px-8 py-3 bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-2xl font-semibold text-sm hover:scale-105 transition-all w-full sm:w-auto">
                  Become a Vendor
                </button>
              </Link>
              <button className="px-8 py-3 bg-white/10 border border-white/20 rounded-2xl font-semibold text-sm hover:bg-white/15 transition-all w-full sm:w-auto">
                Schedule a Demo
              </button>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#1a1a1a] rounded-2xl p-6 text-center border border-white/5"
                  >
                    <div className="w-9 h-9 mx-auto mb-3 rounded-xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center">
                      <IconComponent size={20} color="#f97316" />
                    </div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-3">Why Vendors Choose Vesphe</h2>
              <p className="text-gray-400">Real benefits that help your business grow</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 hover:border-[#f97316]/30 transition-all relative"
                  >
                    {benefit.badge && (
                      <div className="absolute -top-3 -right-3 px-3 py-1 text-[10px] font-bold bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-lg text-white">
                        {benefit.badge}
                      </div>
                    )}
                    <div className="w-11 h-11 mb-5 rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center">
                      <IconComponent size={24} color={benefit.color} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-[#0f0f0f]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-3">How It Works</h2>
              <p className="text-gray-400">From order to payment in 5 simple steps</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {howItWorks.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 h-full"
                  >
                    <div className="text-[#f97316]/30 text-3xl font-bold mb-4">{step.step}</div>
                    <div className="w-10 h-10 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center">
                      <IconComponent size={22} color={step.color} />
                    </div>
                    <h4 className="font-semibold text-base mb-2 text-center">{step.title}</h4>
                    <p className="text-gray-400 text-xs text-center leading-relaxed">{step.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features + Image */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#f43f5e]/10 border border-[#f43f5e]/20">
                  <span className="text-[#f43f5e] text-xs font-medium">POWERFUL TOOLS</span>
                </div>
                <h3 className="text-3xl font-bold">Everything you need to run your business</h3>
                <p className="text-gray-400">Powerful dashboard designed specifically for restaurant owners</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {features.map((feature, index) => {
                    const IconComponent = feature.icon;
                    return (
                      <div key={index} className="flex gap-4">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <IconComponent size={18} color="#f97316" />
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">{feature.title}</h4>
                          <p className="text-gray-500 text-xs mt-1">{feature.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative">
                <Image
                  src="/phone.png" 
                  alt="Vendor Dashboard"
                  width={520}
                  height={520}
                  className="rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-3xl p-10 md:p-12 text-center relative overflow-hidden"
            >
              <div className="relative">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  Ready to grow with Vesphe?
                </h3>
                <p className="text-white/90 mb-8 text-base">
                  Join hundreds of restaurants already increasing their revenue
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-8 py-3.5 bg-white text-[#f97316] rounded-2xl font-semibold hover:scale-105 transition-all text-sm">
                    Become a Vendor Now
                  </button>
                  <button className="px-8 py-3.5 border border-white/30 text-white rounded-2xl font-semibold hover:bg-white/10 transition-all text-sm">
                    Talk to Our Team
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}

// Store Icon (for stats)
function Store(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function Receipt(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1" />
      <path d="M16 8h-8" />
      <path d="M16 12h-8" />
    </svg>
  );
}