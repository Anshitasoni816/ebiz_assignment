import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SectionHeader = ({ badge, title, highlight, subtitle, align = 'center', light = false }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`${align === 'center' ? 'text-center mx-auto' : ''} max-w-3xl`}
    >
      {badge && (
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5 border ${
          light ? 'bg-white/10 text-orange-300 border-white/20' : 'bg-orange-50 text-orange-600 border-orange-100'
        }`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          {badge}
        </div>
      )}

      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6 font-heading ${
        light ? 'text-white' : 'text-gray-900'
      }`}>
        {title}
        {highlight && (
          <>
            {' '}
            <span className="relative inline-block">
              <span className="gradient-text">{highlight}</span>
              <svg
                viewBox="0 0 120 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute -bottom-4 left-0 w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="arch-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%"   stopColor="#FF6B35" />
                    <stop offset="50%"  stopColor="#E91E8C" />
                    <stop offset="100%" stopColor="#6C63FF" />
                  </linearGradient>
                </defs>
                <path
                  d="M 4 11 Q 60 1 116 11"
                  stroke="url(#arch-grad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed ${light ? 'text-gray-400' : 'text-gray-500'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
