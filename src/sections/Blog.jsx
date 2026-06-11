import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi2';
import SectionHeader from '../components/ui/SectionHeader';
import { BLOG_POSTS } from '../data/index';

const CATEGORY_COLORS = {
  Technology: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100' },
  Career:     { bg: 'bg-blue-50',   text: 'text-blue-600',   border: 'border-blue-100' },
  Software:   { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100' },
};

const BlogCard = ({ post, index }) => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const cat    = CATEGORY_COLORS[post.category] || { bg: 'bg-gray-50', text: 'text-gray-600', border: 'border-gray-100' };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Category badge on image */}
        <span className={`absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${cat.bg} ${cat.text} ${cat.border} shadow-sm`}>
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Date + read time */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs text-gray-400 font-medium">{post.date}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span className="text-xs text-gray-400">{post.readTime}</span>
        </div>

        {/* Title */}
        <h3 className="font-heading font-bold text-lg text-gray-900 leading-snug mb-3 group-hover:text-orange-500 transition-colors line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-1 mb-5">
          {post.excerpt}
        </p>

        {/* Read More */}
        <div className="pt-4 border-t border-gray-100">
          <a
            href="#"
            className="inline-flex items-center gap-1.5 text-sm font-bold gradient-text group-hover:gap-3 transition-all duration-200"
          >
            Read More <HiArrowRight size={14} />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

const Blog = () => (
  <section id="blog" className="py-16 lg:py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">

      {/* Header — centred */}
      <div className="mb-10">
        <SectionHeader
          badge="Latest Insights"
          title="Stay Ahead of"
          highlight="the Curve"
          subtitle="Expert perspectives on technology, business, and digital transformation."
        />
      </div>

      {/* Uniform 3-col grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post, i) => (
          <BlogCard key={post.id} post={post} index={i} />
        ))}
      </div>

      {/* View All CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35 }}
        className="mt-12 flex justify-center"
      >
        <motion.a
          href="#"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl gradient-bg text-white font-bold text-sm tracking-wide shadow-lg shadow-orange-500/25 hover:opacity-90 transition-opacity uppercase"
        >
          View All Blogs <HiArrowRight size={16} />
        </motion.a>
      </motion.div>

    </div>
  </section>
);
export default Blog;

