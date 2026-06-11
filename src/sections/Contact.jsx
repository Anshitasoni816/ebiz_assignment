import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiPhone, HiEnvelope, HiMapPin,
  HiCheckCircle, HiArrowRight,
  HiClock, HiShieldCheck, HiStar,
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { OFFICES } from '../data/index';

const SERVICES_LIST = [
  'Software Development', 'IT Solution', 'Digital Marketing',
  'Sourcing & Hiring', 'Education', 'IT Infrastructure', 'Other',
];

const inputCls =
  'w-full px-4 py-3 rounded-xl border border-white/10 bg-white/6 text-sm text-white ' +
  'placeholder:text-white/25 focus:outline-none focus:border-orange-400/60 ' +
  'focus:ring-2 focus:ring-orange-400/15 transition-all';

const TRUST_PILLS = [
  { icon: HiClock,       label: '< 24h Response' },
  { icon: HiShieldCheck, label: 'NDA Available' },
  { icon: HiStar,        label: 'Free Consultation' },
];

const Contact = () => {
  const india = OFFICES.find(o => o.primary);
  const [form, setForm]     = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setStatus('loading');
    await new Promise(r => setTimeout(r, 1600));
    setStatus('success');
  };

  return (
    <section id="contact" className="relative overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20"
      style={{ background: '#0B1020' }}>

      {/* Arch divider — blends in from the section above */}
      <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ height: '72px', zIndex: 1 }}>
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
          <path d="M0,72 Q720,0 1440,72 L1440,0 L0,0 Z" fill="#F8FAFC" />
        </svg>
      </div>

      {/* Background glow orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FF6B35, transparent 70%)' }} />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6C63FF, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-white/50 uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-5">
            Have Any Question?{' '}
            <span className="relative inline-block">
              <span className="gradient-text">Mail us</span>
              <svg viewBox="0 0 120 14" fill="none" xmlns="http://www.w3.org/2000/svg"
                className="absolute -bottom-4 left-0 w-full" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="arch-grad-contact" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%"   stopColor="#FF6B35" />
                    <stop offset="50%"  stopColor="#E91E8C" />
                    <stop offset="100%" stopColor="#6C63FF" />
                  </linearGradient>
                </defs>
                <path d="M 4 11 Q 60 1 116 11" stroke="url(#arch-grad-contact)" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="text-white/40 text-base max-w-lg mx-auto">
            Tell us about your project. Our team responds within 24 hours.
          </p>

          {/* Trust pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
            {TRUST_PILLS.map(({ icon: Icon, label }) => (
              <div key={label}
                className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/8 bg-white/4 text-white/60 text-sm font-medium">
                <Icon size={13} className="text-orange-400" />
                {label}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">

          {/* ── Left column ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-3"
          >
            {/* HQ card */}
            <div className="p-5 rounded-2xl border border-white/8 bg-white/4">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">{india?.flag}</span>
                <div>
                  <p className="font-bold text-white text-sm font-heading">{india?.country}</p>
                  <p className="text-white/35 text-xs">{india?.city} — Headquarters</p>
                </div>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <HiMapPin className="text-orange-400 mt-0.5 shrink-0" size={14} />
                  <p className="text-white/50 text-sm leading-relaxed">{india?.address}</p>
                </div>
                {india?.phones.map(p => (
                  <div key={p} className="flex items-center gap-2.5">
                    <HiPhone className="text-orange-400 shrink-0" size={14} />
                    <a href={`tel:${p}`} className="text-white/50 text-sm hover:text-white transition-colors">{p}</a>
                  </div>
                ))}
                <div className="flex items-center gap-2.5">
                  <HiEnvelope className="text-orange-400 shrink-0" size={14} />
                  <a href={`mailto:${india?.email}`}
                    className="text-white/50 text-sm hover:text-white transition-colors break-all">
                    {india?.email}
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/918962733774"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/8 hover:bg-emerald-500/14 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shrink-0">
                <FaWhatsapp size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white text-sm">Chat on WhatsApp</p>
                <p className="text-emerald-400 text-xs mt-0.5">+91-8962733774 · Typically replies fast</p>
              </div>
              <HiArrowRight className="text-emerald-400 shrink-0" size={15} />
            </motion.a>

            {/* Other offices */}
            <div className="grid grid-cols-2 gap-2.5">
              {OFFICES.filter(o => !o.primary).map(office => (
                <div key={office.country}
                  className="p-3.5 rounded-2xl border border-white/8 bg-white/4 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base">{office.flag}</span>
                    <p className="font-semibold text-white text-sm">{office.country}</p>
                  </div>
                  <p className="text-white/35 text-xs">{office.city}</p>
                  <a href={`tel:${office.phones[0]}`}
                    className="text-orange-400 text-xs font-medium hover:text-orange-300 transition-colors">
                    {office.phones[0]}
                  </a>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right column — form ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="p-6 rounded-3xl border border-white/10"
              style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(24px)' }}>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 flex items-center justify-center">
                    <HiCheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-white">Message Sent!</h3>
                  <p className="text-white/50 max-w-xs text-sm">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setStatus('idle'); setForm({ name: '', email: '', phone: '', service: '', message: '' }); }}
                    className="mt-1 text-sm text-orange-400 font-semibold hover:text-orange-300 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white/60 mb-1.5">
                        Full Name <span className="text-orange-400">*</span>
                      </label>
                      <input name="name" value={form.name} onChange={handleChange}
                        placeholder="John Smith" className={inputCls} />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/60 mb-1.5">
                        Email Address <span className="text-orange-400">*</span>
                      </label>
                      <input name="email" type="email" value={form.email} onChange={handleChange}
                        placeholder="john@company.com" className={inputCls} />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white/60 mb-1.5">Phone Number</label>
                      <input name="phone" type="tel" value={form.phone} onChange={handleChange}
                        placeholder="+91 98765 43210" className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/60 mb-1.5">Service Interested In</label>
                      <select name="service" value={form.service} onChange={handleChange}
                        className={inputCls + ' cursor-pointer'}>
                        <option value="" style={{ background: '#0B1020' }}>Select a service…</option>
                        {SERVICES_LIST.map(s => (
                          <option key={s} value={s} style={{ background: '#0B1020' }}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/60 mb-1.5">
                      Your Message <span className="text-orange-400">*</span>
                    </label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                      placeholder="Tell us about your project, goals, and timeline…"
                      className={`${inputCls} resize-none`} />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 rounded-2xl gradient-bg text-white font-semibold text-base shadow-lg shadow-orange-500/20 hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {status === 'loading' ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>Send Message <HiArrowRight /></>
                    )}
                  </motion.button>

                  <p className="text-center text-xs text-white/25">
                    We respect your privacy. Your data is never shared with third parties.
                  </p>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
