import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { HiStar } from 'react-icons/hi2';
import SectionHeader from '../components/ui/SectionHeader';
import { TESTIMONIALS } from '../data/index';

const Stars = ({ count = 5 }) => (
  <div className="flex gap-0.5">
    {[...Array(count)].map((_, i) => (
      <HiStar key={i} size={16} className="text-amber-400" />
    ))}
  </div>
);

const TestimonialCard = ({ t }) => (
  <div className="h-full p-5 rounded-2xl border border-white/8 flex flex-col gap-4"
    style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>

    <Stars count={t.rating} />

    <blockquote className="text-gray-300 text-sm leading-relaxed flex-1">
      "{t.quote}"
    </blockquote>

    <div className="flex items-center gap-3 pt-4 border-t border-white/8">
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
        style={{ background: t.color + 'CC' }}>
        {t.initials || t.avatar}
      </div>
      <div>
        <p className="text-white font-semibold text-sm font-heading">{t.name}</p>
        <p className="text-gray-500 text-xs">{t.role} · {t.company}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => (
  <section id="testimonials" className="py-16 lg:py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <div className="mb-10">
        <SectionHeader
          badge="Client Stories"
          title="What Our Clients"
          highlight="Say"
          subtitle="Real feedback from the businesses we've helped grow. 97% of our clients rate us 5 stars."
        />
      </div>

      <div className="relative" style={{ background: '#0B1020', borderRadius: '28px', padding: '28px 20px 44px' }}>
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640:  { slidesPerView: 1 },
            768:  { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true, dynamicBullets: false }}
          loop
          className="pb-12!"
        >
          {TESTIMONIALS.map(t => (
            <SwiperSlide key={t.id} className="h-auto">
              <TestimonialCard t={t} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Summary bar */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-center">
        <div>
          <p className="text-3xl font-black font-heading gradient-text">300+</p>
          <p className="text-sm text-gray-500">Glowing Reviews</p>
        </div>
        <div className="w-px h-10 bg-gray-200 hidden sm:block" />
        <div>
          <p className="text-3xl font-black font-heading gradient-text">97%</p>
          <p className="text-sm text-gray-500">5-Star Satisfaction</p>
        </div>
        <div className="w-px h-10 bg-gray-200 hidden sm:block" />
        <div className="flex flex-col items-center">
          <Stars />
          <p className="text-sm text-gray-500 mt-1">Google & Clutch Verified</p>
        </div>
      </div>
    </div>
  </section>
);

export default Testimonials;
