import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiCheckBadge, HiGlobeAlt, HiLightBulb } from 'react-icons/hi2';
import SectionHeader from '../components/ui/SectionHeader';
import { useCountUp } from '../hooks/useCountUp';
import { STATS, INDUSTRIES } from '../data/index';

const StatCard = ({ stat, index }) => {
  const [count, ref] = useCountUp(stat.value, 2200);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center p-5 rounded-3xl bg-white border border-gray-100 shadow-sm"
    >
      <div className="text-4xl lg:text-5xl font-black font-heading gradient-text mb-1">
        {count}{stat.suffix}
      </div>
      <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
    </motion.div>
  );
};

const About = () => {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const features = [
    { Icon: HiCheckBadge, text: 'ISO certified quality-first delivery' },
    { Icon: HiGlobeAlt,   text: 'Global offices in India, Australia & UK' },
    { Icon: HiLightBulb,  text: 'Agile, collaborative, iterative methodology' },
  ];

  return (
    <section id="about" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Left */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeader
              badge="Our Story"
              title="Empowering Businesses"
              highlight="Since 2003"
              align="left"
            />

            <p className="text-gray-500 leading-relaxed mb-4 mt-2">
              <strong className="text-gray-800">E-BIZ TECHNOCRATS (P) LIMITED</strong> was founded in 2003 with one mission: deliver cutting-edge IT solutions that empower businesses to thrive digitally. From custom software and web applications to mobile app development, we've been the trusted technology partner for organisations across India and the globe.
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              We take a collaborative, problem-solving approach — utilising iterative, agile methodologies to ensure every solution is precisely aligned with your business goals, delivered on time, and built for the future.
            </p>

            <div className="space-y-2.5 mb-6">
              {features.map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-white" />
                  </div>
                  <span className="text-gray-700 text-sm font-medium">{text}</span>
                </div>
              ))}
            </div>

          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => <StatCard key={s.label} stat={s} index={i} />)}
            </div>

            {/* Review social proof */}
            <div className="p-5 rounded-2xl bg-linear-to-br from-orange-50 via-pink-50/40 to-purple-50/30 border border-orange-100/60 flex items-center gap-4">
              <div className="shrink-0">
                <div className="flex -space-x-2 mb-2">
                  {['GC','DS','JT','MV'].map((init, i) => (
                    <div key={i} className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-white text-[11px] font-bold border-2 border-white">
                      {init}
                    </div>
                  ))}
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-bold text-gray-900 text-lg font-heading">300+ Glowing Reviews</p>
                <p className="text-gray-500 text-sm leading-snug">97 out of 100 clients rated us 5 stars on Google & Clutch</p>
              </div>
            </div>

            {/* Industries that We Serve */}
            <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Industries We Serve</p>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map(ind => (
                  <span key={ind}
                    className="px-3 py-1.5 text-xs font-medium bg-gray-50 text-gray-600 rounded-lg border border-gray-100 hover:border-orange-200 hover:text-orange-600 transition-colors cursor-default">
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;


