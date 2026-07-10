import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-dark min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-primary font-heading uppercase tracking-[0.3em] font-semibold mb-4">Get in Touch</h2>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight">
            Contact <span className="text-gradient-primary">Our Team</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 glass rounded-2xl"
          >
            <h3 className="text-2xl font-heading font-semibold text-white mb-6">Send us a message</h3>
            <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2">Full Name</label>
                <input type="text" className="w-full bg-dark-card border border-stone-300 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2">Email Address</label>
                <input type="email" className="w-full bg-dark-card border border-stone-300 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2">Message</label>
                <textarea rows="5" className="w-full bg-dark-card border border-stone-300 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"></textarea>
              </div>
              <button type="button" className="w-full px-6 py-4 bg-primary hover:bg-stone-800 text-dark font-medium rounded flex items-center justify-center gap-2 uppercase tracking-wider transition-all duration-300 shadow-[0_16px_36px_rgba(111,83,55,0.24)]">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-8"
          >
            <div className="p-8 glass rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 bg-dark rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                <MapPin className="text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-heading font-semibold text-white mb-2">Head Office</h4>
                <p className="text-stone-600 leading-relaxed">
                  123 Eco Innovation Way<br />
                  Tech District, Dubai<br />
                  United Arab Emirates
                </p>
              </div>
            </div>

            <div className="p-8 glass rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 bg-dark rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                <Phone className="text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-heading font-semibold text-white mb-2">Phone</h4>
                <p className="text-stone-600 leading-relaxed">
                  +971 4 123 4567<br />
                  +971 50 123 4567
                </p>
              </div>
            </div>

            <div className="p-8 glass rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 bg-dark rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                <Mail className="text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-heading font-semibold text-white mb-2">Email</h4>
                <p className="text-stone-600 leading-relaxed">
                  info@primeecotek.com<br />
                  projects@primeecotek.com
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
