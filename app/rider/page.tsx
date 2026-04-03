'use client';

import { motion } from 'framer-motion';
import { 
  Clock, Wallet, Zap, ShieldCheck, Car, Bike, MapPin, 
  Bell, Navigation, Package, CheckCircle, ArrowRight, 
  MessageCircle
} from 'lucide-react';

const benefits = [
  {
    icon: Clock,
    title: "Flexible Hours",
    desc: "Work anytime you want — mornings, evenings, or weekends.",
    color: "#f97316"
  },
  {
    icon: Wallet,
    title: "Instant Withdrawals",
    desc: "Earned money lands in your wallet instantly. Withdraw anytime.",
    color: "#f43f5e"
  },
  {
    icon: Zap,
    title: "Good Earnings",
    desc: "Earn ₦3,000 – ₦8,000 daily depending on how many orders you take.",
    color: "#f97316"
  },
  {
    icon: ShieldCheck,
    title: "Full Support",
    desc: "Training, insurance, 24/7 support & fuel allowance on busy days.",
    color: "#f43f5e"
  }
];

const steps = [
  {
    number: "01",
    title: "Get Notified",
    desc: "New order appears instantly with location and earnings",
    icon: Bell
  },
  {
    number: "02",
    title: "Accept & Navigate",
    desc: "Tap accept and follow built-in navigation to the vendor",
    icon: Navigation
  },
  {
    number: "03",
    title: "Pick Up Order",
    desc: "Collect the already packed order from the restaurant",
    icon: Package
  },
  {
    number: "04",
    title: "Live Tracking",
    desc: "Customer can track your location in real-time",
    icon: MapPin
  },
  {
    number: "05",
    title: "Deliver & Verify",
    desc: "Hand over order and collect 4-digit delivery code",
    icon: CheckCircle
  },
  {
    number: "06",
    title: "Get Paid Instantly",
    desc: "Mark delivered — money drops into your wallet immediately",
    icon: Wallet
  }
];

export default function BecomeARider() {

    const whatsappNumber = "+2349161460898"; // ← CHANGE THIS TO YOUR ADMIN'S WHATSAPP NUMBER (with country code, no + or spaces)

const prefilledMessage = encodeURIComponent(
    `Hello, I want to apply to become a Vesphe Rider.\n\n` +
    `Full Name: \n` +
    `Phone Number: \n` +
    `Bike/Car Type: \n` +
    `City/Area in Lagos: \n` +
    `How did you hear about us?: \n\n` +
    `I confirm I have a valid rider's license and means of transportation.`
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${prefilledMessage}`;

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      
   
{/* HERO - Full Width */}
<section className="relative min-h-[85vh] flex items-center pt-20 overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-br from-[#f97316]/10 via-[#f43f5e]/10 to-transparent" />
  
  <div className="w-full px-4 sm:px-6 lg:px-8">
    <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="inline-flex items-center gap-2 bg-white/10 px-5 py-2 rounded-full text-sm font-medium">
          <span className="text-[#f97316]">🐝</span>
          NOW HIRING RIDERS IN LAGOS
        </div>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Ride with <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">Vesphe</span>
        </h1>

        <p className="text-gray-300 text-lg max-w-md">
          Flexible hours. Instant payments. Be your own boss.
        </p>

        {/* FIXED & ISOLATED WHATSAPP BUTTON */}
        <div className="">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-10 py-4.5 
                       bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-2xl font-semibold text-base 
                       hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#f97316]/40 
                       pointer-events-auto z-10 relative"
          >
            <MessageCircle size={26} />
            Apply via WhatsApp
          </a>
        </div>

        <p className="text-xs text-gray-400">
          Our admin will review and create your rider account
        </p>
      </motion.div>

      {/* Hero Visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex justify-center"
      >
        <div className="bg-[#1a1a1a] rounded-3xl p-5 shadow-2xl border border-white/10">
          <img 
            src="/rider.jpg" 
            alt="Vesphe Rider" 
            className="rounded-2xl w-full max-w-[400px]"
          />
        </div>
      </motion.div>
    </div>
  </div>

  {/* Floating Earnings Badge */}
  <motion.div
    animate={{ y: [0, -12, 0] }}
    transition={{ repeat: Infinity, duration: 3 }}
    className="absolute bottom-12 right-8 hidden lg:flex items-center gap-4 bg-[#1a1a1a] px-7 py-5 rounded-3xl border border-white/10 shadow-xl"
  >
    <Bike size={34} className="text-[#f97316]" />
    <div>
      <p className="text-xs text-gray-400">Earn up to</p>
      <p className="text-3xl font-bold text-[#f97316]">₦150,000 / month</p>
    </div>
  </motion.div>
</section>

  

      {/* BENEFITS - Full Width */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Why Riders Love Vesphe</h2>
            <p className="text-gray-400 text-lg">Freedom and real money on your own terms</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-[#1a1a1a] rounded-3xl p-8 border border-white/5 hover:border-[#f97316]/30 transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center mb-6">
                    <Icon size={28} color={benefit.color} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{benefit.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - Full Width */}
      <section className="py-16 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">How Delivering Works</h2>
            <p className="text-gray-400 text-lg">From notification to payment in minutes</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-[#1a1a1a] rounded-3xl p-8 border border-white/5 hover:border-[#f43f5e]/30 transition-all"
                >
                  <div className="flex items-start gap-6">
                    <div className="text-5xl font-bold text-[#f97316]/20 flex-shrink-0">{step.number}</div>
                    <div>
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-5">
                        <Icon size={26} color="#f97316" />
                      </div>
                      <h4 className="font-semibold text-xl mb-3">{step.title}</h4>
                      <p className="text-gray-400">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VEHICLES SECTION - Full Width */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1a1a1a] rounded-3xl p-10 md:p-16 grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <h2 className="text-3xl font-bold mb-5">
                Bring your own bike or car
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-8">
                Start delivering today with your motorcycle or car.<br />
                Our branded electric bikes and scooters launching soon.
              </p>

              <div className="flex items-center gap-5">
                <div className="flex -space-x-4">
                  <div className="w-11 h-11 bg-[#f97316] rounded-2xl flex items-center justify-center text-2xl">🏍️</div>
                  <div className="w-11 h-11 bg-[#f43f5e] rounded-2xl flex items-center justify-center text-2xl">🚗</div>
                </div>
                <p className="text-gray-400">300+ riders already using their own vehicles</p>
              </div>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 gap-6">
              <div className="bg-black/40 rounded-3xl p-8 text-center relative">
               <div className="absolute top-6 right-6 px-4 py-1 text-xs font-bold bg-[#f97316] text-black rounded-full">COMING SOON</div>
                <Car size={48} className="mx-auto mb-5 text-[#f97316]" />
                <p className="font-semibold text-lg">Your own motorcycle or car</p>
                <p className="text-sm text-gray-500 mt-2">Start immediately</p>
              </div>
              <div className="bg-gradient-to-br from-[#f97316]/10 to-[#f43f5e]/10 border border-[#f97316]/30 rounded-3xl p-8 text-center relative">
                {/* <div className="absolute top-6 right-6 px-4 py-1 text-xs font-bold bg-[#f97316] text-black rounded-full">COMING SOON</div> */}
                <Bike size={48} className="mx-auto mb-5 text-[#f43f5e]" />
                <p className="font-semibold text-lg">Vesphe Rider Fleet</p>
                <p className="text-sm text-gray-500 mt-2">Branded scooters & electric bikes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    
    </div>
  );
}