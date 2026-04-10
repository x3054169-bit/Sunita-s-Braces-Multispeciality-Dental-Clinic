/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import Services from '@/components/Services';
import WhyUs from '@/components/WhyUs';
import Reviews from '@/components/Reviews';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

import StickyCTA from '@/components/StickyCTA';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-accent selection:text-white antialiased">
      <Navbar />
      
      {/* Vertical Rail Text */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden xl:block pointer-events-none">
        <div className="text-[10px] font-bold uppercase tracking-[0.8em] text-primary/10 rotate-180 [writing-mode:vertical-lr]">
          Sunita's Dental Studio — Est. 2014
        </div>
      </div>

      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyUs />
        <Reviews />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <StickyCTA />
    </div>
  );
}

