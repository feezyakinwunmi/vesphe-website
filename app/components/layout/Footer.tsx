'use client';

import Link from 'next/link';
import Image from 'next/image';
import { 
//   Instagram, 
//   Twitter, 
//   Facebook, 
//   Linkedin, 
  MapPin, 
  Mail 
} from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
<Image
src={'/vesphe.png'}
alt={""}
width={120}
height={80}

/>            
             
            </div>
            
            <p className="text-gray-400 max-w-sm text-[15px] leading-relaxed">
              Fast, reliable delivery for restaurants, markets, pharmacies, and more. 
              Bringing convenience to your doorstep across Lagos and beyond.
            </p>

            <div className="flex items-center gap-2 mt-8 text-sm text-gray-500">
              <MapPin size={18} />
              <span>Lagos, Nigeria</span>
            </div>
          </div>

          {/* Product */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-5 text-sm tracking-widest">PRODUCT</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/riders" className="hover:text-white transition-colors">Become a Rider</Link></li>
              <li><Link href="/vendor" className="hover:text-white transition-colors">Become a Vendor</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-5 text-sm tracking-widest">COMPANY</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-5 text-sm tracking-widest">SUPPORT</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="/safety" className="hover:text-white transition-colors">Safety</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Download App */}
          <div className="lg:col-span-2 ">
            <h4 className="text-white font-semibold mb-5 text-sm tracking-widest">GET THE APP</h4>
            
            <div className="space-y-4">
           

              <a 
                href="#" 
                className="flex items-center gap-3 bg-black hover:bg-gray-100 text-black px-5 py-3 rounded-2xl transition-all group"
              >
              <Image
src={'/as.png'}
alt={""}
width={180}
height={80}

/> 
              </a>

                   <a 
                href="#" 
                className="flex items-center gap-3 bg-black hover:bg-gray-100 text-black px-5 py-3 rounded-2xl transition-all group"
              >
              <Image
src={'/ps.png'}
alt={""}
width={180}
height={80}

/> 
              </a>
             
            </div>

            {/* Social Media */}
            <div className="mt-10">
              <h4 className="text-white font-semibold mb-4 text-sm tracking-widest">FOLLOW US</h4>
              <div className="flex gap-4">
                {/* <Link 
                  href="#" 
                  className="w-10 h-10 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all hover:scale-110"
                >
                  <Instagram size={20} />
                </Link>
                <Link 
                  href="#" 
                  className="w-10 h-10 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all hover:scale-110"
                >
                  <Twitter size={20} />
                </Link>
                <Link 
                  href="#" 
                  className="w-10 h-10 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all hover:scale-110"
                >
                  <Facebook size={20} />
                </Link>
                <Link 
                  href="#" 
                  className="w-10 h-10 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all hover:scale-110"
                >
                  <Linkedin size={20} />
                </Link> */}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 Vesphe Technologies. All rights reserved.</p>
          
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms</Link>
          </div>

        </div>
      </div>
    </footer>
  );
}