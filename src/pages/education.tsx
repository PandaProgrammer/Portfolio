import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { GraduationCap, BadgeCheck, ArrowRight, BookOpen, HandMetal } from 'lucide-react';
import { education } from 'virtual:content';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const highlightIcons = [BookOpen, HandMetal];

export default function EducationPage() {
  const site = 'https://pandakay.gay';

  return (
    <>
      <Helmet>
        <title>Education — Kay's Portfolio</title>
        <meta
          name="description"
          content="Kay's academic background — pursuing an Accelerated BS/MS in Software Engineering at WGU, plus an AS in Computer Science from GCC-AZ and Google certifications."
        />
        <link rel="canonical" href={`${site}/education`} />
        <meta property="og:title" content="Education — Kay's Portfolio" />
        <meta property="og:description" content="Academic credentials and certifications from WGU, GCC-AZ, and Google." />
        <meta property="og:url" content={`${site}/education`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': `${site}/education#webpage`,
          name: "Education — Kay's Portfolio",
          url: `${site}/education`,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#person` },
        })}</script>
      </Helmet>

      {/* ─── PAGE HEADER ──────────────────────────────────────────── */}
      <section className="relative pt-20 pb-12 overflow-hidden" style={{ background: '#000000' }}>
        {/* Faint workspace image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/airo-assets/images/pages/education/workspace-bg"
            alt=""
            className="w-full h-full object-cover opacity-10"
            loading="eager"
            fetchPriority="high"
            width={1200}
            height={500}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, #000000 100%)' }}
          />
        </div>

        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[11rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.07)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          EDU
        </span>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-5"
          >
            {/* Panda mascot accent */}
            <motion.div variants={fadeUp} className="shrink-0 hidden sm:block">
              <img
                src="/assets/images/d07c26834d2b6567e0870c989000b2aa.png"
                alt="Kay's panda mascot"
                className="h-16 w-auto object-contain opacity-80"
                width={48}
                height={64}
                loading="eager"
              />
            </motion.div>

            <div>
              <motion.p
                variants={fadeUp}
                className="text-sm font-semibold tracking-widest uppercase mb-1"
                style={{ color: '#8b2fc9' }}
              >
                {education.hero.eyebrow}
              </motion.p>
              <motion.div variants={fadeUp}>
                <h1
                  className="text-5xl md:text-6xl font-black text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {education.hero.heading}
                </h1>
              </motion.div>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' as const }}
            className="mt-8 h-px"
            style={{ background: 'linear-gradient(to right, #8b2fc9, transparent)' }}
          />
        </div>
      </section>

      {/* ─── DEGREE TIMELINE ──────────────────────────────────────── */}
      <section className="py-16 relative overflow-hidden" style={{ background: '#0a0a0a' }}>
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="relative flex flex-col gap-0">
            {/* Vertical timeline line */}
            <div
              className="absolute left-5 top-6 bottom-6 w-px hidden md:block"
              style={{ background: 'linear-gradient(to bottom, #8b2fc9, rgba(139,47,201,0.1))' }}
            />

            {education.degrees.map((degree, i) => (
              <motion.div
                key={degree.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="relative flex gap-8 pb-12 last:pb-0"
              >
                {/* Timeline dot */}
                <div className="hidden md:flex flex-col items-center shrink-0 w-10">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10"
                    style={{
                      background: degree.statusType === 'active' ? '#8b2fc9' : '#1a1a1a',
                      border: '2px solid #8b2fc9',
                      boxShadow: degree.statusType === 'active' ? '0 0 16px rgba(139,47,201,0.5)' : 'none',
                    }}
                  >
                    <GraduationCap size={18} style={{ color: degree.statusType === 'active' ? '#fff' : '#8b2fc9' }} />
                  </div>
                </div>

                {/* Card */}
                <div
                  className="flex-1 rounded-2xl p-8 flex flex-col gap-5"
                  style={{
                    background: degree.statusType === 'active' ? 'rgba(139,47,201,0.07)' : '#1a1a1a',
                    border: degree.statusType === 'active' ? '2px solid #8b2fc9' : '1px solid rgba(139,47,201,0.3)',
                    boxShadow: degree.statusType === 'active' ? '0 0 32px rgba(139,47,201,0.12)' : 'none',
                  }}
                >
                  {/* Header row */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2
                        className="text-2xl font-black text-white leading-tight"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {degree.heading}
                      </h2>
                      <p className="text-sm mt-1" style={{ color: '#a0a0a0' }}>
                        {degree.institution}
                      </p>
                    </div>
                    <span
                      className="text-xs font-bold px-3 py-1.5 rounded-full shrink-0 mt-1"
                      style={
                        degree.statusType === 'active'
                          ? { background: 'rgba(139,47,201,0.25)', color: '#c084fc', border: '1px solid rgba(139,47,201,0.5)' }
                          : { background: 'rgba(16,185,129,0.15)', color: '#34d399', border: '1px solid rgba(16,185,129,0.4)' }
                      }
                    >
                      {degree.status}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: '#e0e0e0' }}>
                    {degree.body}
                  </p>

                  {/* Notable project */}
                  {degree.notableProject && (
                    <div
                      className="rounded-xl p-5"
                      style={{ background: 'rgba(139,47,201,0.08)', border: '1px solid rgba(139,47,201,0.2)' }}
                    >
                      <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#8b2fc9' }}>
                        Notable Project
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: '#e0e0e0' }}>
                        {degree.notableProject}
                      </p>
                    </div>
                  )}

                  {/* Certifications row — only under WGU */}
                  {degree.id === 'wgu-bsms' && (
                    <div className="flex flex-col gap-3">
                      <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#8b2fc9' }}>
                        {education.certifications.heading}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {education.certifications.items.map((cert) => (
                          <div
                            key={cert.id}
                            className="flex items-start gap-3 rounded-xl p-4"
                            style={{ background: '#0a0a0a', border: '1px solid rgba(139,47,201,0.3)' }}
                          >
                            <BadgeCheck size={18} className="shrink-0 mt-0.5" style={{ color: '#8b2fc9' }} />
                            <div>
                              <p className="text-sm font-semibold text-white leading-snug">
                                {cert.title}
                              </p>
                              <p className="text-xs mt-0.5" style={{ color: '#a0a0a0' }}>
                                {cert.obtained}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HIGHLIGHT EXPERIENCES ────────────────────────────────── */}
      <section className="py-16 relative overflow-hidden" style={{ background: '#000000' }}>
        <span
          className="absolute right-4 top-8 text-[9rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.05)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          +
        </span>

        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#8b2fc9' }}>
              {education.highlights.heading}
            </p>
            <div className="h-px w-16" style={{ background: '#8b2fc9' }} />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {education.highlights.cards.map((card, i) => {
              const Icon = highlightIcons[i] ?? BookOpen;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-2xl p-7 flex flex-col gap-4 transition-all duration-300"
                  style={{ background: '#1a1a1a', border: '1px solid rgba(139,47,201,0.3)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 24px rgba(139,47,201,0.2)')}
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ background: 'rgba(139,47,201,0.15)' }}>
                      <Icon size={20} style={{ color: '#8b2fc9' }} />
                    </div>
                    <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: '#e0e0e0' }}>
                    {card.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── PULL QUOTE ───────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden" style={{ background: '#0a0a0a' }}>
        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span
              className="block text-[7rem] leading-none font-black mb-[-1.5rem]"
              style={{ color: '#8b2fc9', fontFamily: 'var(--font-heading)' }}
              aria-hidden="true"
            >
              "
            </span>
            <blockquote
              className="text-xl md:text-2xl italic leading-relaxed"
              style={{ color: '#e0e0e0', fontFamily: 'var(--font-heading)' }}
            >
              {education.quote.text}
            </blockquote>
            <p className="mt-5 text-sm font-semibold tracking-widest uppercase" style={{ color: '#8b2fc9' }}>
              {education.quote.attribution}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ROW ──────────────────────────────────────────────── */}
      <section className="py-16" style={{ background: '#000000', borderTop: '1px solid rgba(139,47,201,0.25)' }}>
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between flex-wrap gap-4"
          >
            <p className="text-sm" style={{ color: '#a0a0a0' }}>
              Want to see how this education translates to real-world experience?
            </p>
            <Link
              to="/work-experience"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-white transition-all"
              style={{ background: '#8b2fc9' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#7b2ab8')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
            >
              <span>{education.cta.label}</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
