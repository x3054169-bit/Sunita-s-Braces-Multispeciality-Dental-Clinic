import { motion } from 'motion/react';
import { STATS } from '@/constants';

export default function About() {
  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative order-1 lg:order-1"
          >
            <div className="oval-mask overflow-hidden border-[8px] lg:border-[16px] border-secondary shadow-2xl aspect-[4/5] relative z-10 max-w-[400px] mx-auto lg:max-w-none">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop" 
                alt="Dr. Sunita" 
                className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
            
            {/* Decorative Shape */}
            <div className="absolute -bottom-8 -right-8 lg:-bottom-12 -right-12 w-48 lg:w-64 h-48 lg:h-64 bg-accent/5 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-2 text-center lg:text-left"
          >
            <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em] mb-6 lg:mb-8">The Visionary</h2>
            <h3 className="text-4xl lg:text-7xl font-display font-bold text-primary tracking-tighter leading-[0.95] mb-8 lg:mb-10 text-balance">
              Meet Dr. Sunita <br />
              <span className="text-accent">Orthodontic Specialist.</span>
            </h3>
            
            <p className="text-base lg:text-xl text-primary/60 leading-relaxed mb-10 lg:mb-12 font-light text-balance max-w-lg mx-auto lg:mx-0">
              With over a decade of clinical excellence, Dr. Sunita has transformed thousands of smiles in Indore. Her approach combines rigorous medical precision with an artistic eye for facial harmony.
            </p>

            <div className="grid grid-cols-2 gap-8 lg:gap-12">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl lg:text-5xl font-display font-bold text-primary tracking-tighter mb-1 lg:mb-2">{stat.value}</div>
                  <div className="text-[9px] lg:text-[10px] font-bold uppercase tracking-widest text-primary/40">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
