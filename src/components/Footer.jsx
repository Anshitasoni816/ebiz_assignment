import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { HiPhone, HiEnvelope, HiMapPin } from 'react-icons/hi2';
import { OFFICES } from '../data/index';

const QUICK_LINKS = [
  { label: 'About Us',      href: '#about' },
  { label: 'Clients',       href: '#clients' },
  { label: 'Blog',          href: '#blog' },
  { label: 'Apply for Job', href: '#' },
  { label: 'Contact Us',    href: '#contact' },
];

const SERVICES_LINKS = [
  { label: 'Software Development',         href: '#services' },
  { label: 'Mobile App Development',       href: '#services' },
  { label: 'Website Design & Development', href: '#services' },
  { label: 'E-com Portal Development',     href: '#services' },
  { label: 'Digital Marketing',            href: '#services' },
];

const SOLUTION_LINKS = [
  { label: 'Enterprise Resource Planning', href: '#services' },
  { label: 'Customer Relationship Mgmt',   href: '#services' },
  { label: 'Custom Software Development',  href: '#services' },
  { label: 'IT Infrastructure',            href: '#services' },
];

const SOCIALS = [
  { Icon: FaFacebookF,  href: '#', label: 'Facebook',  bg: '#1877F2' },
  { Icon: FaInstagram,  href: '#', label: 'Instagram',  bg: 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)' },
  { Icon: FaLinkedinIn, href: '#', label: 'LinkedIn',   bg: '#0A66C2' },
  { Icon: FaTwitter,    href: '#', label: 'Twitter',    bg: '#1DA1F2' },
];

const ColHeader = ({ children }) => (
  <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">{children}</h4>
);

const LinkList = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map(l => (
      <li key={l.label}>
        <a href={l.href}
          className="text-gray-400 text-sm hover:text-white hover:translate-x-1 inline-block transition-all">
          {l.label}
        </a>
      </li>
    ))}
  </ul>
);

