import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiArrowRight, HiTag } from 'react-icons/hi2';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import { PORTFOLIO } from '../data/index';

const BADGE_COLORS = ['blue', 'purple', 'green', 'orange', 'pink', 'amber'];

const ProjectCard = ({ project, index }) => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-white/8 ${
        isEven ? '' : 'lg:[direction:rtl]'
      }`}
      style={{ background: 'rgba(255,255,255,0.04)' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-video lg:aspect-auto min-h-64"
        style={{ direction: 'ltr' }}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(11,16,32,0.8))' }} />
        {/* Category pill */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold glass text-white">
            <HiTag size={11} /> {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 lg:p-8 flex flex-col justify-center" style={{ direction: 'ltr' }}>
        <div className="mb-1.5">
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: project.color }}>
            {project.client}
          </span>
        </div>

        <h3 className="font-heading font-bold text-xl lg:text-2xl text-white mb-3 leading-tight">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t, i) => (
              <span key={t}
                className="px-3 py-1 rounded-lg text-xs font-semibold border border-white/10 text-gray-300"
                style={{ background: 'rgba(255,255,255,0.06)' }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        <motion.a
          href="#contact"
          whileHover={{ x: 4 }}
          className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
          style={{ color: project.color }}
        >
          View Case Study <HiArrowRight size={15} />
        </motion.a>
      </div>
    </motion.div>
  );
};

const Portfolio = () => (
  <section id="portfolio" className="relative overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20" style={{ background: '#0B1020' }}>
    <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ height: '72px', zIndex: 1 }}>
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
        <path d="M0,72 Q720,0 1440,72 L1440,0 L0,0 Z" fill="#F8FAFC" />
      </svg>
    </div>

    <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
      <div className="mb-10">
        <SectionHeader
          badge="Our Work"
          title="Projects That Drive"
          highlight="Results"
          subtitle="A selection of our most impactful work — each project delivering measurable value for our clients."
          light
        />
      </div>

      <div className="space-y-6">
        {PORTFOLIO.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-12 text-center"
      >
        <a href="#contact"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/15 text-white font-semibold hover:bg-white/8 transition-colors">
          Start Your Project <HiArrowRight />
        </a>
      </motion.div>
    </div>
  </section>
);

export default Portfolio;
