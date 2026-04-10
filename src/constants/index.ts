import { 
  Smile, 
  HeartPulse, 
  Shield, 
  Sparkles,
  Award,
  ShieldCheck,
  Heart,
  Phone,
  Clock,
  MapPin
} from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Services', href: '#services' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    title: 'Precision Orthodontics',
    description: 'Advanced braces and aligners for a perfectly engineered smile.',
    icon: Smile,
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Root Canal Therapy',
    description: 'Microscopic precision for painless and permanent relief.',
    icon: HeartPulse,
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Dental Implants',
    description: 'Bio-compatible restorations that feel and look like natural teeth.',
    icon: Shield,
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Aesthetic Dentistry',
    description: 'Digital smile design and veneers for a radiant transformation.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?q=80&w=2071&auto=format&fit=crop',
  },
];

export const FEATURES = [
  {
    title: 'Clinical Mastery',
    description: 'Dr. Sunita brings 10+ years of expertise in complex orthodontic cases.',
    icon: Award,
    className: 'md:col-span-2 md:row-span-2',
  },
  {
    title: 'Sterile Excellence',
    description: 'Hospital-grade sterilization protocols for your absolute safety.',
    icon: ShieldCheck,
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    title: 'Digital Diagnostics',
    description: 'Cutting-edge imaging for precise treatment planning.',
    icon: Sparkles,
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    title: 'Patient-First Care',
    description: 'Tailored experiences designed around your comfort and lifestyle.',
    icon: Heart,
    className: 'md:col-span-2 md:row-span-1',
  },
];

export const REVIEWS = [
  {
    name: 'Rahul Sharma',
    text: 'The most modern dental experience I\'ve ever had. Painless and professional.',
    rating: 5,
    date: '2 months ago',
  },
  {
    name: 'Priya Verma',
    text: 'Dr. Sunita is amazing. The clinic feels like a high-end studio, not a hospital.',
    rating: 5,
    date: '1 month ago',
  },
  {
    name: 'Amit Jain',
    text: 'Affordable pricing for premium care. Highly recommended for braces.',
    rating: 5,
    date: '3 weeks ago',
  },
  {
    name: 'Sneha Gupta',
    text: 'Best dental experience ever. Painless root canal and very caring behavior.',
    rating: 5,
    date: '5 days ago',
  },
];

export const CONTACT_INFO = [
  {
    title: 'Call Us',
    value: '+91 79871 94350',
    href: 'tel:+917987194350',
    icon: Phone,
  },
  {
    title: 'Hours',
    value: 'Mon–Sat: 10:30 AM – 8:30 PM',
    icon: Clock,
  },
  {
    title: 'Location',
    value: '113 Anil Nagar, MR 9 Rd, near Barfani Dham, Indore, MP 452011',
    icon: MapPin,
    className: 'sm:col-span-2',
  },
];

export const STATS = [
  { label: 'Years of Trust', value: '10+' },
  { label: 'Happy Patients', value: '1.5k+' },
];