const Footer = () => {
  const india = OFFICES.find(o => o.primary);

  return (
    <>
      {/* Inner curved divider keeps a clean gap from Contact */}
      <div
        aria-hidden
        className="pointer-events-none"
        style={{ height: '82px', marginTop: '250px', marginBottom: '-2px' }}
      >
        <svg viewBox="0 0 1440 82" preserveAspectRatio="none" className="block w-full h-full">
          <path d="M0,0 Q720,82 1440,0 L1440,82 L0,82 Z" fill="#07101E" />
        </svg>
      </div>

      <footer className="text-white pt-0 pb-6" style={{ background: '#07101E' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          {/* Gradient rule */}
          <div className="h-px w-full mb-8"
            style={{ background: 'linear-gradient(90deg,transparent,#FF6B35 25%,#E91E8C 50%,#6C63FF 75%,transparent)' }}
          />

          {/* ── Office cards ── */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border border-white/10 rounded-2xl overflow-hidden mb-8">
            {OFFICES.map(office => (
              <div key={office.country} className="p-5 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xl">{office.flag}</span>
                  <p className="font-bold text-white text-sm">{office.country} — Office</p>
                  {office.primary && (
                    <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 font-semibold">HQ</span>
                  )}
                </div>
                <div className="flex items-start gap-2">
                  <HiMapPin className="text-orange-400 mt-0.5 shrink-0" size={13} />
                  <span className="text-gray-400 text-sm leading-relaxed">{office.address}</span>
                </div>
                {office.phones.map(p => (
                  <div key={p} className="flex items-center gap-2">
                    <HiPhone className="text-orange-400 shrink-0" size={13} />
                    <a href={`tel:${p}`} className="text-gray-400 text-sm hover:text-white transition-colors">{p}</a>
                  </div>
                ))}
                <div className="flex items-center gap-2">
                  <HiEnvelope className="text-orange-400 shrink-0" size={13} />
                  <a href={`mailto:${office.email}`}
                    className="text-gray-400 text-sm hover:text-white transition-colors break-all">
                    {office.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* ── Main 3-col grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-white/8">

            {/* Col 1 — Reach Us */}
            <div>
              <ColHeader>Reach Us</ColHeader>
              <ul className="space-y-2.5 mb-4">
                <li className="flex items-center gap-2">
                  <HiPhone className="text-orange-400 shrink-0" size={14} />
                  <a href="tel:07514010424" className="text-gray-400 text-sm hover:text-white transition-colors">0751-4010424</a>
                </li>
                <li className="flex items-center gap-2">
                  <HiPhone className="text-orange-400 shrink-0" size={14} />
                  <a href="tel:+918962733774" className="text-gray-400 text-sm hover:text-white transition-colors">+91-8962733774</a>
                </li>
                <li className="flex items-center gap-2">
                  <FaWhatsapp className="text-emerald-400 shrink-0" size={14} />
                  <a href="https://wa.me/918962733774" target="_blank" rel="noopener noreferrer"
                    className="text-gray-400 text-sm hover:text-white transition-colors">+91-8962733774</a>
                </li>
                <li className="flex items-center gap-2">
                  <HiEnvelope className="text-orange-400 shrink-0" size={14} />
                  <a href={`mailto:${india?.email}`}
                    className="text-gray-400 text-sm hover:text-white transition-colors break-all">{india?.email}</a>
                </li>
              </ul>
              <div className="flex items-center gap-2">
                {SOCIALS.map(({ Icon, href, label, bg }) => (
                  <a key={label} href={href} aria-label={label}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white transition-transform hover:scale-110"
                    style={{ background: bg }}>
                    <Icon size={13} />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2 — Quick Links + Services */}
            <div className="grid grid-cols-2 gap-5">
              <div>
                <ColHeader>Quick Links</ColHeader>
                <LinkList items={QUICK_LINKS} />
              </div>
              <div>
                <ColHeader>Services</ColHeader>
                <LinkList items={SERVICES_LINKS} />
              </div>
            </div>

            {/* Col 3 — Solution + Certifications */}
            <div className="grid grid-cols-2 gap-5 items-start">
              <div>
                <ColHeader>Solution</ColHeader>
                <LinkList items={SOLUTION_LINKS} />
              </div>
              <div>
                <ColHeader>Certifications</ColHeader>
                <div className="space-y-2.5">
                  {/* Google Reviews */}
                  <div className="flex items-center gap-2.5 p-3 rounded-xl border border-white/10 bg-white/4">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold leading-tight">Google Reviews</p>
                      <div className="flex items-center gap-px mt-0.5">
                        {[1,2,3,4].map(i => <span key={i} className="text-yellow-400 text-[10px]">★</span>)}
                        <span className="text-yellow-400/35 text-[10px]">★</span>
                        <span className="text-gray-400 text-[10px] ml-1">4.3 · 63</span>
                      </div>
                    </div>
                  </div>

                  {/* ISO badges */}
                  <div className="flex gap-2 p-2.5 rounded-xl border border-white/10 bg-white/4">
                    {['9001:2015', '27001:2022'].map(iso => (
                      <div key={iso}
                        className="flex-1 flex flex-col items-center py-1 rounded-lg border border-white/15 bg-white/5">
                        <span className="text-[10px] font-black text-white">ISO</span>
                        <span className="text-[8px] text-gray-400">{iso}</span>
                      </div>
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-500/20 bg-emerald-500/8 text-[11px] text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ISO Certified
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ── Copyright bar ── */}
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span style={{
                display: 'inline-flex', alignItems: 'center',
                background: 'rgba(255,255,255,0.92)',
                borderRadius: '7px', padding: '2px 7px',
              }}>
                <img
                  src="https://ebiztechnocrats.com/img/logo.jpg"
                  alt="e-Biz Technocrats"
                  style={{ height: '22px', width: 'auto', objectFit: 'contain' }}
                />
              </span>
              <span className="text-xs text-gray-500">© 2026 e-Biz Technocrats Pvt. Ltd. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Terms & Conditions</a>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;
