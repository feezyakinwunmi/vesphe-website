'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

export default function ContactUs() {
  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      
      {/* Hero */}
      <section className="relative py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f97316]/10 via-[#f43f5e]/10 to-transparent" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 bg-white/10 px-6 py-3 rounded-full mb-8"
          >
            <MessageCircle size={28} className="text-[#f97316]" />
            <span className="uppercase tracking-widest text-sm font-semibold">GET IN TOUCH</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            We'd Love to Hear From You
          </h1>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            Have questions? Need support? Want to partner with us? 
            Reach out and we'll get back to you quickly.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-10 ">
            <div>
              <h2 className="text-2xl font-semibold mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-[#f97316]" />
                  </div>
                  <div>
                    <p className="font-medium text-lg">Call Us</p>
                    <a href="tel:+2348122658435" className="text-gray-400 hover:text-white transition">
                      +234 812 265 8435
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-[#f97316]" />
                  </div>
                  <div>
                    <p className="font-medium text-lg">Email Us</p>
                    <a href="mailto:info.phantomire@gmail.com" className="text-gray-400 hover:text-white transition">
                      contact.vesphe@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-[#f97316]" />
                  </div>
                  <div>
                    <p className="font-medium text-lg">Our Location</p>
                    <p className="text-gray-400">Lagos, Nigeria</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#f43f5e]/20 flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-[#f97316]" />
                  </div>
                  <div>
                    <p className="font-medium text-lg">Business Hours</p>
                    <p className="text-gray-400">Monday - Sunday: 8:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Support */}
            <div className="bg-[#1a1a1a] rounded-3xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#25D366] rounded-2xl flex items-center justify-center">
                  <MessageCircle size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">WhatsApp Support</h3>
                  <p className="text-green-400 text-sm">Fastest way to reach us</p>
                </div>
              </div>
              
              <a 
                href="https://wa.me/+2348122658435"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold py-4 rounded-2xl text-center transition-all"
              >
                Chat with Us on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#1a1a1a] rounded-3xl p-8 md:p-12">
              <h2 className="text-2xl font-semibold mb-8">Send us a Message</h2>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0f0f0f] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#f97316] transition"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full bg-[#0f0f0f] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#f97316] transition"
                      placeholder="+234 801 234 5678"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-[#0f0f0f] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#f97316] transition"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Subject</label>
                  <select className="w-full bg-[#0f0f0f] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#f97316] transition">
                    <option value="">Select a topic</option>
                    <option value="support">General Support</option>
                    <option value="order">Order Related</option>
                    <option value="rider">Become a Rider</option>
                    <option value="vendor">Become a Vendor</option>
                    <option value="partnership">Partnership / Business</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Message</label>
                  <textarea 
                    rows={6}
                    className="w-full bg-[#0f0f0f] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#f97316] transition resize-y"
                    placeholder="How can we help you today?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#f97316] to-[#f43f5e] py-4 rounded-2xl font-semibold text-base hover:scale-105 transition-all active:scale-95"
                >
                  Send Message
                </button>
              </form>

              <p className="text-center text-xs text-gray-500 mt-8">
                We typically respond within 1-2 hours during business hours
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final Note */}
      <div className="border-t border-white/10 py-12 text-center">
        <p className="text-gray-400">
          Prefer WhatsApp? <span className="text-[#f97316]">We reply faster there.</span>
        </p>
      </div>
    </div>
  );
}