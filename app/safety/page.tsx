'use client';

import { motion } from 'framer-motion';
import { Shield, CheckCircle, Users, Clock, Award, Heart } from 'lucide-react';

export default function SafetyPage() {
  const safetyFeatures = [
    {
      icon: Shield,
      title: "Verified Riders",
      description: "All riders undergo background checks and identity verification before joining our platform.",
      color: "#f97316"
    },
    {
      icon: CheckCircle,
      title: "Real-time Tracking",
      description: "Know exactly where your order is at every moment with live GPS tracking.",
      color: "#f43f5e"
    },
    {
      icon: Users,
      title: "Secure Payments",
      description: "All transactions are encrypted and protected. Multiple secure payment options available.",
      color: "#f97316"
    },
    {
      icon: Clock,
      title: "Order Insurance",
      description: "Your orders are insured against loss or damage during delivery.",
      color: "#f43f5e"
    },
    {
      icon: Award,
      title: "Safety Training",
      description: "All riders receive comprehensive safety and customer service training.",
      color: "#f97316"
    },
    {
      icon: Heart,
      title: "24/7 Support",
      description: "Our dedicated support team is always available to assist with any safety concerns.",
      color: "#f43f5e"
    }
  ];

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f97316]/10 via-[#f43f5e]/10 to-transparent" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 bg-white/10 px-6 py-3 rounded-full mb-8"
          >
            <Shield size={28} className="text-[#f97316]" />
            <span className="uppercase tracking-widest text-sm font-semibold">Safety First</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Your Safety is Our<br />
            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              Top Priority
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            At Vesphe, we go above and beyond to ensure every delivery is safe, secure, and reliable for our customers, vendors, and riders.
          </p>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-t border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-10 text-center">
            {[
              "Background Checked Riders",
              "Live GPS Tracking",
              "End-to-End Encryption",
              "Order Insurance",
              "24/7 Monitoring"
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-3 text-sm font-medium text-gray-300">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">How We Keep You Safe</h2>
            <p className="text-gray-400">Multiple layers of protection for every delivery</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safetyFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="bg-[#1a1a1a] rounded-3xl p-8 border border-white/5 hover:border-[#f97316]/30 transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon size={32} color={feature.color} />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* For Riders & Vendors */}
      <section className="py-20 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-8">Safety for Riders</h2>
              <ul className="space-y-6 text-gray-300">
                <li className="flex gap-4">
                  <CheckCircle className="text-[#f97316] mt-1" size={22} />
                  <div>Comprehensive background and criminal record checks</div>
                </li>
                <li className="flex gap-4">
                  <CheckCircle className="text-[#f97316] mt-1" size={22} />
                  <div>Vehicle and license verification</div>
                </li>
                <li className="flex gap-4">
                  <CheckCircle className="text-[#f97316] mt-1" size={22} />
                  <div>Rider safety training and guidelines</div>
                </li>
                <li className="flex gap-4">
                  <CheckCircle className="text-[#f97316] mt-1" size={22} />
                  <div>Emergency support and insurance coverage</div>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8">Safety for Vendors</h2>
              <ul className="space-y-6 text-gray-300">
                <li className="flex gap-4">
                  <CheckCircle className="text-[#f43f5e] mt-1" size={22} />
                  <div>Verified customer orders only</div>
                </li>
                <li className="flex gap-4">
                  <CheckCircle className="text-[#f43f5e] mt-1" size={22} />
                  <div>Secure payment system with instant settlements</div>
                </li>
                <li className="flex gap-4">
                  <CheckCircle className="text-[#f43f5e] mt-1" size={22} />
                  <div>Order theft protection and support</div>
                </li>
                <li className="flex gap-4">
                  <CheckCircle className="text-[#f43f5e] mt-1" size={22} />
                  <div>24/7 dedicated vendor support</div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Our Safety Commitment</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Safety is not just a feature — it's the foundation of everything we do at Vesphe. 
            We continuously invest in technology, training, and processes to ensure every interaction on our platform is safe and secure.
          </p>

          <div className="mt-12 inline-flex items-center gap-2 text-sm text-gray-400">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            Your safety is guaranteed with every order
          </div>
        </div>
      </section>
    </div>
  );
}