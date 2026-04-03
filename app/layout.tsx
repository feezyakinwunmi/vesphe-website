import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import SupportWidget from './components/SupportWidget';

const inter = Inter({ 
  subsets: ['latin'], 
  display: 'swap' 
});

export const metadata: Metadata = {
  title: 'Vesphe - Fast Delivery for Food, Markets & More',
  description: 'Order from local restaurants, markets, pharmacies and shops. Lightning-fast delivery in Lagos and beyond.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased`}>
        <SupportWidget />
        {/* Header - Now correctly inside <body> */}
        <Header />

        {/* Main Content */}
        <main>
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}