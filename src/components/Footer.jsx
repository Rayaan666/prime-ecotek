import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const preventNavigation = (event) => event.preventDefault();

  return (
    <footer className="bg-dark-card border-t border-stone-300/50 pt-8 pb-8 relative overflow-hidden">
      {/* Decorative Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary"></div>
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-8">
          {/* Company Info */}
          <div>
            <Link to="/" onClick={preventNavigation} className="inline-flex items-center mb-2" aria-label="Prime Ecotek home">
              <img
                src="/logo.png"
                alt="Prime Ecotek"
                className="h-24 w-auto object-contain"
              />
            </Link>
            <p className="text-stone-600 mb-4 leading-relaxed">
              Trusted company in Dubai for plumbing, AC maintenance, soft cleaning, deep cleaning, and painting services for homes and businesses.
            </p>
            <div className="flex gap-4">
              <a href="#" onClick={preventNavigation} className="w-10 h-10 rounded bg-dark flex items-center justify-center text-stone-600 hover:bg-primary hover:text-white transition-colors shadow-sm">
                <FaFacebook size={18} />
              </a>
              <a href="#" onClick={preventNavigation} className="w-10 h-10 rounded bg-dark flex items-center justify-center text-stone-600 hover:bg-primary hover:text-white transition-colors shadow-sm">
                <FaTwitter size={18} />
              </a>
              <a href="#" onClick={preventNavigation} className="w-10 h-10 rounded bg-dark flex items-center justify-center text-stone-600 hover:bg-primary hover:text-white transition-colors shadow-sm">
                <FaLinkedin size={18} />
              </a>
              <a href="#" onClick={preventNavigation} className="w-10 h-10 rounded bg-dark flex items-center justify-center text-stone-600 hover:bg-primary hover:text-white transition-colors shadow-sm">
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-light font-heading font-semibold text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Our Services', 'Portfolio', 'Latest News', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} onClick={preventNavigation} className="text-stone-600 hover:text-primary transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-light font-heading font-semibold text-lg mb-6 uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-3">
              {[
                'Plumbing Services',
                'AC Maintenance',
                'Soft Cleaning',
                'Deep Cleaning',
                'Painting Services'
              ].map((service) => (
                <li key={service}>
                  <Link to="/services" onClick={preventNavigation} className="text-stone-600 hover:text-primary transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-light font-heading font-semibold text-lg mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                <span className="text-stone-600">123 Eco Innovation Way, Tech District, Dubai, UAE</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <span className="text-stone-600">+971 4 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <span className="text-stone-600">info@primeecotek.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-5 border-t border-stone-300/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-sm">
            &copy; {new Date().getFullYear()} Prime Ecotek. All rights reserved.
          </p>
          <button 
            type="button"
            className="w-10 h-10 rounded bg-dark flex items-center justify-center text-stone-600 hover:bg-primary hover:text-white transition-all hover:-translate-y-1 shadow-sm"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
