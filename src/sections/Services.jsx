import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiCodeBracket, HiServer, HiChartBarSquare, HiUsers, HiAcademicCap, HiCpuChip, HiArrowRight, HiCheckCircle } from 'react-icons/hi2';
import SectionHeader from '../components/ui/SectionHeader';
import { SERVICES } from '../data/index';

const ICONS = {
  code:    HiCodeBracket,
  server:  HiServer,
  trending: HiChartBarSquare,
  users:   HiUsers,
  book:    HiAcademicCap,
  chip:    HiCpuChip,
};

const ServiceCard = ({ service, index }) => {
  const ref  = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = ICONS[service.icon] || HiServer;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300 flex flex-col"
    >
      {/* Top gradient accent */}
      <div className="absolute top-0 inset-x-8 h-px rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: service.gradient }} />

      {/* Icon */}
      <motion.div
        whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
        transition={{ duration: 0.4 }}
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: service.color + '15' }}
      >
        <Icon size={28} style={{ color: service.color }} />
      </motion.div>

      <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">{service.title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{service.description}</p>

      <ul className="space-y-2 mb-4">
        {service.subcategories.slice(0, 4).map(sub => (
          <li key={sub} className="flex items-center gap-2.5 text-sm text-gray-600">
            <HiCheckCircle size={15} style={{ color: service.color }} className="shrink-0" />
            {sub}
          </li>
        ))}
        {service.subcategories.length > 4 && (
          <li className="text-xs text-gray-400 pl-6">+{service.subcategories.length - 4} more services</li>
        )}
      </ul>

      <a href="#contact" className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
        style={{ color: service.color }}>
        Learn more
        <HiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </a>
    </motion.div>
  );
};

const Services = () => (
  <section id="services" className="py-16 lg:py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <div className="mb-10">
        <SectionHeader
          badge="What We Do"
          title="Comprehensive IT"
          highlight="Solutions"
          subtitle="From custom software and mobile apps to digital marketing and IT infrastructure — end-to-end technology services that drive real business results."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-12 text-center"
      >
        <a href="#contact"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl gradient-bg text-white font-semibold shadow-lg shadow-orange-500/20 hover:opacity-90 transition-opacity">
          Discuss Your Project <HiArrowRight />
        </a>
      </motion.div>
    </div>
  </section>
);

export default Services;
