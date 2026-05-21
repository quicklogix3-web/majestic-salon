import { type ServiceProps } from '@/src/types';
import { motion } from 'motion/react';

const services: ServiceProps[] = [
  {
    id: '1',
    category: 'Hair',
    name: 'Bespoke Haircut & Styling',
    description: 'Personalized consultation followed by a precision cut and signature blowout.',
    price: 'From ₹800',
  },
  {
    id: '2',
    category: 'Hair',
    name: 'Balayage & Color Formulation',
    description: 'Custom hand-painted highlights tailored to your face shape and skin tone.',
    price: 'From ₹3500',
  },
  {
    id: '3',
    category: 'Hair',
    name: 'Keratin Smoothing Treatment',
    description: 'Frizz-reducing, restorative treatment for silky, manageable hair.',
    price: 'From ₹4000',
  },
  {
    id: '4',
    category: 'Spa',
    name: 'Signature Aromatherapy Massage',
    description: 'Deep relaxation massage using custom-blended essential oils.',
    price: '₹2500',
  },
  {
    id: '5',
    category: 'Spa',
    name: 'Rejuvenating Luxury Facial',
    description: 'Deep cleansing, exfoliation, and hydration using premium organic products.',
    price: '₹1800',
  },
  {
    id: '6',
    category: 'Academy',
    name: 'Professional Styling Masterclass',
    description: 'Intensive training for aspiring stylists covering modern cutting and coloring.',
    price: 'Enquire',
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-gold-500 uppercase tracking-[0.4em] text-[10px] font-semibold mb-4">Our Offerings</p>
          <h2 className="text-4xl md:text-5xl font-serif text-white">Signature Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {services.map((service, idx) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group border-b border-white/5 pb-8 hover:border-gold-500/50 transition-colors"
            >
              <div className="mb-3">
                <h3 className="text-xl md:text-2xl font-serif font-light text-white group-hover:text-gold-500 transition-colors mb-2">
                  {service.name}
                </h3>
                {service.price && (
                  <span className="text-gold-500 text-[11px] uppercase tracking-[0.2em] block mb-2">
                    {service.price}
                  </span>
                )}
              </div>
              <p className="text-white/40 font-light leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
