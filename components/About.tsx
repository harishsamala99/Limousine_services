import React from 'react';
import { motion } from 'framer-motion';

interface AboutProps {
  onNavigate: (path: string) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="about" className="pt-40 pb-24 bg-brand-black text-brand-light">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants}>
            <img
              src="https://picsum.photos/800/900?grayscale"
              alt="Luxury chauffeur opening a limousine door"
              className="rounded-lg shadow-2xl object-cover w-full h-full"
              loading="lazy"
            />
          </motion.div>
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-gold">
              The Art of the Journey
            </h2>
            <p className="text-lg text-brand-silver">
              At Limousine Services, we believe that transportation is more than just moving from one point to another; it's an experience. Founded on the principles of excellence, reliability, and unparalleled luxury, we have been serving discerning clients with distinction.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <span className="text-brand-gold mt-1">&#10003;</span>
                <p><strong className="text-white">Impeccable Service:</strong> Our chauffeurs are trained professionals dedicated to your safety and comfort.</p>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-brand-gold mt-1">&#10003;</span>
                <p><strong className="text-white">Pristine Fleet:</strong> A meticulously maintained collection of the world's finest luxury vehicles.</p>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-brand-gold mt-1">&#10003;</span>
                <p><strong className="text-white">Absolute Discretion:</strong> We guarantee privacy and confidentiality for all our clients.</p>
              </div>
            </div>
            <a href="/fleet" onClick={(e) => { e.preventDefault(); onNavigate('/fleet'); }} className="inline-block text-brand-gold border-b border-brand-gold hover:text-white hover:border-white transition-colors duration-300 cursor-pointer">
              Explore Our Fleet &rarr;
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;