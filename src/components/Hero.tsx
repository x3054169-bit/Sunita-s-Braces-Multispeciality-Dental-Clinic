import { motion } from 'motion/react';
import { Star, ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button.tsx';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-secondary/30">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-primary/5 shadow-sm mb-6 lg:mb-8">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-secondary flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Trusted by 1.5k+ Patients</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-8xl font-display font-bold text-primary tracking-tighter leading-[0.95] mb-6 lg:mb-8 text-balance">
              Precision Care for <br />
              <span className="text-accent">Your Perfect Smile.</span>
            </h1>
            
            <p className="text-base lg:text-xl text-primary/60 max-w-lg mx-auto lg:mx-0 leading-relaxed mb-8 lg:mb-12 font-light text-balance">
              Experience the future of dentistry in Indore. We combine clinical mastery with a boutique experience designed for your comfort.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-6">
              <Button size="lg" className="w-full sm:w-auto rounded-2xl lg:rounded-full px-10 py-7 lg:py-8 bg-primary hover:bg-accent text-[10px] font-bold uppercase tracking-[0.3em] transition-all group shadow-xl shadow-primary/10 h-14 lg:h-auto">
                Book Appointment <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <button className="flex items-center justify-center gap-4 group w-full sm:w-auto py-4 lg:py-0">
                <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <Play size={14} fill="currentColor" className="ml-1" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 group-hover:text-primary transition-colors">Watch Story</span>
              </button>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="relative z-10 oval-mask overflow-hidden border-[8px] lg:border-[16px] border-white shadow-2xl aspect-[4/5] max-w-[400px] mx-auto lg:max-w-none">
              <img 
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=2070&auto=format&fit=crop" 
                alt="Modern Clinic" 
                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Stats Card - Mobile Optimized */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-4 lg:-bottom-10 lg:-left-10 z-20 glass p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl border border-white/20 max-w-[200px] lg:max-w-[240px]"
            >
              <div className="flex items-center gap-1.5 text-accent mb-3 lg:mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <div className="text-2xl lg:text-3xl font-display font-bold text-primary tracking-tighter mb-1">4.9 / 5.0</div>
              <div className="text-[9px] lg:text-[10px] font-bold uppercase tracking-widest text-primary/40">Patient Satisfaction</div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary/5 rounded-full -z-10 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
