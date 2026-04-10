import { motion } from 'motion/react';
import { ShieldCheck, Zap, Heart, Sparkles } from 'lucide-react';

const trustPoints = [
  { icon: ShieldCheck, text: 'Painless Procedures' },
  { icon: Zap, text: 'Advanced Equipment' },
  { icon: Heart, text: 'Affordable Care' },
  { icon: Sparkles, text: 'Hygienic Clinic' },
];

export default function TrustStrip() {
  return (
    <div className="bg-primary py-8 lg:py-12 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory lg:flex-wrap lg:justify-between items-center gap-8 lg:gap-4 -mx-6 px-6 lg:mx-0 lg:px-0">
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 group shrink-0 snap-center"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <point.icon size={20} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60 group-hover:text-white transition-colors whitespace-nowrap">
                {point.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
