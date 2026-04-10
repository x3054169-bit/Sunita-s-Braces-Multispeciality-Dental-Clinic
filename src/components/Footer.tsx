import { NAV_LINKS } from '@/constants';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white py-24 border-t border-primary/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2">
            <a href="#home" className="flex items-center gap-2 group mb-8">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:rotate-6 transition-transform">
                S
              </div>
              <span className="font-display font-bold text-xl tracking-tighter text-primary">
                Sunita's Dental
              </span>
            </a>
            <p className="text-primary/40 text-sm max-w-xs leading-relaxed font-medium">
              Indore's premier dental studio, dedicated to precision care and artistic smile transformations since 2014.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-8">Navigation</h4>
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  className="text-sm font-bold text-primary/60 hover:text-accent transition-colors uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-8">Connect</h4>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary/60 hover:bg-primary hover:text-white transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-primary/5 gap-8">
          <div className="text-[10px] font-bold uppercase tracking-widest text-primary/30">
            © 2026 Sunita's Dental. All Rights Reserved.
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-primary/30 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-primary/30 hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
