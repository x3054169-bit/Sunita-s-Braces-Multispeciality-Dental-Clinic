import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '@/constants';

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 lg:mb-24 gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em] mb-4 lg:mb-6">Testimonials</h2>
            <h3 className="text-4xl lg:text-7xl font-display font-bold text-primary tracking-tighter leading-[0.95] text-balance">
              Trusted by <br />
              <span className="text-accent">Our Community.</span>
            </h3>
          </div>
          <div className="flex flex-col items-center lg:items-end gap-2">
            <div className="flex items-center gap-1 text-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span className="text-sm font-bold text-primary tracking-widest uppercase">4.9/5.0 Google Rating</span>
          </div>
        </div>

        <div className="flex gap-4 lg:gap-8 overflow-x-auto pb-12 scrollbar-hide snap-x snap-mandatory -mx-6 px-6">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[85vw] lg:min-w-[450px] snap-center lg:snap-start"
            >
              <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] lg:rounded-[3rem] shadow-sm border border-primary/5 h-full flex flex-col justify-between hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                <div>
                  <Quote className="text-accent/20 mb-6 lg:mb-8" size={32} />
                  <p className="text-lg lg:text-xl text-primary/80 leading-relaxed font-light italic mb-8 line-clamp-4 lg:line-clamp-none">
                    "{review.text}"
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-secondary flex items-center justify-center font-display font-bold text-primary text-sm lg:text-base">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-display font-bold text-primary text-sm lg:text-base">{review.name}</div>
                      <div className="text-[9px] lg:text-[10px] font-bold uppercase tracking-widest text-primary/40">{review.date}</div>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-accent">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={10} lg:size={12} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
