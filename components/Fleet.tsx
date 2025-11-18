
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FleetVehicle } from '../types';

const fleetData: FleetVehicle[] = [
  {
    name: 'Classic Stretch Limousine',
    description: 'The epitome of elegance and classic luxury, perfect for weddings and formal events.',
    imageUrl: 'https://images.unsplash.com/photo-1594215585523-9946d149a4a7?q=80&w=1920&auto=format&fit=crop',
    capacity: 'Up to 8 passengers',
  },
  {
    name: 'Executive Limo Sedan',
    description: 'A discreet and sophisticated choice for corporate travel and VIP airport transfers.',
    imageUrl: 'https://images.unsplash.com/photo-1617469747534-18a51152a1c8?q=80&w=1920&auto=format&fit=crop',
    capacity: 'Up to 3 passengers',
  },
  {
    name: 'Luxury SUV Limousine',
    description: 'Combining space with high-end features, ideal for small groups desiring comfort and style.',
    imageUrl: 'https://images.unsplash.com/photo-1554422610-9add59a72e8a?q=80&w=1920&auto=format&fit=crop',
    capacity: 'Up to 6 passengers',
  },
  {
    name: 'Sprinter Limo Van',
    description: 'The ultimate group transport with a limousine interior, perfect for corporate outings or parties.',
    imageUrl: 'https://images.unsplash.com/photo-1621293051480-1a67a034d3d2?q=80&w=1920&auto=format&fit=crop',
    capacity: 'Up to 14 passengers',
  },
];

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
};

const Fleet: React.FC = () => {
  const [[page, direction], setPage] = useState([0, 0]);

  // Correctly handle negative modulo for array wrapping
  const imageIndex = ((page % fleetData.length) + fleetData.length) % fleetData.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const currentVehicle = fleetData[imageIndex];

  return (
    <section id="fleet" className="pt-40 pb-24 bg-brand-black overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-gold">Our Exquisite Fleet</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-silver">A vehicle for every occasion, maintained to perfection.</p>
        </motion.div>
        
        <div className="relative h-[60vh] max-h-[700px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction}>
                <motion.img
                key={page}
                src={currentVehicle.imageUrl}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                    x: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                }}
                className="absolute w-full h-full object-cover rounded-lg shadow-2xl"
                loading="lazy"
                />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent rounded-lg" />
            
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 text-white z-10">
                <motion.h3 
                    key={currentVehicle.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-3xl md:text-4xl font-serif font-bold"
                >
                    {currentVehicle.name}
                </motion.h3>
                <motion.p 
                    key={currentVehicle.description}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-2 text-brand-silver max-w-xl"
                >
                    {currentVehicle.description}
                </motion.p>
                <motion.p 
                    key={currentVehicle.capacity}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-2 text-brand-gold font-semibold"
                >
                    {currentVehicle.capacity}
                </motion.p>
            </div>

            <button
                onClick={() => paginate(-1)}
                className="absolute top-1/2 left-4 -translate-y-1/2 z-20 bg-black/50 text-white rounded-full p-3 hover:bg-brand-gold hover:text-black transition-colors"
            >
                &lt;
            </button>
            <button
                onClick={() => paginate(1)}
                className="absolute top-1/2 right-4 -translate-y-1/2 z-20 bg-black/50 text-white rounded-full p-3 hover:bg-brand-gold hover:text-black transition-colors"
            >
                &gt;
            </button>
        </div>
      </div>
    </section>
  );
};

export default Fleet;