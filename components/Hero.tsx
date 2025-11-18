
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

interface HeroProps {
  onNavigate: (path: string) => void;
}

const wallpapers = [
  'https://picsum.photos/1920/1080?grayscale&random=1',
  'https://picsum.photos/1920/1080?grayscale&random=2',
  'https://picsum.photos/1920/1080?grayscale&random=3',
  'https://picsum.photos/1920/1080?grayscale&random=4',
];

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const [currentWallpaperIndex, setCurrentWallpaperIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentWallpaperIndex((prevIndex) => (prevIndex + 1) % wallpapers.length);
    }, 5000); // Change wallpaper every 5 seconds

    return () => clearInterval(intervalId); // Cleanup on component unmount
  }, []);

  return (
    <section id="home" ref={ref} className="relative h-screen overflow-hidden flex items-center justify-center">
      <motion.div
        className="absolute inset-0"
        style={{ y }}
      >
        <AnimatePresence>
            <motion.div
                key={currentWallpaperIndex}
                className="absolute inset-0 bg-contain bg-center bg-no-repeat md:bg-cover"
                style={{
                    backgroundImage: `url(${wallpapers[currentWallpaperIndex]})`,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: 'easeInOut' }}
            />
        </AnimatePresence>
      </motion.div>
      
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="relative z-10 text-center text-white p-4">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-extrabold text-brand-light"
        >
          Experience Ultimate Luxury
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-brand-silver"
        >
          Unparalleled chauffeur services for those who demand the best. Punctuality, discretion, and comfort are the pillars of our promise to you.
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;