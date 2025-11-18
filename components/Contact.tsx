
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact-page" className="pt-40 pb-24 bg-brand-black text-brand-light">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-gold">Get In Touch</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-silver">We're available 24/7. Reach out to us for bookings or any inquiries.</p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-serif font-bold text-white mb-6">Contact Information</h3>
            <div className="space-y-6 text-lg text-brand-silver">
                <p>
                    <strong>Email:</strong><br/>
                    <a href="mailto:contact@elysianlimo.com" className="hover:text-brand-gold transition-colors">contact@elysianlimo.com</a>
                </p>
                <p>
                    <strong>Phone:</strong><br/>
                    <a href="tel:+15550100" className="hover:text-brand-gold transition-colors">+1 (555) 0100</a>
                </p>
                <p>
                    <strong>Address:</strong><br/>
                    123 Luxury Lane, <br/>Beverly Hills, CA 90210
                </p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label htmlFor="name" className="block text-brand-silver mb-2">Full Name</label>
              <input type="text" id="name" name="name" className="w-full bg-gray-900/50 border border-brand-gold/30 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all" required/>
            </div>
            <div>
              <label htmlFor="email" className="block text-brand-silver mb-2">Email Address</label>
              <input type="email" id="email" name="email" className="w-full bg-gray-900/50 border border-brand-gold/30 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all" required/>
            </div>
            <div>
              <label htmlFor="message" className="block text-brand-silver mb-2">Message</label>
              <textarea id="message" name="message" rows={5} className="w-full bg-gray-900/50 border border-brand-gold/30 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all" required></textarea>
            </div>
            <button type="submit" className="w-full bg-brand-gold text-brand-black font-bold py-3 px-8 rounded-md hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-brand-gold/20">
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
