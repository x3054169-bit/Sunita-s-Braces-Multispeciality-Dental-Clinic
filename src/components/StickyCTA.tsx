import { motion } from 'motion/react';
import { Phone, Calendar } from 'lucide-react';

export default function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] md:hidden p-4 bg-white/80 backdrop-blur-xl border-t border-primary/5">
      <div className="flex gap-3">
        <motion.a
          href="tel:+917987194350"
          whileTap={{ scale: 0.95 }}
          className="flex-1 h-14 bg-secondary rounded-2xl flex items-center justify-center gap-2 text-primary font-bold text-xs uppercase tracking-widest border border-primary/5"
        >
          <Phone size={18} />
          Call Now
        </motion.a>
        <motion.a
          href="#contact"
          whileTap={{ scale: 0.95 }}
          className="flex-[1.5] h-14 bg-primary rounded-2xl flex items-center justify-center gap-2 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20"
        >
          <Calendar size={18} />
          Book Now
        </motion.a>
      </div>
    </div>
  );
}
