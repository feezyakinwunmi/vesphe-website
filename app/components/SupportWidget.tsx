'use client';

import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappNumber = "+2349161460898"; // ← CHANGE TO YOUR SUPPORT NUMBER
  const message = encodeURIComponent(
    "Hello Vesphe Support 👋\n\nI need help with:"
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

      {/* Chat Bubble / Tooltip when closed */}
      {!isOpen && (
        <div className="fixed bottom-24 right-6 bg-[#1a1a1a] text-white text-sm px-4 py-2.5 rounded-2xl shadow-xl border border-white/10 max-w-[220px] hidden md:block">
          Need help? Chat with us on WhatsApp
          <div className="absolute -bottom-2 right-8 w-4 h-4 bg-[#1a1a1a] rotate-45 border-r border-b border-white/10"></div>
        </div>
      )}

      {/* Expanded WhatsApp Prompt */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 bg-[#1a1a1a] rounded-3xl shadow-2xl border border-white/10 w-80 overflow-hidden z-50">
          <div className="bg-gradient-to-r from-[#f97316] to-[#f43f5e] p-5 text-white">
            <h3 className="font-semibold text-lg">Vesphe Support</h3>
            <p className="text-sm opacity-90">We usually reply within minutes</p>
          </div>

          <div className="p-5 space-y-4">
            <p className="text-gray-300 text-sm">
              Hello! How can we help you today?
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-medium py-4 rounded-2xl text-center transition-all flex items-center justify-center gap-3"
            >
              <MessageCircle size={22} />
              Continue on WhatsApp
            </a>

            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white text-sm w-full py-2 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}