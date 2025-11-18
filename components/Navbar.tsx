import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuIcon, CloseIcon } from './icons';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Fleet', href: '/fleet' },
  { name: 'Contact', href: '/contact' },
];

interface NavbarProps {
  onNavigate: (path: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();

    const sectionId = href.substring(1);
    const onHomePage = window.location.pathname === '/';
    const isHomePageSection = ['about', 'services', 'fleet'].includes(sectionId);

    if (onHomePage && isHomePageSection && document.getElementById(sectionId)) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
        onNavigate(href);
    }
    
    if (isOpen) {
        setIsOpen(false);
    }
  };

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isOpen ? 'p-2' : 'p-4'}`}
    >
      <div className={`container mx-auto max-w-7xl rounded-xl border transition-all duration-300 ${isScrolled || isOpen ? 'border-white/20 shadow-lg' : 'border-transparent'} bg-black/10 backdrop-blur-xl`}>
        <div className="flex items-center justify-between px-4 py-2">
          <a href="/" onClick={(e) => handleNavClick(e, '/')} className="text-lg md:text-xl font-serif font-bold text-brand-gold">
            Limousine Services
          </a>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-brand-light hover:text-brand-gold transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-light focus:outline-none">
              {isOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden mt-2"
          >
            <div className="container mx-auto max-w-7xl rounded-xl border border-white/20 bg-black/50 backdrop-blur-xl p-4">
              <motion.div
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col space-y-4"
              >
                {navLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    variants={itemVariants}
                    className="text-center text-brand-light hover:text-brand-gold transition-colors duration-300 py-2"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;