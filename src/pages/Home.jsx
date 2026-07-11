import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, Wrench, PhoneCall, CheckCircle, Quote, Star, Clock, ShieldCheck, BadgeCheck, Building2, Bug, Fan, Utensils, Snowflake, SprayCan } from 'lucide-react';

const Home = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const preventNavigation = (event) => event.preventDefault();
  const featuredServices = [
    {
      icon: Bug,
      title: 'PEST CONTROL SERVICE',
      desc: 'Targeted pest control treatments that protect your health, property, and reputation while helping prevent future infestations.',
      image: '/home/services/pest-control.png'
    },
    {
      icon: Droplets,
      title: 'WATER TANK CLEANING SERVICE',
      desc: 'Professional water tank cleaning that helps homes and businesses maintain cleaner, safer water systems across the UAE.',
      image: '/home/services/water-tank-cleaning.png'
    },
    {
      icon: Wrench,
      title: 'GENERAL MAINTENANCE SERVICE',
      desc: 'Dependable general maintenance for residential and commercial properties, delivered by skilled technicians at competitive rates.',
      image: '/home/services/general-maintenance.png'
    },
    {
      icon: Fan,
      title: 'KITCHEN HOOD DUCT EXHAUST CLEANING',
      desc: 'Certified hood, duct, and exhaust cleaning that removes grease buildup, improves airflow, and supports a safer kitchen.',
      image: '/home/services/kitchen-hood-cleaning.png'
    },
    {
      icon: Utensils,
      title: 'GREASE TRAP CLEANING',
      desc: 'Thorough grease trap cleaning that reduces odors, prevents blockages, and keeps commercial kitchens operating efficiently.',
      image: '/home/services/grease-trap-cleaning.png'
    },
    {
      icon: Snowflake,
      title: 'AC MAINTENANCE AND REPAIR',
      desc: 'Reliable AC maintenance and repair focused on efficient cooling, consistent performance, and lasting indoor comfort.',
      image: '/home/services/ac-maintenance-repair.png'
    },
    {
      icon: ShieldCheck,
      title: 'TERMITE CONTROL SERVICE',
      desc: 'Specialist pre- and post-construction anti-termite treatments designed to protect buildings from costly structural damage.',
      image: '/home/services/termite-control.png'
    },
    {
      icon: Building2,
      title: 'FACADE CLEANING SERVICE',
      desc: 'Professional rope-access facade cleaning that restores building exteriors safely, efficiently, and affordably.',
      image: '/home/services/facade-cleaning.png'
    },
    {
      icon: SprayCan,
      title: 'DISINFECTION SERVICE',
      desc: 'Detailed disinfection and sterilization that helps create cleaner, healthier homes, offices, and commercial facilities.',
      image: '/home/services/disinfection.png'
    }
  ];
  const partners = [
    { name: 'NOVA', type: 'Residential Communities' },
    { name: 'AURUM', type: 'Facility Management' },
    { name: 'MIRAGE', type: 'Retail Spaces' },
    { name: 'VELORA', type: 'Private Properties' },
    { name: 'CIVIC', type: 'Commercial Offices' },
    { name: 'LUMEN', type: 'Hospitality Support' }
  ];
  const whyChooseUs = [
    {
      icon: Clock,
      title: 'Fast Dubai Response',
      desc: 'Quick booking for urgent plumbing repairs, AC maintenance, cleaning visits, and painting support across Dubai.'
    },
    {
      icon: ShieldCheck,
      title: 'Trained Service Teams',
      desc: 'Skilled technicians and cleaners who protect your property, communicate clearly, and complete every visit with care.'
    },
    {
      icon: BadgeCheck,
      title: 'Clean, Reliable Results',
      desc: 'Neat workmanship, tidy handovers, and service standards built for homes, offices, villas, apartments, and retail spaces.'
    },
    {
      icon: Building2,
      title: 'Residential & Commercial',
      desc: 'One trusted company in Dubai for plumbing, AC maintenance, soft cleaning, deep cleaning, and painting services.'
    }
  ];
  const testimonials = [
    {
      quote: 'Prime Ecotek handled our AC maintenance and deep cleaning with excellent attention to detail. The team arrived on time and left the apartment spotless.',
      name: 'Ayesha M.',
      role: 'Apartment Owner, Dubai Marina'
    },
    {
      quote: 'We use Prime Ecotek for plumbing and cleaning support across our office. Their response is quick, professional, and easy to coordinate.',
      name: 'Khalid R.',
      role: 'Operations Manager, Business Bay'
    },
    {
      quote: 'The painting work was neat, clean, and finished exactly as promised. It made our villa feel fresh again without any hassle.',
      name: 'Nadia S.',
      role: 'Villa Resident, Jumeirah'
    },
    {
      quote: 'Their plumbing team fixed a leak quickly and kept the work area clean from start to finish.',
      name: 'Omar A.',
      role: 'Homeowner, Arabian Ranches'
    },
    {
      quote: 'The AC service was smooth, clear, and professional. Cooling improved the same day.',
      name: 'Leena K.',
      role: 'Tenant, Downtown Dubai'
    },
    {
      quote: 'We booked soft cleaning for our clinic and the result was consistently tidy and well managed.',
      name: 'Dr. Samir H.',
      role: 'Clinic Manager, Al Barsha'
    },
    {
      quote: 'Prime Ecotek made our move-out deep cleaning simple. The handover inspection went perfectly.',
      name: 'Mariam T.',
      role: 'Resident, JVC'
    },
    {
      quote: 'Fast communication, respectful technicians, and a very clean finish after the maintenance visit.',
      name: 'Rashid P.',
      role: 'Office Admin, DIFC'
    },
    {
      quote: 'They repainted our office walls over the weekend and everything was ready before Monday.',
      name: 'Hana B.',
      role: 'Studio Owner, Al Quoz'
    },
    {
      quote: 'Reliable for regular cleaning and quick maintenance requests. Easy team to work with.',
      name: 'Farah N.',
      role: 'Property Coordinator, Dubai Hills'
    },
    {
      quote: 'The bathroom deep clean was excellent. Details were handled better than expected.',
      name: 'Yusuf M.',
      role: 'Apartment Owner, Deira'
    },
    {
      quote: 'Their team supports our retail space with cleaning and minor repairs. Very dependable.',
      name: 'Sara W.',
      role: 'Retail Manager, City Walk'
    }
  ];
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const currentTestimonial = testimonials[activeTestimonial];
  const showPreviousTestimonial = () => {
    setActiveTestimonial((current) => (current === 0 ? testimonials.length - 1 : current - 1));
  };
  const showNextTestimonial = () => {
    setActiveTestimonial((current) => (current === testimonials.length - 1 ? 0 : current + 1));
  };
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: 'Prime Ecotek',
    description: 'Plumbing, AC maintenance, soft cleaning, deep cleaning, and painting services in Dubai, UAE.',
    areaServed: ['Dubai', 'United Arab Emirates'],
    serviceType: ['Plumbing', 'AC Maintenance', 'Soft Cleaning', 'Deep Cleaning', 'Painting Services'],
    url: 'https://primeecotek.com/',
    telephone: '+97141234567',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dubai',
      addressCountry: 'AE'
    }
  };
  
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="bg-dark min-h-screen">
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[82svh] items-center overflow-hidden pt-24 pb-8 md:min-h-screen md:pt-28 md:pb-16" aria-labelledby="home-hero-title">
        {/* Background elements */}
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <img
            src="/home/hero.png"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#071014]/62"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#071014]/25 via-[#071014]/10 to-[#071014]/45"></div>
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
        </motion.div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-6xl">
            <motion.div initial={false}>
              <p className="text-primary font-heading uppercase tracking-[0.2em] font-semibold mb-4 flex items-center gap-4 text-sm md:text-base">
                <span className="w-12 h-[2px] bg-primary"></span>
                Dubai Home & Commercial Maintenance Experts
              </p>
            </motion.div>
            
            <motion.h1 
              id="home-hero-title"
              initial={false}
              className="text-3xl sm:text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-5 md:mb-8 max-w-5xl"
            >
              Plumbing, AC Maintenance, Cleaning & Painting Services in <span className="text-gradient-primary">Dubai</span>
            </motion.h1>
            
            <motion.p 
              initial={false}
              className="text-base md:text-xl text-white/85 mb-6 md:mb-8 max-w-3xl leading-relaxed"
            >
              Prime Ecotek provides reliable plumbing repairs, AC servicing, soft cleaning, deep cleaning, and professional painting for villas, apartments, offices, and commercial spaces across Dubai.
            </motion.p>

            <motion.ul
              initial={false}
              className="hidden grid-cols-1 gap-3 mb-8 max-w-5xl sm:grid sm:grid-cols-2 lg:grid-cols-3 md:mb-10"
              aria-label="Prime Ecotek service benefits"
            >
              {['Same-day service booking', 'Trained maintenance technicians', 'Residential and commercial support'].map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-white/90 whitespace-nowrap">
                  <CheckCircle className="text-primary shrink-0" size={20} />
                  <span>{benefit}</span>
                </li>
              ))}
            </motion.ul>
            
            <motion.div 
              initial={false}
              className="flex flex-wrap gap-3 mb-4 md:gap-4 md:mb-10"
            >
              <Link to="/contact" onClick={preventNavigation} className="px-8 py-4 bg-primary hover:bg-stone-800 text-white font-medium rounded text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_16px_36px_rgba(111,83,55,0.24)] flex items-center gap-2">
                Get a Free Quote <ArrowRight size={18} />
              </Link>
              <a href="tel:+97141234567" onClick={preventNavigation} className="px-8 py-4 bg-transparent border border-stone-300 hover:border-primary hover:bg-primary text-white font-medium rounded text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 hover:shadow-[0_16px_36px_rgba(111,83,55,0.24)]">
                <PhoneCall size={18} /> Call Now
              </a>
            </motion.div>




          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        >
          <span className="text-xs uppercase tracking-widest text-white/70">Scroll</span>
          <div className="w-[1px] h-12 bg-stone-300 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 48, 0] }} 
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-primary"
            />
          </div>
        </motion.div>
      </section>

      {/* COMPANY INTRO SECTION */}
      <section className="relative overflow-hidden pt-14 pb-20" aria-labelledby="about-prime-ecotek">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
        <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-secondary/40 blur-3xl pointer-events-none"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-12 items-center"
          >
            <div>
              <p className="text-primary font-heading uppercase tracking-[0.25em] font-semibold mb-4 text-sm">
                About Prime Ecotek
              </p>
              <h2 id="about-prime-ecotek" className="text-4xl md:text-6xl font-heading font-bold text-light leading-tight mb-6 max-w-3xl">
                Trusted Company in Dubai.
              </h2>
              <p className="text-lg text-stone-600 leading-relaxed mb-8 max-w-2xl">
                Prime Ecotek is a Dubai-based property maintenance and cleaning company serving homes, villas, apartments, offices, retail spaces, and commercial facilities. Our team provides plumbing repairs, AC maintenance, soft cleaning, deep cleaning, and painting services with dependable scheduling, neat workmanship, and responsive support.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-9">
                {[
                  'Home maintenance in Dubai',
                  'Residential and commercial service',
                  'Plumbing, AC, cleaning, and painting'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 border-t border-stone-300/80 pt-5">
                    <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_0_6px_rgba(220,38,38,0.10)]"></span>
                    <span className="font-heading font-semibold text-light">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" onClick={preventNavigation} className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary transition-all duration-300 hover:gap-4">
                More about us <ArrowRight size={16} />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -left-5 top-8 z-10 hidden rounded-lg bg-primary px-6 py-5 text-white shadow-[0_20px_45px_rgba(220,38,38,0.25)] md:block">
                <p className="text-3xl font-heading font-bold leading-none">24/7</p>
                <p className="text-xs uppercase tracking-[0.22em]">Support Ready</p>
              </div>
              <div className="absolute -right-5 -bottom-5 h-36 w-36 border-r border-b border-primary/35"></div>
              <div className="relative overflow-hidden rounded-lg border border-stone-300/70 bg-dark-card shadow-[0_30px_90px_rgba(86,61,35,0.18)]">
                <img
                  src="/home/story.png"
                  alt="Prime Ecotek maintenance and cleaning services"
                  loading="lazy"
                  decoding="async"
                  className="h-[460px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-5">
                    <div>
                      <p className="font-heading text-3xl font-bold text-white">Dubai</p>
                      <p className="text-sm uppercase tracking-[0.2em] text-white/75">Service Area</p>
                    </div>
                    <div>
                      <p className="font-heading text-3xl font-bold text-white">5</p>
                      <p className="text-sm uppercase tracking-[0.2em] text-white/75">Core Services</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 border-y border-stone-300/60 bg-dark-card/70 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(155,106,58,0.12),transparent_28%,transparent_72%,rgba(122,143,106,0.10))]"></div>
        <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/60 to-transparent"></div>
        <div className="absolute left-1/2 bottom-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 relative z-10"
          >
            {[
              { num: '25+', label: 'Years Experience' },
              { num: '500+', label: 'Projects Delivered' },
              { num: '15+', label: 'Industries Served' },
              { num: '100%', label: 'Client Satisfaction' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="group relative overflow-hidden rounded-lg border border-stone-300/70 bg-dark/70 p-5 md:p-7 text-center shadow-[0_18px_60px_rgba(86,61,35,0.10)] transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:bg-[#FFF9EF]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-70"></div>
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                <div className="relative">
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-light mb-3 leading-none">{stat.num}</h3>
                  <div className="mx-auto mb-3 h-px w-12 bg-primary/60"></div>
                  <p className="text-xs md:text-sm text-stone-600 uppercase tracking-[0.18em] leading-relaxed">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="relative pt-14 pb-20">
        <div className="absolute right-0 top-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="container mx-auto px-6 md:px-12">
          <div
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
          >
            <div className="max-w-2xl">
              <h2 className="text-primary font-heading uppercase tracking-[0.3em] font-semibold mb-4">Our Services</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-light leading-tight">
                Complete Property Maintenance <br/> Services in Dubai
              </h3>
            </div>
            <Link to="/services" onClick={preventNavigation} className="text-light hover:text-primary transition-colors flex items-center gap-2 uppercase tracking-wider text-sm">
              View All Services <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, i) => (
              <article
                key={service.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-stone-300/70 bg-dark-card shadow-[0_22px_65px_rgba(86,61,35,0.12)] transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_28px_80px_rgba(86,61,35,0.18)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-200">
                  <img
                    src={service.image}
                    alt={`${service.title.toLowerCase()} in the UAE`}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"></div>
                  <div className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-primary text-white shadow-[0_14px_34px_rgba(0,0,0,0.22)]">
                    <service.icon size={25} strokeWidth={1.8} />
                  </div>
                  <span className="absolute bottom-5 right-5 font-heading text-4xl font-bold leading-none text-white/80">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h4 className="mb-4 min-h-[3.5rem] text-xl font-heading font-semibold leading-snug text-light transition-colors duration-300 group-hover:text-primary">{service.title}</h4>
                  <p className="mb-7 flex-1 text-base leading-relaxed text-stone-600">{service.desc}</p>
                  <Link to="/services" onClick={preventNavigation} className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-stone-700 transition-all duration-300 group-hover:text-primary">
                    Learn more <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="relative overflow-hidden bg-[#f6ead8] py-24" aria-labelledby="why-choose-us-title">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(220,38,38,0.08),transparent_28%,rgba(138,155,116,0.14))] pointer-events-none"></div>
        <div className="absolute left-0 top-16 h-px w-full bg-gradient-to-r from-transparent via-primary/25 to-transparent"></div>
        <div className="container relative z-10 mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <motion.div variants={fadeIn} className="lg:sticky lg:top-28">
              <p className="mb-5 font-heading text-sm font-bold uppercase tracking-[0.34em] text-primary">
                Why Choose Us
              </p>
              <h2 id="why-choose-us-title" className="mb-6 max-w-2xl font-heading text-4xl font-bold leading-tight text-light md:text-5xl">
                Why Dubai homeowners and businesses choose Prime Ecotek.
              </h2>
              <p className="max-w-xl text-lg leading-relaxed text-stone-700">
                Prime Ecotek brings plumbing, AC maintenance, soft cleaning, deep cleaning, and painting services together under one dependable Dubai team, making property care simpler, faster, and cleaner.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                {['Plumbing Dubai', 'AC Maintenance Dubai', 'Cleaning Services Dubai', 'Painting Services Dubai'].map((keyword) => (
                  <span key={keyword} className="border border-primary/25 bg-white/45 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-light">
                    {keyword}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div variants={staggerContainer} className="space-y-5">
              {whyChooseUs.map((item, i) => (
                <motion.article
                  key={item.title}
                  variants={fadeIn}
                  className="group grid gap-5 border-t border-stone-300/80 py-7 transition-colors duration-300 hover:border-primary md:grid-cols-[88px_1fr]"
                >
                  <div className="flex items-center gap-4 md:block">
                    <span className="font-heading text-4xl font-bold leading-none text-primary/30">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-[0_14px_34px_rgba(220,38,38,0.22)] transition-transform duration-300 group-hover:scale-105 md:mt-5">
                      <item.icon size={22} />
                    </span>
                  </div>
                  <div>
                    <h3 className="mb-3 font-heading text-2xl font-semibold text-light">
                      {item.title}
                    </h3>
                    <p className="max-w-2xl text-base leading-relaxed text-stone-700">
                      {item.desc}
                    </p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section className="relative overflow-hidden bg-[#fffaf2] pt-10 pb-16 md:pt-12 md:pb-20" aria-labelledby="partners-title">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(220,38,38,0.04),transparent_18%,transparent_82%,rgba(220,38,38,0.04))] pointer-events-none"></div>
        <div className="relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="mx-auto mb-12 max-w-4xl px-6 text-center md:px-12"
          >
            <h2 id="partners-title" className="text-primary font-heading text-sm font-bold uppercase tracking-[0.45em] md:text-base">
              Powering Services for Growing Brands
            </h2>
          </motion.div>

          <div className="relative overflow-hidden border-y border-stone-200/80 py-10">
            <motion.div
              animate={{ x: ['0%', '-33.333%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="flex w-max items-center justify-start gap-14 px-6 md:gap-24 md:px-12"
            >
              {[...partners, ...partners, ...partners].map((partner, i) => (
                <h3
                  key={`${partner.name}-${i}`}
                  className="shrink-0 font-heading text-xl font-black uppercase tracking-[0.22em] text-black md:text-2xl lg:text-3xl"
                >
                  {partner.name}
                </h3>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="relative overflow-hidden border-y border-stone-300/60 bg-dark-card/70 pt-14 pb-24" aria-labelledby="testimonials-title">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(155,106,58,0.12),transparent_28%,transparent_72%,rgba(122,143,106,0.10))] pointer-events-none"></div>
        <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/60 to-transparent"></div>
        <div className="absolute left-1/2 bottom-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
        <div className="absolute -right-24 bottom-[-180px] h-[420px] w-[560px] rounded-[50%] border border-stone-300/60"></div>
        <div className="absolute -right-10 bottom-[-120px] h-[300px] w-[420px] rounded-[50%] border border-dashed border-stone-300/80"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="mx-auto max-w-5xl text-center"
          >
            <p className="text-primary font-heading uppercase tracking-[0.4em] font-bold mb-5 text-sm">
              Client Experiences
            </p>
            <h2 id="testimonials-title" className="text-3xl md:text-5xl font-heading font-semibold italic text-black leading-tight mb-12">
              What Our Clients Say
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto max-w-7xl px-0 lg:px-24"
          >
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={showPreviousTestimonial}
              className="absolute left-0 top-28 hidden h-14 w-14 items-center justify-center border border-stone-300 bg-white/70 text-black transition-colors hover:border-primary hover:text-primary lg:flex"
            >
              <ArrowRight className="rotate-180" size={22} />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={showNextTestimonial}
              className="absolute right-0 top-28 hidden h-14 w-14 items-center justify-center border border-stone-300 bg-white/70 text-black transition-colors hover:border-primary hover:text-primary lg:flex"
            >
              <ArrowRight size={22} />
            </button>

            <div className="mx-auto max-w-4xl text-center">
              <Quote className="mx-auto mb-6 text-primary/15" size={44} />
              <div className="mb-6 flex justify-center gap-1" aria-label="5 star review">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="fill-primary text-primary" size={18} />
                ))}
              </div>
              <motion.div
                key={`${currentTestimonial.name}-${activeTestimonial}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <p className="font-heading text-xl italic leading-relaxed text-black md:text-2xl">
                  "{currentTestimonial.quote}"
                </p>
                <div className="mt-14">
                  <p className="font-heading text-xl font-bold text-black">- {currentTestimonial.name}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.24em] text-stone-500">{currentTestimonial.role}</p>
                </div>
              </motion.div>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                {String(activeTestimonial + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
              </p>
              <div className="mt-10 flex justify-center gap-3 lg:hidden">
                <button type="button" aria-label="Previous testimonial" onClick={showPreviousTestimonial} className="flex h-10 w-10 items-center justify-center border border-stone-300 bg-white/70 text-black">
                  <ArrowRight className="rotate-180" size={18} />
                </button>
                <button type="button" aria-label="Next testimonial" onClick={showNextTestimonial} className="flex h-10 w-10 items-center justify-center border border-stone-300 bg-white/70 text-black">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative overflow-hidden py-24" aria-labelledby="dubai-services-cta-title">
        <div className="absolute inset-0 bg-[#24170f]">
          <div className="absolute inset-0 bg-[url('/home/CTA.png')] bg-cover bg-center opacity-55"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/58 to-black/76"></div>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-6 text-center md:px-12">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            id="dubai-services-cta-title"
            className="mx-auto mb-6 max-w-5xl font-heading text-4xl font-bold leading-tight text-white md:text-5xl"
          >
            Book Plumbing, AC Maintenance, Cleaning & Painting Services in Dubai
          </motion.h2>
          <motion.p 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-white/82"
          >
            Prime Ecotek helps Dubai homes, villas, apartments, offices, shops, and commercial facilities with reliable plumbing repairs, AC servicing, soft cleaning, deep cleaning, and painting support.
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="mb-10 flex flex-wrap justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/72"
          >
            <span>Dubai Plumbing</span>
            <span className="text-primary">/</span>
            <span>AC Maintenance Dubai</span>
            <span className="text-primary">/</span>
            <span>Deep Cleaning Dubai</span>
            <span className="text-primary">/</span>
            <span>Painting Services Dubai</span>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact" onClick={preventNavigation} className="inline-flex items-center justify-center gap-3 bg-primary px-9 py-4 font-heading text-sm font-bold uppercase tracking-widest text-white shadow-[0_18px_42px_rgba(220,38,38,0.28)] transition-colors hover:bg-white hover:text-primary">
              Get a Free Quote <ArrowRight size={18} />
            </Link>
            <a href="tel:+97141234567" onClick={preventNavigation} className="inline-flex items-center justify-center gap-3 border border-white/35 px-9 py-4 font-heading text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-primary hover:text-primary">
              <PhoneCall size={18} /> Call Prime Ecotek
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
