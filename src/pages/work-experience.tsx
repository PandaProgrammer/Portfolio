import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowRight, Briefcase, Star, Trophy, Wrench } from 'lucide-react';
import { work_experience } from 'virtual:content';

export default function WorkExperiencePage() {
  const site = 'https://pandakay.gay';
  const [openId, setOpenId] = useState<string | null>('godaddy-css3');

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <>
      <Helmet>
        <title>Work Experience — Kay's Portfolio</title>
        <meta
          name="description"
          content="Kay's professional work history — Customer Service Specialist III at GoDaddy, Cashier at Fry's Food and Drug, and STEM volunteer educator."
        />
        <link rel="canonical" href={`${site}/work-experience`} />
        <meta property="og:title" content="Work Experience — Kay's Portfolio" />
        <meta property="og:description" content="13+ years in technical and customer service roles. View Kay's full work history." />
        <meta property="og:url" content={`${site}/work-experience`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': `${site}/work-experience#webpage`,
          name: "Work Experience — Kay's Portfolio",
          url: `${site}/work-experience`,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#person` },
        })}</script>
      </Helmet>

      {/* ─── PAGE HEADER ──────────────────────────────────────────── */}
      <section className="relative pt-20 pb-12 overflow-hidden" style={{ background: '#000000' }}>
        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[10rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.07)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          WORK
        </span>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' as const }}
            className="flex items-center gap-5"
          >
            {/* Panda accent */}
            <img
              src="/assets/images/d07c26834d2b6567e0870c989000b2aa.png"
              alt="Kay's panda mascot"
              className="h-14 w-auto object-contain opacity-75 shrink-0 hidden sm:block"
              width={42}
              height={56}
              loading="eager"
            />
            <div>
              <p
                className="text-sm font-semibold tracking-widest uppercase mb-1"
                style={{ color: '#8b2fc9' }}
              >
                {work_experience.hero.eyebrow}
              </p>
              <h1
                className="text-5xl md:text-6xl font-black text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {work_experience.hero.heading}
              </h1>
            </div>
          </motion.div>

          {/* Gradient divider */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' as const }}
            className="mt-8 h-px"
            style={{ background: 'linear-gradient(to right, #8b2fc9, transparent)' }}
          />
        </div>
      </section>

      {/* ─── ACCORDION LIST ───────────────────────────────────────── */}
      <section className="py-16 relative" style={{ background: '#0a0a0a' }}>
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex flex-col gap-4">
            {work_experience.jobs.map((job, i) => {
              const isOpen = openId === job.id;
              const hasExtra = !!(job.uniqueExperience || job.achievements || job.previousRoles.length);

              return (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="rounded-2xl overflow-hidden"
                  style={{
                    border: isOpen ? '2px solid #8b2fc9' : '1px solid rgba(139,47,201,0.3)',
                    background: isOpen ? 'rgba(139,47,201,0.05)' : '#1a1a1a',
                    boxShadow: isOpen ? '0 0 28px rgba(139,47,201,0.12)' : 'none',
                    transition: 'border 0.2s, background 0.2s, box-shadow 0.2s',
                  }}
                >
                  {/* Trigger row */}
                  <button
                    onClick={() => toggle(job.id)}
                    className="w-full text-left px-7 py-6 flex items-start justify-between gap-4 group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      {/* Icon */}
                      <div
                        className="p-2 rounded-lg shrink-0 mt-0.5 transition-colors"
                        style={{
                          background: isOpen ? 'rgba(139,47,201,0.25)' : 'rgba(139,47,201,0.1)',
                        }}
                      >
                        <Briefcase size={18} style={{ color: '#8b2fc9' }} />
                      </div>

                      <div className="min-w-0">
                        {/* Title + company */}
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className="text-lg font-black text-white leading-tight"
                            style={{ fontFamily: 'var(--font-heading)' }}
                          >
                            {job.title}
                          </span>
                          <span className="text-sm" style={{ color: '#8b2fc9' }}>
                            / {job.company}
                          </span>
                          {job.isCurrent && (
                            <span
                              className="text-xs font-bold px-2 py-0.5 rounded-full"
                              style={{
                                background: 'rgba(139,47,201,0.2)',
                                color: '#c084fc',
                                border: '1px solid rgba(139,47,201,0.45)',
                              }}
                            >
                              Current
                            </span>
                          )}
                        </div>

                        {/* Location + dates */}
                        <p className="text-xs" style={{ color: '#a0a0a0' }}>
                          {job.location}
                          {job.startDate && (
                            <span>
                              {' '}
                              &middot; {job.startDate}
                              {job.endDate ? ` – ${job.endDate}` : ''}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Chevron */}
                    <ChevronDown
                      size={20}
                      className="shrink-0 mt-1 transition-transform duration-300"
                      style={{
                        color: '#8b2fc9',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  </button>

                  {/* Expanded content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' as const }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div
                          className="px-7 pb-8 flex flex-col gap-6"
                          style={{ borderTop: '1px solid rgba(139,47,201,0.2)' }}
                        >
                          {/* Left-border description block */}
                          <div
                            className="mt-6 pl-5 text-sm leading-relaxed"
                            style={{
                              color: '#e0e0e0',
                              borderLeft: '3px solid #8b2fc9',
                            }}
                          >
                            {job.description}
                          </div>

                          {/* Unique experience */}
                          {job.uniqueExperience && (
                            <div
                              className="rounded-xl p-5 flex gap-4"
                              style={{ background: 'rgba(139,47,201,0.08)', border: '1px solid rgba(139,47,201,0.2)' }}
                            >
                              <Star size={18} className="shrink-0 mt-0.5" style={{ color: '#8b2fc9' }} />
                              <div>
                                <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: '#8b2fc9' }}>
                                  Unique Experience
                                </p>
                                <p className="text-sm leading-relaxed" style={{ color: '#e0e0e0' }}>
                                  {job.uniqueExperience}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Achievements */}
                          {job.achievements && (
                            <div
                              className="rounded-xl p-5 flex gap-4"
                              style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)' }}
                            >
                              <Trophy size={18} className="shrink-0 mt-0.5" style={{ color: '#34d399' }} />
                              <div>
                                <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: '#34d399' }}>
                                  Achievements
                                </p>
                                <p className="text-sm leading-relaxed" style={{ color: '#e0e0e0' }}>
                                  {job.achievements}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Previous roles */}
                          {job.previousRoles.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#a0a0a0' }}>
                                Previous Roles at {job.company}
                              </p>
                              <div className="flex flex-col gap-2">
                                {job.previousRoles.map((role) => (
                                  <div
                                    key={role.id}
                                    className="flex items-center justify-between gap-4 rounded-lg px-4 py-3"
                                    style={{ background: '#0a0a0a', border: '1px solid rgba(139,47,201,0.2)' }}
                                  >
                                    <span className="text-sm font-medium text-white">
                                      {role.title}
                                    </span>
                                    <span className="text-xs shrink-0" style={{ color: '#a0a0a0' }}>
                                      {role.dates}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Spacer if no extras */}
                          {!hasExtra && <div />}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SKILLS ───────────────────────────────────────────────── */}
      <section className="py-16 relative overflow-hidden" style={{ background: '#000000' }}>
        <span
          className="absolute right-4 top-8 text-[9rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.06)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          SKILLS
        </span>

        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="p-2 rounded-lg" style={{ background: 'rgba(139,47,201,0.15)' }}>
              <Wrench size={20} style={{ color: '#8b2fc9' }} />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#8b2fc9' }}>
                {work_experience.skills.eyebrow}
              </p>
              <h2
                className="text-3xl font-black text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {work_experience.skills.heading}
              </h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {work_experience.skills.categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
                className="rounded-2xl p-6 flex flex-col gap-4"
                style={{ background: '#1a1a1a', border: '1px solid rgba(139,47,201,0.3)' }}
              >
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#8b2fc9' }}>
                  {cat.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium px-3 py-1.5 rounded-full"
                      style={{
                        background: 'rgba(139,47,201,0.1)',
                        color: '#e0e0e0',
                        border: '1px solid rgba(139,47,201,0.25)',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PULL QUOTE ───────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden" style={{ background: '#000000' }}>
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
              {work_experience.quote.text}
            </blockquote>
            <p className="mt-5 text-sm font-semibold tracking-widest uppercase" style={{ color: '#8b2fc9' }}>
              {work_experience.quote.attribution}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ROW ──────────────────────────────────────────────── */}
      <section
        className="py-16"
        style={{ background: '#0a0a0a', borderTop: '1px solid rgba(139,47,201,0.25)' }}
      >
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between flex-wrap gap-4"
          >
            <p className="text-sm" style={{ color: '#a0a0a0' }}>
              Want to see the academic background behind this experience?
            </p>
            <Link
              to="/education"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-white transition-all"
              style={{ background: '#8b2fc9' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#7b2ab8')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
            >
              <span>{work_experience.cta.label}</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
