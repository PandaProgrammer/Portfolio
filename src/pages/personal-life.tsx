import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { BookOpen, Film, Code2, Camera, ArrowRight, Trophy } from 'lucide-react';
import { personal_life } from 'virtual:content';

const cardIcons = [Code2, BookOpen, Film, Camera];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function PersonalLifePage() {
  const site = 'https://pandakay.gay';

  return (
    <>
      <Helmet>
        <title>About My Life — Kay's Portfolio</title>
        <meta
          name="description"
          content="Learn about Kay — proud wife, mother, developer, reader, movie lover, and photographer. A personal look at the person behind the portfolio."
        />
        <link rel="canonical" href={`${site}/personal-life`} />
        <meta property="og:title" content="About My Life — Kay's Portfolio" />
        <meta property="og:description" content="A proud wife and mother who loves programming, reading, movies, and photography." />
        <meta property="og:url" content={`${site}/personal-life`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': `${site}/personal-life#webpage`,
          name: "About Me — Kay's Portfolio",
          url: `${site}/personal-life`,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#person` },
        })}</script>
      </Helmet>

      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden" style={{ background: '#000000' }}>
        {/* Subtle lifestyle image behind */}
        <div className="absolute inset-0 z-0">
          <img
            src="/airo-assets/images/pages/personal-life/desk-lifestyle"
            alt=""
            className="w-full h-full object-cover opacity-10"
            loading="eager"
            fetchPriority="high"
            width={1200}
            height={600}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0.7) 50%, #000000 100%)' }}
          />
        </div>

        {/* Oversized label */}
        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[12rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.07)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          01
        </span>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 max-w-4xl">
            {/* Panda mascot accent */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="shrink-0"
            >
              <div
                className="rounded-2xl p-4 flex items-center justify-center"
                style={{
                  background: 'rgba(139,47,201,0.1)',
                  border: '2px solid #8b2fc9',
                  boxShadow: '0 0 32px rgba(139,47,201,0.2)',
                }}
              >
                <img
                  src="/assets/images/d07c26834d2b6567e0870c989000b2aa.png"
                  alt="Kay's panda mascot"
                  className="h-28 w-auto object-contain"
                  width={85}
                  height={112}
                  loading="eager"
                />
              </div>
            </motion.div>

            {/* Intro text */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              <motion.p
                variants={fadeUp}
                className="text-sm font-semibold tracking-widest uppercase mb-2"
                style={{ color: '#8b2fc9' }}
              >
                {personal_life.hero.eyebrow}
              </motion.p>
              <motion.div
                variants={fadeUp}
              >
                <h1
                  className="text-5xl md:text-6xl font-black text-white mb-5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {personal_life.hero.heading}
                </h1>
              </motion.div>
              <motion.p
                variants={fadeUp}
                className="text-lg leading-relaxed"
                style={{ color: '#e0e0e0' }}
              >
                {personal_life.hero.intro}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── "STRONG LIKE A GIRL" IMAGE STRIP ────────────────────── */}
      <section className="py-0 overflow-hidden" style={{ background: '#000000' }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(139,47,201,0.3)' }}
            >
              <img
                src="/assets/images/4197ec956311a4a1a290108f2236a567.jpg"
                alt="Strong like a Girl"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(139,47,201,0.3)' }}
            >
              <img
                src="/assets/images/07d71342ab06aeb325c92dcfd9096f93.jpg"
                alt="Strong like a Girl"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── INTERESTS GRID ───────────────────────────────────────── */}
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
              {personal_life.interests.eyebrow}
            </p>
            <h2
              className="text-4xl md:text-5xl font-black text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {personal_life.interests.heading}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {personal_life.interests.cards.map((card, i) => {
              const Icon = cardIcons[i] ?? Code2;
              const isProgramming = card.id === 'programming';
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300"
                  style={{
                    background: isProgramming ? 'rgba(139,47,201,0.08)' : '#1a1a1a',
                    border: isProgramming ? '2px solid #8b2fc9' : '1px solid rgba(139,47,201,0.35)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 28px rgba(139,47,201,0.22)')}
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2 rounded-lg"
                      style={{ background: isProgramming ? 'rgba(139,47,201,0.25)' : 'rgba(139,47,201,0.12)' }}
                    >
                      <Icon size={22} style={{ color: '#8b2fc9' }} />
                    </div>
                    <h3
                      className="text-xl font-bold text-white"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {card.title}
                    </h3>
                    {isProgramming && (
                      <span
                        className="ml-auto text-xs font-semibold px-2 py-1 rounded-full"
                        style={{ background: 'rgba(139,47,201,0.2)', color: '#8b2fc9', border: '1px solid rgba(139,47,201,0.4)' }}
                      >
                        Focus
                      </span>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: '#e0e0e0' }}>
                    {card.body}
                  </p>

                  {card.linkText && card.linkHref && (
                    <a
                      href={card.linkHref}
                      className="text-sm font-semibold inline-flex items-center gap-1 transition-colors"
                      style={{ color: '#8b2fc9' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#a855f7')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#8b2fc9')}
                    >
                      {card.linkText} <ArrowRight size={14} />
                    </a>
                  )}

                  {card.id === 'photography' && (
                    <a
                      href="/contact"
                      className="text-sm font-semibold inline-flex items-center gap-1 transition-colors"
                      style={{ color: '#8b2fc9' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#a855f7')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#8b2fc9')}
                    >
                      As of April 2025, you can hire me for a photo shoot here <ArrowRight size={14} />
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CLOSING PARAGRAPH ────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden" style={{ background: '#000000' }}>
        <span
          className="absolute right-4 top-8 text-[10rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.05)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          03
        </span>

        <div className="container mx-auto px-4 relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="rounded-2xl p-10"
              style={{ background: '#1a1a1a', border: '1px solid rgba(139,47,201,0.3)' }}
            >
              <div
                className="w-10 h-1 rounded-full mb-6"
                style={{ background: '#8b2fc9' }}
              />
              <p className="text-lg leading-relaxed" style={{ color: '#e0e0e0' }}>
                {personal_life.closing.body}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── RECOGNITIONS ─────────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden" style={{ background: '#0a0a0a' }}>
        <span
          className="absolute right-4 top-8 text-[9rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.06)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          04
        </span>

        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#8b2fc9' }}>
              {personal_life.recognitions.eyebrow}
            </p>
            <h2
              className="text-4xl md:text-5xl font-black text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {personal_life.recognitions.heading}
            </h2>
            <div className="mt-4 h-px w-16" style={{ background: '#8b2fc9' }} />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {personal_life.recognitions.items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="rounded-2xl p-7 flex flex-col gap-4 transition-all duration-300"
                style={{ background: '#1a1a1a', border: '1px solid rgba(139,47,201,0.3)' }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 28px rgba(139,47,201,0.2)')}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
              >
                <div
                  className="p-2.5 rounded-xl self-start"
                  style={{ background: 'rgba(139,47,201,0.15)' }}
                >
                  <Trophy size={20} style={{ color: '#8b2fc9' }} />
                </div>
                <div className="flex flex-col gap-1 flex-1">
                  <p
                    className="text-lg font-black text-white leading-snug mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {item.title}
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(139,47,201,0.15)', color: '#c084fc', border: '1px solid rgba(139,47,201,0.35)' }}
                    >
                      {item.year}
                    </span>
                    <span className="text-xs" style={{ color: '#a0a0a0' }}>
                      {item.issuer}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: '#e0e0e0' }}>
                    {item.description}
                  </p>
                </div>
                {item.linkText && item.linkHref && (
                  <a
                    href={item.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold inline-flex items-center gap-1 transition-colors mt-auto"
                    style={{ color: '#8b2fc9' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#a855f7')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#8b2fc9')}
                  >
                    <span>{item.linkText}</span>
                    <ArrowRight size={14} />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA STRIP ────────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, rgba(139,47,201,0.12) 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ borderTop: '2px solid #8b2fc9', borderBottom: '2px solid #8b2fc9' }}
        />

        <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-4xl md:text-5xl font-black text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {personal_life.cta.heading}
            </h2>
            <p className="text-lg mb-8" style={{ color: '#a0a0a0' }}>
              {personal_life.cta.body}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-md font-semibold text-white transition-all"
              style={{ background: '#8b2fc9' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#7b2ab8')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
            >
              <span>{personal_life.cta.buttonLabel}</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
