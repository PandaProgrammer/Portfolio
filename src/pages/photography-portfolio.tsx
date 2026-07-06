import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Camera, MapPin, ArrowRight, Images } from 'lucide-react';
import { photography_portfolio } from 'virtual:content';
import PhotoLightbox from '@/components/PhotoLightbox';

// Media slot paths — these are asset infrastructure (not user-visible text).
// Kay can swap real photos via the Asset Manager; the slot system resolves the URL.
// Album cover images sourced from pandakay.gay — all from photography-portfolio page
const SLOT_URLS: Record<string, string> = {
  'kiddo-ash':        '/assets/images/56c4eb7e6e21286c9b03b95c7fea9fbd.jpg', // child with karaoke mics
  'kristyn':          '/assets/images/79abcacf00b592dd02cf380c2562f42e.jpg', // woman joyful pose outdoors
  'pets':             '/assets/images/8db218614b686c6b0cb254a055c35c11.jpg', // IMG_3151
  'world-lens':       '/assets/images/08b6211b0d18f760e69a631fff82cbb6.jpg', // soldier statue / AZ flags
  'jack-jack':        '/assets/images/ed476f845fb23705a5d73b412dacd756.jpg', // child in car with purple seat covers
  'pups-nana':        '/assets/images/8a07f383209dd5fe483c0cd03ef5fd02.jpg', // person in car with purple glasses
  'headshots':        '/assets/images/6cebcbc11e0aad415aa43ef29bc79fbb.jpg', // portrait with rhinestone choker
  'birthday-mermaid': '/assets/images/02f16387bf5f8a877ba4a1b9eb66316b.jpg', // colorful face paint at festival
  'kelly-jackie':     '/assets/images/75f60ca924493832699f3564f0996167.jpg', // close-up portrait with glasses
};

interface LightboxState {
  albumId: string;
  index: number;
}

