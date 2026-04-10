import { motion } from 'motion/react';
import { FEATURES } from '@/constants';
import { cn } from '@/lib/utils.ts';

export default function WhyUs() {
  return (
    <section id="why-us" className="section-padding bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 lg:mb-24 gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em] mb-4 lg:mb-6">Why Choose Us</h2>
            <h3 className="text-4xl lg:text-7xl font-display font-bold text-primary tracking-tighter leading-[0.95] text-balance">
              Designed for <br />
              <span className="text-accent">Comfort & Precision.</span>
            </h3>
          </div>
          <p className="text-primary/40 text-sm lg:text-base max-w-xs mx-auto lg:mx-0 leading-relaxed font-medium text-balance text-center lg:text-left">
            We've reimagined the dental experience to be as seamless and stress-free as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-4 lg:gap-6 h-auto lg:h-[600px]">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "glass p-8 lg:p-10 rounded-[2rem] lg:rounded-[3rem] flex flex-col justify-between group hover:bg-primary transition-all duration-700",
                feature.className
              )}
            >
              <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-accent/5 flex items-center justify-center text-accent group-hover:bg-white/10 group-hover:text-white transition-all duration-500 mb-6 lg:mb-0">
                <feature.icon size={28} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-xl lg:text-2xl font-display font-bold mb-2 lg:mb-4 tracking-tight group-hover:text-white transition-colors">
                  {feature.title}
                </h4>
                <p className="text-primary/40 group-hover:text-white/60 text-sm lg:text-base font-medium leading-relaxed transition-colors max-w-xs">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
