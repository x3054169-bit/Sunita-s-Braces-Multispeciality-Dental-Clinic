import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/card.tsx';
import { SERVICES } from '@/constants';

export default function Services() {
  return (
    <section id="services" className="section-padding bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 lg:mb-24 gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em] mb-4 lg:mb-6">Our Expertise</h2>
            <h3 className="text-4xl lg:text-7xl font-display font-bold text-primary tracking-tighter leading-[0.95] text-balance">
              Designed for <br />
              <span className="text-accent">Clinical Excellence.</span>
            </h3>
          </div>
          <p className="text-primary/40 text-sm lg:text-base max-w-xs mx-auto lg:mx-0 leading-relaxed font-medium text-balance text-center lg:text-left">
            We combine medical expertise with cutting-edge technology to deliver results that exceed expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Card className="relative h-[400px] lg:h-[450px] overflow-hidden rounded-[2.5rem] lg:rounded-[3rem] border-none shadow-none group-hover:shadow-2xl group-hover:shadow-accent/10 transition-all duration-700">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 lg:group-hover:scale-110 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent opacity-80 lg:group-hover:opacity-90 transition-opacity" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 z-10 p-8 lg:p-12 flex flex-col justify-end">
                  <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white mb-4 lg:mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-500">
                    <service.icon size={24} strokeWidth={1.5} />
                  </div>
                  
                  <div className="flex items-end justify-between gap-4">
                    <div className="max-w-[200px] lg:max-w-xs">
                      <CardTitle className="text-2xl lg:text-3xl font-display font-bold text-white mb-2 lg:mb-4 tracking-tight">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-white/60 text-sm lg:text-base leading-relaxed font-light line-clamp-2 lg:line-clamp-none">
                        {service.description}
                      </CardDescription>
                    </div>
                    
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-primary transition-all duration-500 shrink-0">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
