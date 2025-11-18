import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Testimonial } from '../types';

const testimonialsData: Testimonial[] = [
  {
    quote: "The service was absolutely impeccable. The chauffeur was professional, and the vehicle was pristine. It made our wedding day perfect.",
    author: "Sarah & Tom L.",
    location: "New York, NY",
  },
  {
    quote: "Limousine Services is my go-to for corporate travel. They are always on time, incredibly discreet, and the cars are top-of-the-line. Highly recommended.",
    author: "James Peterson",
    location: "CEO, TechCorp",
  },
  {
    quote: "Booking was a breeze, and the airport transfer was seamless. It took all the stress out of our travel day. Will definitely use them again!",
    author: "Maria Garcia",
    location: "Miami, FL",
  },
];

const testimonialVariants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [index]);
  
  const currentTestimonial = testimonialsData[index];

  return (
    <section id="testimonials" className="pt-40 pb-24 bg-gray-900/50">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
        >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-gold mb-4">Words From Our Clients</h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto" />
        </motion.div>
        
        <div className="relative mt-12 min-h-[250px]">
            <AnimatePresence mode="wait">
                <motion.div
                    key={index}
                    variants={testimonialVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                >
                    <p className="text-xl md:text-2xl italic text-brand-light">"{currentTestimonial.quote}"</p>
                    <p className="mt-6 text-lg md:text-xl font-semibold text-white">&mdash; {currentTestimonial.author}</p>
                    <p className="text-brand-silver">{currentTestimonial.location}</p>
                </motion.div>
            </AnimatePresence>
        </div>

        <div className="flex justify-center space-x-2 mt-8">
            {testimonialsData.map((_, i) => (
                <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`h-3 w-3 rounded-full transition-colors ${index === i ? 'bg-brand-gold' : 'bg-gray-600 hover:bg-gray-500'}`}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;