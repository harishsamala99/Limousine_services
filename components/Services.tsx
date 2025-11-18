
import React from 'react';
import { motion } from 'framer-motion';
import { Service } from '../types';
import { WeddingIcon, AirportIcon, CorporateIcon, VIPTreatmentIcon } from './icons';

const servicesData: Service[] = [
  {
    title: 'Weddings',
    description: 'Arrive in style on your special day. Our elegant fleet ensures a memorable entrance.',
    icon: WeddingIcon,
  },
  {
    title: 'Airport Transfers',
    description: 'Reliable and punctual service to and from all major airports. Travel in comfort and privacy.',
    icon: AirportIcon,
  },
  {
    title: 'Corporate',
    description: 'Professional chauffeur services for business meetings, corporate events, and executive travel.',
    icon: CorporateIcon,
  },
  {
    title: 'VIP & Nightlife',
    description: 'Experience the city\'s nightlife like a star. We provide safe and stylish transport for your evening.',
    icon: VIPTreatmentIcon,
  },
];

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const Services: React.FC = () => {
  return (
    <section id="services" className="pt-40 pb-24 bg-gray-900/50">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-gold">Our Premier Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-silver">Tailored to exceed your expectations, every time.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-brand-black border border-brand-gold/20 rounded-lg p-8 text-center shadow-lg flex flex-col items-center"
            >
              <div className="mb-6 bg-brand-gold/10 p-4 rounded-full">
                <service.icon className="h-10 w-10 text-brand-gold" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">{service.title}</h3>
              <p className="text-brand-silver">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
