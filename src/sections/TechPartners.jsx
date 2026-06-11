import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';
import { TECH_PARTNERS } from '../data/index';

const PartnerCard = ({ partner, index }) => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, scale: 1.04 }}
      className="group cursor-default"
    >
      {/* Gradient border wrapper — 2px gradient ring */}
      <div
        className="p-0.5 rounded-3xl shadow-sm group-hover:shadow-lg transition-shadow duration-300"
        style={{ background: 'linear-gradient(135deg, #FF6B35 0%, #E91E8C 50%, #6C63FF 100%)' }}
      >
        {/* White inner card */}
        <div className="bg-white rounded-[22px] flex flex-col items-center justify-between gap-3 px-4 py-5">

          {/* Logo */}
          <div className="w-full flex items-center justify-center" style={{ height: '100px' }}>
            {partner.logo ? (
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                style={{ height: '110px', width: '100%', objectFit: 'contain' }}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-c7enter justify-center">
                <span className="text-[10px] font-bold text-gray-400 text-center leading-tight px-1">
                  {partner.name.slice(0, 4).toUpperCase()}
                </span>
              </div>
            )}
          </div>

          {/* Name */}
          <p className="text-xs font-semibold text-gray-600 text-center leading-tight">
            {partner.name}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const TechPartners = () => (
  <section id="partners" className="py-16 lg:py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">

      <div className="mb-10">
        <SectionHeader
          badge="Technology Partners"
          title="Powered by World-Class"
          highlight="Partners"
          subtitle="We collaborate with global technology leaders to deliver solutions built on the most trusted platforms in the industry."
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {TECH_PARTNERS.map((partner, i) => (
          <PartnerCard key={partner.name + i} partner={partner} index={i} />
        ))}
      </div>

      {/* Bottom trust strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-10 pt-8 border-t border-gray-100 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
      >
        {['ISO Certified', 'Agile Delivery', '20+ Years Experience', 'Global Offices', '97% 5-Star Rated'].map(tag => (
          <div key={tag} className="flex items-center gap-2 text-sm text-gray-500">
            <span className="w-1.5 h-1.5 rounded-full gradient-bg shrink-0" />
            {tag}
          </div>
        ))}
      </motion.div>
/ <motion.div> </motion.div>
    </div>
  </section>
);

export default TechPartners;
