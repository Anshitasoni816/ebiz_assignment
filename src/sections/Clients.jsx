import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';
import { CLIENTS } from '../data/index';

const doubled = [...CLIENTS, ...CLIENTS];

const LogoCard = ({ client, hoverBorder = 'orange' }) => (
  <motion.div
    whileHover={{ scale: 1.04, y: -2 }}
    className={`inline-flex items-center justify-center h-24 px-10 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 cursor-default shrink-0 ${
      hoverBorder === 'orange' ? 'hover:border-orange-100' : 'hover:border-purple-100'
    }`}
    style={{ minWidth: '180px' }}
  >
    {client.logo ? (
      <img
        src={client.logo}
        alt={client.name}
        loading="lazy"
        className="h-14 w-auto max-w-36 object-contain transition-all duration-300"
      />
    ) : (
      /* Fallback shown until logo src is filled in */
      <span className="text-sm font-semibold text-gray-500 whitespace-nowrap">{client.name}</span>
    )}
  </motion.div>
);

const MarqueeRow = ({ items, reverse = false, hoverBorder }) => (
  <div className="relative">
    {/* Left fade */}
    <div className="absolute left-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
      style={{ background: 'linear-gradient(to right, #F8FAFC 0%, transparent 100%)' }} />
    {/* Right fade */}
    <div className="absolute right-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
      style={{ background: 'linear-gradient(to left, #F8FAFC 0%, transparent 100%)' }} />

    <div className="overflow-hidden">
      <div
        className="flex gap-4 marquee-track"
        style={{
          width: 'max-content',
          animationDirection: reverse ? 'reverse' : 'normal',
          animationDuration: reverse ? '40s' : '32s',
        }}
      >
        {items.map((client, i) => (
          <LogoCard key={i} client={client} hoverBorder={hoverBorder} />
        ))}
      </div>
    </div>
  </div>
);

const Clients = () => (
  <section id="clients" className="py-16 lg:py-20 bg-surface overflow-hidden">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <div className="mb-10">
        <SectionHeader
          badge="Our Clients"
          title="Products We Develop"
          highlight="Are Used By"
          subtitle="From Fortune 500s to ambitious startups — we've earned the trust of leading organisations across industries."
        />
      </div>

      <div className="space-y-4">
        <MarqueeRow items={doubled} reverse={false} hoverBorder="orange" />
        <MarqueeRow items={[...doubled].reverse()} reverse={true} hoverBorder="purple" />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center text-gray-400 text-sm mt-10"
      >
        and many more across Hospitality, Healthcare, Real Estate & more
      </motion.p>
    </div>
  </section>
);

export default Clients;
