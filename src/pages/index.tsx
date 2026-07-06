import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Briefcase, GraduationCap, Star } from 'lucide-react';

const cardLinks: Record<string, string> = {
  education: '/education',
  'work-experience': '/work-experience',
  'what-sets-me-apart': '/personal-life',
};
import { home } from 'virtual:content';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardIcons = [GraduationCap, Briefcase, Star];

export default function HomePage() {
  const site = 'https://pandakay.gay';

  return (
    <>
      <Helmet>
        <title>Kay's Portfolio — Developer &amp; Technical Support Specialist</title>
        <meta
          name="description"
          content="Kay's personal portfolio — developer, technical support specialist, and photographer. 13+ years in technical and customer service roles."
        />
        <link rel="canonical" href={site} />
        <link rel="apple-touch-icon" href="/assets/other/9483c3313d2b725fadc4ba57a79cd795.svg" sizes="180x180" />
        <meta property="og:title" content="Kay's Portfolio — Developer & Technical Support Specialist" />
        <meta property="og:description" content="Building things, solving problems, and occasionally making art." />
        <meta property="og:url" content={site} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebSite', '@id': `${site}/#website`, name: "Kay's Portfolio", url: `${site}/` },
            { '@type': 'Person', '@id': `${site}/#person`, name: 'Kay', url: `${site}/` },
            {
              '@type': 'WebPage',
              '@id': `${site}/#webpage`,
              url: `${site}/`,
              name: "Kay's Portfolio",
              isPartOf: { '@id': `${site}/#website` },
              about: { '@id': `${site}/#person` },
              datePublished: '2025-01-01',
              dateModified: '2026-06-25',
            },
          ],
        })}</script>
      </Helmet>

      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: '#000000' }}
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/airo-assets/images/pages/home/hero-bg"
            alt=""
            className="w-full h-full object-cover opacity-20"
            loading="eager"
            fetchPriority="high"
            width={1920}
            height={1080}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, #000000 55%, rgba(139,47,201,0.15) 100%)' }}
          />
        </div>

        {/* Oversized section label */}
        <span
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[12rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.07)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          01
        </span>

        <div className="container mx-auto px-4 relative z-10 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text side */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="order-2 lg:order-1"
            >
              <motion.p
                variants={fadeUp}
                className="text-sm font-semibold tracking-widest uppercase mb-4"
                style={{ color: '#8b2fc9' }}
              >
                {home.hero.eyebrow}
              </motion.p>
              <h1
                className="text-5xl md:text-6xl xl:text-7xl font-black leading-tight mb-4 text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {home.hero.headline}
              </h1>
              <motion.p variants={fadeUp} className="text-base md:text-lg mb-4" style={{ color: '#8b2fc9' }}>
                <span>{home.hero.subheadline}</span>{' '}
                <span style={{ color: '#a0a0a0' }}>{home.hero.photographyHiatus}</span>
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg mb-8" style={{ color: '#e0e0e0' }}>
                {home.hero.body}
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-8">
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-white transition-all"
                  style={{ background: '#8b2fc9' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#7b2ab8')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
                >
                  <span>{home.hero.ctaPrimary}</span>
                  <ArrowRight size={16} />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold transition-all"
                  style={{ border: '1px solid #8b2fc9', color: '#8b2fc9', background: 'transparent' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#8b2fc9';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#8b2fc9';
                  }}
                >
                  {home.hero.ctaSecondary}
                </Link>
              </motion.div>

              <motion.div variants={fadeUp} className="flex items-center gap-2">
                <img
                  src="/assets/images/d07c26834d2b6567e0870c989000b2aa.png"
                  alt="Panda icon"
                  className="h-6 w-auto object-contain shrink-0"
                  width={24}
                  height={36}
                />
                <span className="text-sm" style={{ color: '#a0a0a0' }}>
                  {home.hero.socialProof}
                </span>
              </motion.div>
            </motion.div>

            {/* Portrait side */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' as const, delay: 0.2 }}
              className="order-1 lg:order-2 flex justify-center"
            >
              <div
                className="relative"
                style={{
                  borderRadius: '1.5rem',
                  overflow: 'hidden',
                  border: '2px solid #8b2fc9',
                  boxShadow: '0 0 40px rgba(139,47,201,0.3)',
                  maxWidth: '420px',
                  width: '100%',
                }}
              >
                <img
                  src="/assets/images/19ef8f2586316a72310191db6d2c3248.jpg"
                  alt="Kay — developer and photographer"
                  className="w-full h-auto object-cover"
                  loading="eager"
                  fetchPriority="high"
                  width={420}
                  height={560}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)' }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── BENTO GRID ───────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden" style={{ background: '#0a0a0a' }}>
        <span
          className="absolute left-4 top-8 text-[10rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.06)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          02
        </span>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#8b2fc9' }}>
              {home.about.eyebrow}
            </p>
            <h2
              className="text-4xl md:text-5xl font-black text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {home.about.heading}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {home.about.cards.map((card, i) => {
              const Icon = cardIcons[i] ?? Star;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300${i === 1 ? ' md:row-span-2' : ''}`}
                  style={{ background: '#1a1a1a', border: '1px solid #8b2fc9' }}
                  onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 24px rgba(139,47,201,0.25)')}
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ background: 'rgba(139,47,201,0.15)' }}>
                      <Icon size={22} style={{ color: '#8b2fc9' }} />
                    </div>
                    <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: '#e0e0e0' }}>
                    {card.body}
                  </p>
                  {i === 1 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {home.about.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 rounded-full"
                          style={{
                            background: 'rgba(139,47,201,0.15)',
                            color: '#8b2fc9',
                            border: '1px solid rgba(139,47,201,0.3)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <Link to={cardLinks[card.id] ?? '/'} className="text-sm font-semibold mt-auto" style={{ color: '#8b2fc9' }}>
                    {card.readMore}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── PORTFOLIO CTA ────────────────────────────────────────── */}
      <section id="portfolio" className="relative py-28 overflow-hidden" style={{ background: '#000000' }}>
        <div className="absolute inset-0 z-0">
          <img
            src="/airo-assets/images/pages/home/portfolio-cta-bg"
            alt=""
            className="w-full h-full object-cover opacity-15"
            loading="lazy"
            width={1920}
            height={600}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, #000000 40%, rgba(0,0,0,0.7) 100%)' }}
          />
        </div>

        <span
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[12rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.06)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          03
        </span>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: '#8b2fc9' }}>
                {home.portfolioCta.eyebrow}
              </p>
              <h2
                className="text-5xl md:text-6xl xl:text-7xl font-black text-white leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {home.portfolioCta.heading}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-col gap-4 min-w-[260px]"
            >
              <Link
                to="/coding-portfolio"
                className="inline-flex items-center justify-between gap-4 px-8 py-4 rounded-md font-semibold text-white transition-all"
                style={{ background: '#8b2fc9' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#7b2ab8')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
              >
                <span>{home.portfolioCta.btn1}</span>
                <div className="flex items-center gap-2">
                  <Code2 size={16} />
                  <ArrowRight size={16} />
                </div>
              </Link>

              <div className="flex flex-col gap-1">
                <Link
                  to="/photography-portfolio"
                  className="inline-flex items-center justify-between gap-4 px-8 py-4 rounded-md font-semibold transition-all"
                  style={{ border: '1px solid #8b2fc9', color: '#8b2fc9', background: 'transparent' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(139,47,201,0.1)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <span>{home.portfolioCta.btn2}</span>
                  <ArrowRight size={16} />
                </Link>
                <p className="text-xs text-center" style={{ color: '#a0a0a0' }}>
                  {home.portfolioCta.hiatus}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── QUOTE ────────────────────────────────────────────────── */}
      <section className="py-28 relative overflow-hidden" style={{ background: '#0a0a0a' }}>
        <span
          className="absolute left-4 top-8 text-[10rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.05)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          04
        </span>

        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span
              className="block text-[8rem] leading-none font-black mb-[-2rem]"
              style={{ color: '#8b2fc9', fontFamily: 'var(--font-heading)' }}
              aria-hidden="true"
            >
              "
            </span>
            <blockquote
              className="text-2xl md:text-3xl italic leading-relaxed"
              style={{ color: '#e0e0e0', fontFamily: 'var(--font-heading)' }}
            >
              {home.quote.text}
            </blockquote>
            <p className="mt-6 text-sm font-semibold tracking-widest uppercase" style={{ color: '#8b2fc9' }}>
              {home.quote.attribution}
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
