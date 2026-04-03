'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-[1280px] px-4 transition-all duration-300 ${
          scrolled 
            ? 'w-[95%] sm:w-[92%] md:w-[88%]' 
            : 'w-[92%] sm:w-[88%] md:w-[82%]'
        }`}
      >
        <div className={`backdrop-blur-2xl rounded-3xl border shadow-xl transition-all duration-300 ${
          scrolled 
            ? 'bg-[#0a0a0a]/95 border-white/10' 
            : 'bg-black/60 border-white/20'
        }`}>
          <div className="px-6 py-4 flex items-center justify-between">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
             <Image
             src={'/vesphe.png'}
             alt={""}
             width={60}
             height={40}
             
             />  
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10">              
              <NavLink href="/about">About Us</NavLink>
              <NavLink href="/contact">Contact Us</NavLink>
              <NavLink href="/#download">Download</NavLink>
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <Link 
                href="/vendor"
                className="px-6 py-2.5 text-sm font-medium text-white hover:text-white/80 transition-colors"
              >
                Become a Vendor
              </Link>
              
              <Link 
                href="/rider"
                className="px-6 py-2.5 bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-2xl text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#f97316]/30"
              >
                Become a Rider
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 text-white hover:bg-white/10 rounded-xl transition"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
    </>
  );
}

// NavLink Component
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className="text-gray-300 hover:text-white text-sm font-medium transition-colors relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-[#f97316] to-[#f43f5e] group-hover:w-full transition-all duration-300" />
    </Link>
  );
}

// Mobile Menu
function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 md:hidden"
          onClick={onClose}
        />
      )}

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? '0%' : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-80 bg-[#0a0a0a] border-l border-white/10 z-50 md:hidden"
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f97316] to-[#f43f5e] rounded-xl flex items-center justify-center">
  <Image
             src={'/vesphe.png'}
             alt={""}
             width={60}
             height={40}
             
             />               </div>
              <span className="text-2xl font-bold text-white">Vesphe</span>
            </div>
            <button 
              onClick={onClose}
              className="p-3 hover:bg-white/10 rounded-2xl transition"
            >
              <X size={28} />
            </button>
          </div>

          <div className="flex flex-col  text-lg">
             <MobileNavLink href="/" onClose={onClose}>Home</MobileNavLink>
            <MobileNavLink href="/about" onClose={onClose}>About Us</MobileNavLink>
            <MobileNavLink href="/contact" onClose={onClose}>Contact Us</MobileNavLink>
            <MobileNavLink href="/download" onClose={onClose}>Download</MobileNavLink>
          </div>

          <div className="mt-12 space-y-4">
            <Link 
              href="/vendor"
              onClick={onClose}
              className="block w-full text-center py-4 text-white border border-white/20 rounded-2xl hover:bg-white/5 transition"
            >
              Become a Vendor
            </Link>
            
            <Link 
              href="/rider"
              onClick={onClose}
              className="block w-full text-center py-4 bg-gradient-to-r from-[#f97316] to-[#f43f5e] rounded-2xl font-semibold text-white"
            >
              Become a Rider
            </Link>
          </div>
        </div>
      </motion.div>
    </>
  );
}

function MobileNavLink({ 
  href, 
  children, 
  onClose 
}: { 
  href: string; 
  children: React.ReactNode; 
  onClose: () => void;
}) {
  return (
    <Link 
      href={href} 
      onClick={onClose}
      className="text-gray-300 hover:text-white py-3 block transition-colors"
    >
      {children}
    </Link>
  );
}