import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { blog_posts } from 'virtual:content';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const CATEGORIES = ['All Posts', 'My Journey', 'My Past'];

export default function BlogPage() {
  const site = 'https://pandakay.gay';

  return (
    <>
      <Helmet>
        <title>Blog — Kay's Portfolio</title>
        <meta name="description" content="Thoughts, stories, and updates from Kay — covering personal journeys, photography, and life adventures." />
        <link rel="canonical" href={`${site}/blog`} />
        <meta property="og:title" content="Blog — Kay's Portfolio" />
        <meta property="og:description" content="Thoughts, stories, and updates from Kay." />
        <meta property="og:url" content={`${site}/blog`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': `${site}/blog#blog`,
          name: "Kay's Blog",
          url: `${site}/blog`,
          isPartOf: { '@id': `${site}/#website` },
        })}</script>
      </Helmet>

      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative py-28 overflow-hidden" style={{ background: '#000000' }}>
        <span
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[12rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.07)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          BLOG
        </span>

        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg" style={{ background: 'rgba(139,47,201,0.15)' }}>
                <BookOpen size={20} style={{ color: '#8b2fc9' }} />
              </div>
              <p className="text-sm font-semibold tracking-widest uppercase" style={{ color: '#8b2fc9' }}>
                My Blog
              </p>
            </motion.div>
            <motion.div variants={fadeUp}>
              <h1
                className="text-5xl md:text-6xl font-black text-white mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                My Blog
              </h1>
            </motion.div>
            <motion.p variants={fadeUp} className="text-lg max-w-xl" style={{ color: '#a0a0a0' }}>
              Thoughts, stories, and updates from my journey through life, tech, and photography.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ─── CATEGORY PILLS ───────────────────────────────────────── */}
      <section className="py-6 sticky top-0 z-20" style={{ background: 'rgba(0,0,0,0.95)', borderBottom: '1px solid rgba(139,47,201,0.2)' }}>
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="text-xs font-semibold px-4 py-2 rounded-full cursor-default"
                style={{
                  background: cat === 'All Posts' ? '#8b2fc9' : 'rgba(139,47,201,0.1)',
                  color: cat === 'All Posts' ? '#ffffff' : '#8b2fc9',
                  border: '1px solid rgba(139,47,201,0.3)',
                }}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── POSTS GRID ───────────────────────────────────────────── */}
      <section className="py-16" style={{ background: '#0a0a0a' }}>
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            {blog_posts.map((post) => (
              <motion.article
                key={post.id}
                variants={fadeUp}
                className="rounded-2xl overflow-hidden transition-all duration-300 group"
                style={{ background: '#1a1a1a', border: '1px solid rgba(139,47,201,0.25)' }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 28px rgba(139,47,201,0.2)')}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
              >
                <div className="p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{ background: 'rgba(139,47,201,0.15)', color: '#8b2fc9', border: '1px solid rgba(139,47,201,0.3)' }}
                    >
                      {post.category}
                    </span>
                    <span className="text-xs" style={{ color: '#606060' }}>
                      {post.date}
                    </span>
                  </div>

                  <h2
                    className="text-2xl font-black text-white mb-3 group-hover:text-purple-400 transition-colors"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {post.title}
                  </h2>

                  <p className="text-sm leading-relaxed mb-6" style={{ color: '#a0a0a0' }}>
                    {post.excerpt}
                  </p>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-all"
                    style={{ color: '#8b2fc9' }}
                    onMouseEnter={(e) => (e.currentTarget.style.gap = '10px')}
                    onMouseLeave={(e) => (e.currentTarget.style.gap = '8px')}
                  >
                    <span>Continue Reading</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