export default function PhotographyPortfolioPage() {
  const site = 'https://pandakay.gay';
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  function openAlbum(albumId: string) {
    setLightbox({ albumId, index: 0 });
  }

  function closeLightbox() {
    setLightbox(null);
  }

  function prevPhoto() {
    if (!lightbox) return;
    const images = [SLOT_URLS[lightbox.albumId]];
    setLightbox({ ...lightbox, index: (lightbox.index - 1 + images.length) % images.length });
  }

  function nextPhoto() {
    if (!lightbox) return;
    const images = [SLOT_URLS[lightbox.albumId]];
    setLightbox({ ...lightbox, index: (lightbox.index + 1) % images.length });
  }

  const activeAlbum = lightbox
    ? photography_portfolio.albums.find((a) => a.id === lightbox.albumId)
    : null;

  return (
    <>
      <Helmet>
        <title>Photography Portfolio — Kay's Portfolio</title>
        <meta
          name="description"
          content="Kay's photography portfolio — candid family portraits, pet photos, headshots, and lifestyle photography based in Phoenix/Mesa, Arizona."
        />
        <link rel="canonical" href={`${site}/photography-portfolio`} />
        <meta property="og:title" content="Photography Portfolio — Kay's Portfolio" />
        <meta property="og:description" content="Candid family portraits, pet photos, headshots, and lifestyle photography from Phoenix/Mesa, AZ." />
        <meta property="og:url" content={`${site}/photography-portfolio`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${site}/photography-portfolio#webpage`,
          name: "Photography Portfolio — Kay's Portfolio",
          url: `${site}/photography-portfolio`,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#person` },
        })}</script>
      </Helmet>

      {/* ─── INTRO ────────────────────────────────────────────────── */}
      <section className="relative pt-20 pb-14 overflow-hidden" style={{ background: '#000000' }}>
        {/* Oversized label */}
        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[9rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.07)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          PHOTO
        </span>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-start gap-6 max-w-3xl">
            {/* Panda mascot accent */}
            <img
              src="/assets/images/d07c26834d2b6567e0870c989000b2aa.png"
              alt="Kay's panda mascot"
              className="h-20 w-auto object-contain shrink-0 hidden sm:block opacity-75"
              width={60}
              height={96}
              loading="eager"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' as const }}
            >
              <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#8b2fc9' }}>
                {photography_portfolio.hero.eyebrow}
              </p>
              <h1
                className="text-4xl md:text-5xl font-black text-white mb-3 leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {photography_portfolio.hero.heading}
              </h1>
              <p className="text-lg mb-1" style={{ color: '#c084fc' }}>
                {photography_portfolio.hero.subheading}
              </p>
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={14} style={{ color: '#a0a0a0' }} />
                <p className="text-sm" style={{ color: '#a0a0a0' }}>
                  {photography_portfolio.hero.location}
                </p>
              </div>

              {/* Hiatus notice */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-5"
                style={{
                  background: 'rgba(139,47,201,0.1)',
                  border: '1px solid rgba(139,47,201,0.35)',
                  color: '#c084fc',
                }}
              >
                <Camera size={14} />
                <span>{photography_portfolio.hero.hiatus}</span>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-white transition-all"
                  style={{ background: '#8b2fc9' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#7b2ab8')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
                >
                  <span>{photography_portfolio.hero.cta}</span>
                  <ArrowRight size={16} />
                </Link>
                {/* DEV ONLY — remove after album covers are confirmed */}
                <Link
                  to="/dev-image-ref"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-md text-sm font-mono transition-all"
                  style={{
                    background: 'rgba(109,201,47,0.1)',
                    border: '1px dashed #6dc92f',
                    color: '#6dc92f',
                  }}
                >
                  🛠 View image reference
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Gradient divider */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' as const }}
            className="mt-10 h-px"
            style={{ background: 'linear-gradient(to right, #8b2fc9, transparent)' }}
          />
        </div>
      </section>

      {/* ─── "BE KIND" profile image ──────────────────────────────── */}
      <section className="py-0" style={{ background: '#000000' }}>
        <div className="container mx-auto px-4 max-w-xs">
          <img
            src="/assets/images/026b51af82158b9754033ca55e88c17d.jpg"
            alt="Be Kind"
            className="w-full h-auto rounded-xl object-cover"
            style={{ border: '1px solid rgba(139,47,201,0.3)' }}
            loading="lazy"
          />
        </div>
      </section>

      {/* ─── ALBUM GRID ───────────────────────────────────────────── */}
      <section className="py-16 relative" style={{ background: '#0a0a0a' }}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="p-2 rounded-lg" style={{ background: 'rgba(139,47,201,0.15)' }}>
              <Images size={20} style={{ color: '#8b2fc9' }} />
            </div>
            <h2
              className="text-3xl font-black text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Albums
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photography_portfolio.albums.map((album, i) => (
              <motion.button
                key={album.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                onClick={() => openAlbum(album.id)}
                className="group relative rounded-2xl overflow-hidden text-left focus:outline-none focus-visible:ring-2"
                style={{
                  border: '1px solid rgba(139,47,201,0.3)',
                  aspectRatio: '4/3',
                }}
                aria-label={`Open album: ${album.title}`}
              >
                {/* Cover image */}
                <img
                  src={SLOT_URLS[album.id]}
                  alt={album.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={600}
                  height={450}
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
                  }}
                />

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: 'rgba(139,47,201,0.25)' }}
                >
                  <div
                    className="p-3 rounded-full"
                    style={{ background: 'rgba(139,47,201,0.6)', border: '2px solid #c084fc' }}
                  >
                    <Camera size={24} style={{ color: '#fff' }} />
                  </div>
                </div>

                {/* Album title */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p
                    className="text-sm font-bold text-white leading-snug"
                    style={{ fontFamily: 'var(--font-heading)', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}
                  >
                    {album.title}
                  </p>
                </div>

                {/* Purple glow border on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: 'inset 0 0 0 2px #8b2fc9' }}
                />
              </motion.button>
            ))}
          </div>

          {/* "Popish" content image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10 max-w-sm mx-auto"
          >
            <img
              src="/assets/images/fa10cde3740051906e27f3b4ad76e890.jpg"
              alt="Popish"
              className="w-full h-auto rounded-xl object-cover"
              style={{ border: '1px solid rgba(139,47,201,0.3)' }}
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* ─── CLOSING CTA ──────────────────────────────────────────── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #000000 0%, rgba(139,47,201,0.1) 100%)', borderTop: '2px solid #8b2fc9', borderBottom: '2px solid #8b2fc9' }}
      >
        <div className="container mx-auto px-4 text-center max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-4xl md:text-5xl font-black text-white mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {photography_portfolio.closing.text}
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-md font-semibold text-white transition-all"
              style={{ background: '#8b2fc9' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#7b2ab8')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
            >
              <span>{photography_portfolio.closing.cta}</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── LIGHTBOX ─────────────────────────────────────────────── */}
      {lightbox && activeAlbum && (
        <PhotoLightbox
          albumTitle={activeAlbum.title}
          images={[SLOT_URLS[lightbox.albumId]]}
          currentIndex={lightbox.index}
          onClose={closeLightbox}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}
    </>
  );
}
