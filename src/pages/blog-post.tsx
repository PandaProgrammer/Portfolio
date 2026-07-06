import { Link, useParams } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import { blog_posts } from 'virtual:content';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const site = 'https://pandakay.gay';

  const post = blog_posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center gap-6" style={{ background: '#000000' }}>
        <p className="text-2xl font-bold text-white">Post not found.</p>
        <Link to="/blog" className="text-sm font-semibold" style={{ color: '#8b2fc9' }}>
          ← Back to Blog
        </Link>
      </section>
    );
  }

  // Split body into paragraphs on double newlines
  const paragraphs = post.body.split('\n\n').filter(Boolean);

  // Recent posts (excluding current)
  const recent = blog_posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{post.title} — Kay's Blog</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`${site}/blog/${post.slug}`} />
        <meta property="og:title" content={`${post.title} — Kay's Blog`} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:url" content={`${site}/blog/${post.slug}`} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          '@id': `${site}/blog/${post.slug}#post`,
          headline: post.title,
          description: post.excerpt,
          datePublished: post.isoDate,
          url: `${site}/blog/${post.slug}`,
          author: { '@type': 'Person', name: 'Kay', url: `${site}/` },
          isPartOf: { '@id': `${site}/blog#blog` },
        })}</script>
      </Helmet>

      {/* ─── BACK NAV ─────────────────────────────────────────────── */}
      <div className="py-6" style={{ background: '#000000', borderBottom: '1px solid rgba(139,47,201,0.15)' }}>
        <div className="container mx-auto px-4 max-w-3xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            style={{ color: '#8b2fc9' }}
          >
            <ArrowLeft size={14} />
            <span>All Posts</span>
          </Link>
        </div>
      </div>

      {/* ─── POST HEADER ──────────────────────────────────────────── */}
      <section className="pt-16 pb-10 relative overflow-hidden" style={{ background: '#000000' }}>
        <span
          className="absolute right-4 top-8 text-[9rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.06)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          POST
        </span>

        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(139,47,201,0.15)', color: '#8b2fc9', border: '1px solid rgba(139,47,201,0.3)' }}
              >
                <Tag size={11} />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs" style={{ color: '#606060' }}>
                <Calendar size={11} />
                {post.date}
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {post.title}
            </h1>

            <p className="text-lg leading-relaxed" style={{ color: '#a0a0a0' }}>
              {post.excerpt}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── DIVIDER ──────────────────────────────────────────────── */}
      <div className="container mx-auto px-4 max-w-3xl">
        <div style={{ height: '1px', background: 'rgba(139,47,201,0.25)' }} />
      </div>

      {/* ─── POST BODY ────────────────────────────────────────────── */}
      <section className="py-12" style={{ background: '#000000' }}>
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-5"
          >
            {paragraphs.map((para, i) => (
              <p key={i} className="text-base md:text-lg leading-relaxed" style={{ color: '#d0d0d0' }}>
                {para}
              </p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── RECENT POSTS ─────────────────────────────────────────── */}
      {recent.length > 0 && (
        <section className="py-16" style={{ background: '#0a0a0a', borderTop: '1px solid rgba(139,47,201,0.15)' }}>
          <div className="container mx-auto px-4 max-w-3xl">
            <h2
              className="text-xl font-black text-white mb-8"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Recent Posts
            </h2>
            <div className="flex flex-col gap-4">
              {recent.map((p) => (
                <Link
                  key={p.id}
                  to={`/blog/${p.slug}`}
                  className="flex items-center justify-between gap-4 p-5 rounded-xl transition-all group"
                  style={{ background: '#1a1a1a', border: '1px solid rgba(139,47,201,0.2)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.5)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.2)')}
                >
                  <div>
                    <p className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors">
                      {p.title}
                    </p>
                    <p className="text-xs mt-1" style={{ color: '#606060' }}>{p.date}</p>
                  </div>
                  <ArrowLeft size={14} className="rotate-180 shrink-0" style={{ color: '#8b2fc9' }} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
