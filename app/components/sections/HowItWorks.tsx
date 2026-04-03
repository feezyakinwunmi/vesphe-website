'use client';

import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const steps = [
  {
    number: '01',
    title: 'Find Your Food',
    description: 'Browse hundreds of local restaurants and discover new favorites near you',
    image: '/food.jpg', // Add your image to public folder
    color: '#f97316'
  },
  {
    number: '02',
    title: 'Place Order',
    description: 'Customize your meal, add special instructions, and checkout in seconds',
    image: '/order.png',
    color: '#f43f5e'
  },
  {
    number: '03',
    title: 'Track Your Bee',
    description: 'Watch your rider come to you with real-time GPS tracking',
    image: '/track.jpg',
    color: '#f97316'
  },
  {
    number: '04',
    title: 'Enjoy Your Meal',
    description: 'Rate your experience, earn points, and get rewarded',
    image: '/deliv.jpg',
    color: '#f43f5e'
  }
];

export function HowItWorks() {
  const [currentStep, setCurrentStep] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    controls.start({ scale: [1, 1.1, 1], transition: { duration: 0.5 } });
  }, [currentStep, controls]);

  return (
    <section className="py-24 bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f43f5e]/10 border border-[#f43f5e]/20 mb-4">
            <span className="text-[#f43f5e] text-xs font-medium">Simple & Fast</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How{' '}
            <span className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] bg-clip-text text-transparent">
              Vesphe
            </span>
            {' '}Works
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From search to satisfaction in 4 simple steps
          </p>
        </motion.div>

        {/* Flow Animation Line */}
        <div className="relative mb-16">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-[#f97316]/20 via-[#f43f5e]/20 to-[#f97316]/20 transform -translate-y-1/2 hidden lg:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const isActive = index === currentStep;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Connection Dot */}
                  <div className="absolute top-1/2 -left-4 w-2 h-2 rounded-full bg-[#f97316] hidden lg:block" />
                  
                  <motion.div
                    animate={isActive ? controls : {}}
                    className={`text-center group cursor-pointer transition-all duration-300 ${
                      isActive ? 'scale-105' : 'opacity-60 hover:opacity-100'
                    }`}
                    onMouseEnter={() => setCurrentStep(index)}
                  >
                    {/* Step Number */}
                    <div className="text-[#f97316]/20 text-6xl font-bold mb-4">
                      {step.number}
                    </div>

                    {/* Image Circle with Animation */}
                    <div className="relative w-24 h-24 mx-auto mb-6">
                      <div className={`relative w-full h-full rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                        isActive ? `border-[${step.color}] scale-110 shadow-lg` : 'border-white/10'
                      }`}>
                        <Image
                          src={step.image}
                          alt={step.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      {isActive && (
                        <div className="absolute -inset-1 rounded-2xl animate-ping opacity-20" style={{ backgroundColor: step.color }} />
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                    
                    {/* Description */}
                    <p className="text-gray-400 text-sm max-w-xs mx-auto">
                      {step.description}
                    </p>

                    {/* Arrow indicator */}
                    {isActive && (
                      <motion.div
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="mt-4 flex justify-center"
                      >
                        <div className="w-2 h-2 rotate-45 border-r-2 border-b-2 border-[#f97316]" />
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Connector Arrow */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/3 left-full w-full h-0.5">
                      <div className="absolute right-0 w-3 h-3 rotate-45 border-r-2 border-t-2 border-[#f97316]/30" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

       
      </div>
    </section>
  );
}