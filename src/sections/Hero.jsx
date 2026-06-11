import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HiArrowRight, HiPlay, HiCheckCircle } from 'react-icons/hi';
import { HiStar } from 'react-icons/hi2';
import Button from '../components/ui/Button';

const PROJECTS = [
  { name: 'E-Commerce Platform', pct: 87, color: '#FF6B35' },
  { name: 'Mobile Banking App',  pct: 64, color: '#E91E8C' },
  { name: 'ERP Integration',     pct: 95, color: '#6C63FF' },
];

const TECH = ['React', 'Node.js', 'AWS', 'Flutter', 'Python', 'Docker'];

const HERO_STATS = [
  { v: '20+',  l: 'Years Experience' },
  { v: '300+', l: 'Happy Clients' },
  { v: '97%',  l: '5-Star Rated' },
  { v: '500+', l: 'Projects Done' },
];

const HeroVisual = () => (
  <div className="relative w-full flex flex-col items-center lg:items-end">
    <div className="relative w-full flex items-center justify-center lg:justify-end">

    {/* Glow behind the card */}
    <div className="absolute w-80 h-80 rounded-full blur-[90px] pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(255,107,53,0.22) 0%, transparent 70%)', top: '10%', right: '5%' }} />

    {/* Main dashboard card */}
    <motion.div
      initial={{ opacity: 0, x: 40, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-sm rounded-3xl p-5 border border-white/10"
      style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(28px)' }}
    >
      {/* Card header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-white font-bold text-sm font-heading">Active Projects</p>
          <p className="text-white/40 text-xs mt-0.5">Live delivery status</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-400 text-xs font-semibold">12 Active</span>
        </div>
      </div>

      {/* Progress bars */}
      <div className="space-y-4 mb-5">
        {PROJECTS.map((p, i) => (
          <div key={p.name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-white/70 text-xs font-medium">{p.name}</span>
              <span className="text-white/50 text-xs font-bold">{p.pct}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${p.pct}%` }}
                transition={{ duration: 1.2, delay: 0.7 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${p.color}CC, ${p.color})` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Tech stack pills */}
      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/8">
        {TECH.map(t => (
          <span key={t}
            className="px-2.5 py-1 rounded-lg text-[10px] font-semibold text-white/50 border border-white/8"
            style={{ background: 'rgba(255,255,255,0.04)' }}>
            {t}
          </span>
        ))}
      </div>
    </motion.div>

    {/* Floating review card — top-left of main card */}
    <motion.div
      initial={{ opacity: 0, scale: 0.8, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.9 }}
      className="absolute -top-6 -left-4 z-20 px-4 py-3 rounded-2xl border border-white/12 shadow-xl"
      style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(20px)', animation: 'floatSlow 5s ease-in-out infinite' }}
    >
      <div className="flex gap-0.5 mb-1">
        {[...Array(5)].map((_, i) => <HiStar key={i} size={11} className="text-amber-400" />)}
      </div>
      <p className="text-white text-xs font-semibold leading-snug">"Exceptional work!"</p>
      <p className="text-white/35 text-[10px] mt-0.5">— Sarah M., CEO</p>
    </motion.div>

    {/* Floating success badge — bottom-left */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.1 }}
      className="absolute -bottom-5 -left-6 z-20 flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-emerald-500/20 shadow-lg"
      style={{ background: 'rgba(16,185,129,0.08)', backdropFilter: 'blur(20px)' }}
    >
      <HiCheckCircle size={18} className="text-emerald-400 shrink-0" />
      <div>
        <p className="text-white text-xs font-bold leading-none">On-time delivery</p>
        <p className="text-white/40 text-[10px] mt-0.5">98% of all projects</p>
      </div>
    </motion.div>

    {/* Floating review — right side, mid */}
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 1.3 }}
      className="absolute top-1/3 -right-8 z-20 px-4 py-3 rounded-2xl border border-white/12 shadow-xl"
      style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(20px)', animation: 'floatSlow 6s ease-in-out infinite 1s' }}
    >
      <div className="flex gap-0.5 mb-1">
        {[...Array(5)].map((_, i) => <HiStar key={i} size={11} className="text-amber-400" />)}
      </div>
      <p className="text-white text-xs font-semibold leading-snug">"Best decision ever!"</p>
      <p className="text-white/35 text-[10px] mt-0.5">— Raj K., CTO</p>
    </motion.div>

    {/* Project delivered ping — top-right */}
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 1.5 }}
      className="absolute -top-4 -right-6 z-20 flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border border-purple-500/20 shadow-lg"
      style={{ background: 'rgba(108,99,255,0.10)', backdropFilter: 'blur(20px)', animation: 'floatSlow 7s ease-in-out infinite 0.5s' }}
    >
      <div className="w-7 h-7 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">
        <HiCheckCircle size={14} className="text-purple-400" />
      </div>
      <div>
        <p className="text-white text-xs font-bold leading-none">Delivered!</p>
        <p className="text-purple-300/60 text-[10px] mt-0.5">Healthcare Portal</p>
      </div>
    </motion.div>

    {/* ISO badge — bottom-right */}
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.7 }}
      className="absolute -bottom-4 -right-5 z-20 flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border border-orange-500/20 shadow-lg"
      style={{ background: 'rgba(255,107,53,0.08)', backdropFilter: 'blur(20px)' }}
    >
      <div className="w-7 h-7 rounded-xl gradient-bg flex items-center justify-center shrink-0">
        <span className="text-white text-[9px] font-black">ISO</span>
      </div>
      <div>
        <p className="text-white text-xs font-bold leading-none">ISO Certified</p>
        <p className="text-white/40 text-[10px] mt-0.5">9001 · 27001</p>
      </div>
    </motion.div>
  </div>

    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.85 }}
      className="relative z-10 mt-16 w-full max-w-lg overflow-hidden rounded-3xl p-px shadow-2xl shadow-orange-500/10"
      style={{ background: 'linear-gradient(135deg, rgba(255,107,53,0.75), rgba(233,30,140,0.45), rgba(108,99,255,0.75))' }}
    >
      <div
        className="grid grid-cols-4 gap-4 rounded-[23px] px-5 py-5"
        style={{ background: 'rgba(11,16,32,0.86)', backdropFilter: 'blur(20px)', boxShadow: 'inset 0 1px 24px rgba(255,255,255,0.08)' }}
      >
        {HERO_STATS.map(({ v, l }) => (
          <div key={l} className="text-center">
            <div className="text-2xl font-black text-white font-heading">{v}</div>
            <div className="text-xs text-gray-500 mt-1 leading-tight">{l}</div>
          </div>
        ))}
      </div>
    </motion.div>
  </div>
);

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y       = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };
  const item = {
    hidden: { opacity: 0, y: 40 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center overflow-hidden" style={{ background: '#0B1020' }}>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none" />

      {/* Orbs */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-160 h-160 rounded-full blur-[120px] animate-orb"
          style={{ background: 'radial-gradient(circle, rgba(255,107,53,0.38) 0%, transparent 70%)' }} />
        <div className="absolute -bottom-20 right-0 w-130 h-130 rounded-full blur-[100px] animate-orb-slow"
          style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.32) 0%, transparent 70%)' }} />
        <div className="absolute top-1/3 right-1/3 w-90 h-90 rounded-full blur-[80px] animate-orb-fast"
          style={{ background: 'radial-gradient(circle, rgba(233,30,140,0.22) 0%, transparent 70%)' }} />
      </motion.div>

      {/* Subtle floating shapes */}
      <div className="absolute top-28 right-1/4 w-24 h-24 rounded-3xl border border-white/10 animate-float"
        style={{ background: 'rgba(255,107,53,0.06)' }} />
      <div className="absolute bottom-28 left-1/3 w-16 h-16 rounded-full border border-white/6 animate-spin-slow"
        style={{ animationDirection: 'reverse' }} />

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-32 pb-28">

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-10 items-start">

            {/* ── Left column ── */}
            <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-3">

              {/* Badge */}
              <motion.div variants={item}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border border-white/10 bg-white/5 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm text-gray-300 font-medium">Trusted by 300+ businesses worldwide</span>
                  <span className="text-gray-600 mx-1">·</span>
                  <span className="text-sm gradient-text font-semibold">Since 2003</span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1 variants={item}
                className="font-heading font-black text-5xl sm:text-6xl lg:text-5xl xl:text-[62px] leading-[1.04] tracking-tight mb-7 text-white">
                Unlock Your{' '}
                <span className="gradient-text">Business</span>
                <br className="hidden sm:block" />
                {' '}<span className="gradient-text">Potential</span> with
                <br className="hidden sm:block" />
                {' '}Premium Software Solutions
              </motion.h1>

              {/* Sub */}
              <motion.p variants={item}
                className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl mb-10">
                e-Biz Technocrats delivers cutting-edge IT solutions — custom software, mobile apps, digital marketing, and IT infrastructure — empowering businesses to thrive digitally since 2003.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-14">
                <Button href="#services" variant="primary" size="lg">
                  Explore Services <HiArrowRight />
                </Button>
                <Button href="#contact" variant="ghost" size="lg">
                  Contact Us
                </Button>
                <a href="#portfolio"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                  <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-orange-500/60 transition-colors">
                    <HiPlay size={14} className="text-white ml-0.5" />
                  </span>
                  <span className="text-sm font-medium">View Our Work</span>
                </a>
              </motion.div>
            </motion.div>

            {/* ── Right column ── */}
            <div className="hidden lg:flex lg:col-span-2 items-start justify-center relative pt-16">
              <HeroVisual />
            </div>

          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="text-[10px] text-gray-500 tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-linear-to-b from-gray-500 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
