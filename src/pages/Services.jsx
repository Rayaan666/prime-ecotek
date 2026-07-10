import { motion } from 'framer-motion';

const Services = () => {
  return (
    <div className="bg-dark min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-primary font-heading uppercase tracking-[0.3em] font-semibold mb-4">Our Expertise</h2>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-8">
            Advanced <span className="text-gradient-primary">Engineering</span> Services
          </h1>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
