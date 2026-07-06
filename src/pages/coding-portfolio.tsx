import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Github, Linkedin, ExternalLink, Code2 } from 'lucide-react';
import { coding_portfolio } from 'virtual:content';

// Asset paths — infrastructure constants, not user-visible text.
// These are source images with text already baked into the pixels; displayed as-is.
const ASSET_THUMBNAIL: Record<string, string> = {
  'kristyn-kay':  '/assets/images/6ee83f99e7eda5746d263707a2b91282.png',
  'primavera':    '/assets/images/1a468ada8c7f53e5865d63b6d84a9e52.jpg',
  'xianthium':    '/assets/images/7b7bf794c9981eb8430174f62aa77dcf.png',
  'russalee':     '/assets/images/7c767aa963ff71ed3c3ceaf2dc37dda2.png',
};

export default function CodingPortfolioPage() {
  const site = 'https://pandakay.gay';

  return (
    <>
      <Helmet>
        <title>Coding Portfolio — Kay's Portfolio</title>
        <meta
          name="description"
          content="Kay's coding projects — a wedding website, a tribute to Primavera Online High School, a text-based game, and a memorial site."
        />
        <link rel="canonical" href={`${site}/coding-portfolio`} />
        <meta property="og:title" content="Coding Portfolio — Kay's Portfolio" />
        <meta property="og:description" content="Web projects and games built by Kay — developer, designer, and creator." />
        <meta property="og:url" content={`${site}/coding-portfolio`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${site}/coding-portfolio#webpage`,
          name: "Coding Portfolio — Kay's Portfolio",
          url: `${site}/coding-portfolio`,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#person` },
        })}</script>
      </Helmet>

      {/* ─── PAGE HEADING ─────────────────────────────────────────── */}
      <section className="relative pt-20 pb-10 overflow-hidden" style={{ background: '#000000' }}>
        {/* Oversized background label */}
        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[9rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.07)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          CODE
        </span>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-start gap-5">
            {/* Panda mascot accent */}
            <img
              src="/assets/images/d07c26834d2b6567e0870c989000b2aa.png"
              alt="Kay's panda mascot"
              className="h-24 w-auto object-contain shrink-0 hidden sm:block opacity-80"
              width={72}
              height={108}
              loading="eager"
            />

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' as const }}
            >
              <p
                className="text-sm font-semibold tracking-widest uppercase mb-2"
                style={{ color: '#8b2fc9' }}
              >
                {coding_portfolio.hero.eyebrow}
              </p>
              <h1
                className="text-5xl md:text-6xl font-black text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {coding_portfolio.hero.heading}
              </h1>
            </motion.div>
          </div>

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

      {/* ─── PROJECT GRID ─────────────────────────────────────────── */}
      <section className="py-16" style={{ background: '#0a0a0a' }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {coding_portfolio.projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                className="group rounded-2xl overflow-hidden flex flex-col transition-all duration-300"
                style={{
                  background: '#1a1a1a',
                  border: '1px solid rgba(139,47,201,0.3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 40px rgba(139,47,201,0.25)';
                  e.currentTarget.style.borderColor = '#8b2fc9';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(139,47,201,0.3)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {/* Thumbnail — source images with embedded text, displayed as-is */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '16/9', background: '#111' }}>
                  <img
                    src={ASSET_THUMBNAIL[project.id]}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={752}
                    height={423}
                  />
                  {/* Subtle bottom fade so card body blends in */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
                    style={{ background: 'linear-gradient(to bottom, transparent, #1a1a1a)' }}
                  />
                </div>

                {/* Card body */}
                <div className="flex flex-col gap-4 p-6 flex-1">
                  <div className="flex items-start gap-3">
                    <div
                      className="p-1.5 rounded-lg shrink-0 mt-0.5"
                      style={{ background: 'rgba(139,47,201,0.15)' }}
                    >
                      <Code2 size={16} style={{ color: '#8b2fc9' }} />
                    </div>
                    <h2
                      className="text-lg font-black text-white leading-snug"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {project.title}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed flex-1" style={{ color: '#a0a0a0' }}>
                    {project.description}
                  </p>

                  {/* CTA button */}
                  {project.disabled ? (
                    <span
                      className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-md text-sm font-semibold cursor-not-allowed select-none"
                      style={{
                        background: 'rgba(139,47,201,0.08)',
                        color: 'rgba(192,132,252,0.4)',
                        border: '1px solid rgba(139,47,201,0.2)',
                      }}
                      aria-disabled="true"
                    >
                      <span>{project.buttonLabel}</span>
                      <ExternalLink size={13} />
                    </span>
                  ) : (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-md text-sm font-semibold text-white transition-all"
                      style={{ background: '#8b2fc9' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = '#7b2ab8')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
                    >
                      <span>{project.buttonLabel}</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LINKS ROW ────────────────────────────────────────────── */}
      <section
        className="py-16"
        style={{ background: '#000000', borderTop: '1px solid rgba(139,47,201,0.2)' }}
      >
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p
              className="text-sm font-semibold tracking-widest uppercase mb-6"
              style={{ color: '#8b2fc9' }}
            >
              {coding_portfolio.links.heading}
            </p>

            <div className="flex flex-wrap gap-4">
              {/* GitHub */}
              <a
                href={coding_portfolio.links.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl font-semibold text-white transition-all"
                style={{
                  background: '#1a1a1a',
                  border: '1px solid rgba(139,47,201,0.35)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#8b2fc9';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(139,47,201,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(139,47,201,0.35)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Github size={20} style={{ color: '#8b2fc9' }} />
                <span>{coding_portfolio.links.github.label}</span>
              </a>

              {/* LinkedIn */}
              <a
                href={coding_portfolio.links.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl font-semibold text-white transition-all"
                style={{
                  background: '#1a1a1a',
                  border: '1px solid rgba(139,47,201,0.35)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#8b2fc9';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(139,47,201,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(139,47,201,0.35)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Linkedin size={20} style={{ color: '#8b2fc9' }} />
                <span>{coding_portfolio.links.linkedin.label}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
