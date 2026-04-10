import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button.tsx';
import { CONTACT_INFO } from '@/constants';
import { cn } from '@/lib/utils.ts';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="glass p-8 lg:p-24 rounded-[2.5rem] lg:rounded-[4rem] overflow-hidden relative">
          {/* Background Gradient */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -z-10 blur-3xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
            <div className="text-center lg:text-left">
              <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em] mb-6 lg:mb-8">Get in Touch</h2>
              <h3 className="text-4xl lg:text-7xl font-display font-bold text-primary tracking-tighter leading-[0.95] mb-8 lg:mb-10 text-balance">
                Ready for <br />
                <span className="text-accent">A New Smile?</span>
              </h3>
              <p className="text-base lg:text-xl text-primary/60 leading-relaxed mb-10 lg:mb-12 font-light text-balance max-w-lg mx-auto lg:mx-0">
                Book your consultation today and take the first step towards a healthier, more confident you.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mb-10 lg:mb-12">
                {CONTACT_INFO.map((info) => (
                  <div key={info.title} className={cn("flex flex-col lg:flex-row items-center lg:items-start gap-4", info.className)}>
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                      <info.icon size={20} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-1">{info.title}</div>
                      {info.href ? (
                        <a href={info.href} className="text-lg font-display font-bold text-primary hover:text-accent transition-colors">
                          {info.value}
                        </a>
                      ) : (
                        <div className="text-lg font-display font-bold text-primary">{info.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Button size="lg" className="w-full sm:w-auto rounded-2xl lg:rounded-full px-12 py-7 lg:py-8 bg-primary hover:bg-accent text-[10px] font-bold uppercase tracking-[0.3em] transition-all group shadow-xl shadow-primary/10 h-14 lg:h-auto">
                Book Appointment <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="h-[300px] lg:h-[500px] rounded-[2rem] lg:rounded-[3rem] overflow-hidden border-4 lg:border-8 border-white shadow-2xl relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.012345678901!2d75.89012345678901!3d22.75012345678901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd0000000001%3A0x0000000000000000!2sSunita's%20Braces%20%26%20Multispeciality%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[0.8] invert-[0.05] lg:group-hover:grayscale-0 lg:group-hover:invert-0 transition-all duration-1000"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
