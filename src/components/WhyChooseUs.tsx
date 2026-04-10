import { motion } from 'motion/react';
import { CheckCircle2, Award, Clock, Sparkles, Heart, ShieldCheck } from 'lucide-react';

const reasons = [
  {
    title: 'Experienced & Caring Dentist',
    description: 'Dr. Sunita provides professional care with a gentle touch, ensuring every patient feels comfortable.',
    icon: Award,
  },
  {
    title: 'Affordable Pricing',
    description: 'High-quality dental care shouldn\'t break the bank. We offer transparent and competitive pricing.',
    icon: Heart,
  },
  {
    title: 'Clean & Hygienic Clinic',
    description: 'We follow strict sterilization protocols to maintain a safe and hygienic environment for all.',
    icon: ShieldCheck,
  },
  {
    title: 'Modern Equipment',
    description: 'Equipped with the latest dental technology for precise diagnosis and effective treatments.',
    icon: Sparkles,
  },
  {
    title: 'Personalized Care',
    description: 'Every patient is unique. We create customized treatment plans tailored to your specific needs.',
    icon: CheckCircle2,
  },
  {
    title: 'Flexible Timings',
    description: 'Open throughout the week, including Sundays, to accommodate your busy schedule.',
    icon: Clock,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Image (Oval Mask) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 flex justify-center"
          >
            <div className="relative w-full max-w-[420px]">
              <div className="oval-mask overflow-hidden border-[12px] border-secondary shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop"
                  alt="Happy Patient"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-8">
              The Standard of Care
            </div>
            <h3 className="text-5xl md:text-7xl font-display font-bold text-primary leading-[0.9] mb-12 tracking-tighter">
              Individually <br />
              <span className="italic font-serif font-light text-accent">Tailored Wellness</span>
            </h3>
            
            <div className="space-y-0">
              {reasons.slice(0, 4).map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="flex items-center justify-between py-8 border-b border-primary/5 group-hover:px-4 transition-all duration-500">
                    <div className="flex items-center gap-8">
                      <div className="text-[10px] font-mono text-primary/20 group-hover:text-accent transition-colors">
                        0{index + 1}
                      </div>
                      <div className="text-xl font-display font-medium text-primary/80 group-hover:text-primary transition-colors tracking-tight">
                        {reason.title}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-primary/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0">
                      <CheckCircle2 size={14} className="text-accent" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
