import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="bg-dark min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h2 className="text-primary font-heading uppercase tracking-[0.3em] font-semibold mb-4">Our Story</h2>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-8">
            Pioneers in <span className="text-gradient-primary">Environmental</span> Engineering
          </h1>
          <p className="text-xl text-gray-400 mb-10 leading-relaxed">
            PRIME ECOTEK is a leading provider of innovative and sustainable environmental engineering solutions. With decades of experience, we tackle the most complex challenges in water treatment, air pollution, and industrial sustainability.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
