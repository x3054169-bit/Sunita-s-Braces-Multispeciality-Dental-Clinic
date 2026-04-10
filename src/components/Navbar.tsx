import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button.tsx';
import { useScroll } from '@/hooks/use-scroll.ts';
import { NAV_LINKS } from '@/constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScroll(20);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? 'py-4' : 'py-8'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 ${
          scrolled ? 'bg-white/80 backdrop-blur-xl border border-primary/5 shadow-lg' : 'bg-transparent'
        }`}>
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:rotate-6 transition-transform duration-300">
              S
            </div>
            <span className="font-display font-bold text-xl tracking-tighter text-primary">
              Sunita's Dental
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] font-bold text-primary/60 hover:text-primary transition-colors uppercase tracking-[0.3em]"
              >
                {link.name}
              </a>
            ))}
            <Button className="rounded-full px-8 bg-primary hover:bg-accent transition-all duration-300 text-[10px] font-bold uppercase tracking-[0.2em] h-10 shadow-lg shadow-primary/10 group">
              Book Now <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-6 right-6 mt-4 bg-white/90 backdrop-blur-xl border border-primary/5 rounded-[2rem] md:hidden overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col p-8 gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-bold text-primary p-2 hover:bg-accent/5 rounded-xl transition-colors uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <Button className="w-full rounded-full bg-primary h-12 text-xs font-bold uppercase tracking-widest">
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
