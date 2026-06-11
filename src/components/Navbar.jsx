import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { NAV_LINKS } from '../data/index';

const Logo = () => (
  <a href="#hero" className="flex items-center shrink-0">
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      background: 'rgba(255,255,255,0.96)',
      borderRadius: '12px', padding: '4px 10px',
      boxShadow: '0 10px 28px rgba(0,0,0,0.16)',
    }}>
      <img
        src="https://ebiztechnocrats.com/img/logo.jpg"
        alt="e-Biz Technocrats"
        style={{ height: '34px', width: 'auto', objectFit: 'contain' }}
      />
    </span>
  </a>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 inset-x-0 z-50 bg-transparent px-3 pt-3 transition-all duration-500"
      >
        <div
          className={`max-w-7xl mx-auto px-4 lg:px-5 flex items-center justify-between rounded-2xl border transition-all duration-500 ${
            scrolled
              ? 'border-white/35 bg-white/76 shadow-xl shadow-slate-950/10'
              : 'border-white/10 bg-white/7 shadow-2xl shadow-black/15'
          }`}
          style={{ height: '66px', backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)' }}
        >
          <Logo />

          {/* Desktop nav */}
          <nav className={`hidden lg:flex items-center gap-1 rounded-full border px-1.5 py-1 transition-colors ${
            scrolled ? 'border-slate-900/8 bg-slate-900/5' : 'border-white/10 bg-white/6'
          }`}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActive(link.href)}
                className={`relative px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                  scrolled
                    ? 'text-slate-600 hover:text-slate-950 hover:bg-white/80'
                    : 'text-white/74 hover:text-white hover:bg-white/12'
                } ${active === link.href ? (scrolled ? 'bg-white text-orange-600 shadow-sm' : 'bg-white/14 text-white') : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+918962733774"
              className={`text-sm font-semibold transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-950' : 'text-white/72 hover:text-white'}`}
            >
              +91-8962733774
            </a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                scrolled
                  ? 'gradient-bg text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35'
                  : 'border border-white/18 bg-white text-slate-950 shadow-xl shadow-white/10 hover:bg-white/90'
              }`}
            >
              Get Started
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              scrolled ? 'text-slate-900 hover:bg-white/70' : 'text-white hover:bg-white/10'
            }`}
          >
            {open ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col text-white"
            style={{ background: 'rgba(11,16,32,0.96)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
          >
            <div className="flex items-center justify-between px-5 h-18 border-b border-white/10" style={{ height: '72px' }}>
              <Logo />
              <button onClick={() => setOpen(false)} className="p-2 rounded-xl hover:bg-white/10 text-white">
                <HiX size={22} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.35 }}
                  className="flex items-center justify-between py-4 px-4 text-lg font-semibold text-white rounded-2xl hover:bg-white/8 transition-colors border-b border-white/8 last:border-0"
                >
                  {link.label}
                  <span className="text-gray-300">›</span>
                </motion.a>
              ))}
            </nav>

            <div className="px-5 py-6 border-t border-white/10 space-y-3">
              <a href="tel:+918962733774" className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-white/12 text-white/75 font-medium text-sm">
                +91-8962733774
              </a>
              <a href="#contact" onClick={() => setOpen(false)} className="flex items-center justify-center py-4 px-6 rounded-2xl gradient-bg text-white font-semibold text-base">
                Get Started →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
