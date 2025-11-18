import React from 'react';
import { motion } from 'framer-motion';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };


  return (
    <footer id="contact" className="bg-brand-black border-t border-brand-gold/20 pt-16 pb-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* About Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-brand-gold">Limousine Services</h3>
            <p className="text-brand-silver">The pinnacle of luxury transportation. We are committed to providing an unparalleled experience with every journey.</p>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/about" onClick={(e) => handleNavClick(e, '/about')} className="text-brand-silver hover:text-brand-gold transition-colors">About Us</a></li>
              <li><a href="/services" onClick={(e) => handleNavClick(e, '/services')} className="text-brand-silver hover:text-brand-gold transition-colors">Services</a></li>
              <li><a href="/fleet" onClick={(e) => handleNavClick(e, '/fleet')} className="text-brand-silver hover:text-brand-gold transition-colors">Our Fleet</a></li>
              <li><a href="/contact" onClick={(e) => handleNavClick(e, '/contact')} className="text-brand-silver hover:text-brand-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Us</h4>
            <ul className="space-y-2 text-brand-silver">
              <li>Email: <a href="mailto:contact@elysianlimo.com" className="hover:text-brand-gold">contact@elysianlimo.com</a></li>
              <li>Phone: <a href="tel:+15550100" className="hover:text-brand-gold">+1 (555) 0100</a></li>
              <li>123 Luxury Lane, Beverly Hills, CA</li>
            </ul>
          </div>
          
        </div>

        <div className="mt-12 pt-8 border-t border-brand-gold/20 text-center text-brand-silver">
          <p>&copy; {year} Limousine Services. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;