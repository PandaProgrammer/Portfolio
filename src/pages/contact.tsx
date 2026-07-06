import { useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Send, Facebook, Instagram, Linkedin } from 'lucide-react';
import { contact } from 'virtual:content';

const socialIcons: Record<string, React.ReactNode> = {
  facebook: <Facebook size={20} />,
  instagram: <Instagram size={20} />,
  linkedin: <Linkedin size={20} />,
};

export default function ContactPage() {
  const site = 'https://pandakay.gay';
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact — Kay's Portfolio</title>
        <meta name="description" content="Get in touch with Kay — developer and technical support specialist." />
        <link rel="canonical" href={`${site}/contact`} />
        <meta property="og:title" content="Contact — Kay's Portfolio" />
        <meta property="og:description" content="Have a project in mind or just want to say hi? Drop Kay a message." />
        <meta property="og:url" content={`${site}/contact`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          '@id': `${site}/contact#webpage`,
          name: "Contact — Kay's Portfolio",
          url: `${site}/contact`,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#person` },
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative py-28 overflow-hidden" style={{ background: '#000000' }}>
        <span
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[12rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.07)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          05
        </span>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: '#8b2fc9' }}>
              {contact.hero.eyebrow}
            </p>
            <h1
              className="text-5xl md:text-6xl font-black text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {contact.hero.heading}
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: '#a0a0a0' }}>
              {contact.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Social */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <div
                className="rounded-2xl p-8"
                style={{ background: '#1a1a1a', border: '1px solid #8b2fc9' }}
              >
                {status === 'success' ? (
                  <div className="text-center py-12">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'rgba(139,47,201,0.2)', border: '2px solid #8b2fc9' }}
                    >
                      <Send size={28} style={{ color: '#8b2fc9' }} />
                    </div>
                    <p className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                      Message Sent!
                    </p>
                    <p style={{ color: '#a0a0a0' }}>{contact.form.successMessage}</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {status === 'error' && (
                      <p className="text-sm rounded-md px-4 py-3" style={{ background: 'rgba(201,47,47,0.15)', border: '1px solid rgba(201,47,47,0.5)', color: '#f87171' }}>
                        Couldn't send your message — please try again.
                      </p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-sm font-medium" style={{ color: '#e0e0e0' }}>
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder={contact.form.namePlaceholder}
                          className="rounded-md px-4 py-3 text-sm outline-none transition-all"
                          style={{
                            background: '#0a0a0a',
                            border: '1px solid rgba(139,47,201,0.4)',
                            color: '#e0e0e0',
                          }}
                          onFocus={(e) => (e.currentTarget.style.border = '1px solid #8b2fc9')}
                          onBlur={(e) => (e.currentTarget.style.border = '1px solid rgba(139,47,201,0.4)')}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium" style={{ color: '#e0e0e0' }}>
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder={contact.form.emailPlaceholder}
                          className="rounded-md px-4 py-3 text-sm outline-none transition-all"
                          style={{
                            background: '#0a0a0a',
                            border: '1px solid rgba(139,47,201,0.4)',
                            color: '#e0e0e0',
                          }}
                          onFocus={(e) => (e.currentTarget.style.border = '1px solid #8b2fc9')}
                          onBlur={(e) => (e.currentTarget.style.border = '1px solid rgba(139,47,201,0.4)')}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="subject" className="text-sm font-medium" style={{ color: '#e0e0e0' }}>
                        Subject
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder={contact.form.subjectPlaceholder}
                        className="rounded-md px-4 py-3 text-sm outline-none transition-all"
                        style={{
                          background: '#0a0a0a',
                          border: '1px solid rgba(139,47,201,0.4)',
                          color: '#e0e0e0',
                        }}
                        onFocus={(e) => (e.currentTarget.style.border = '1px solid #8b2fc9')}
                        onBlur={(e) => (e.currentTarget.style.border = '1px solid rgba(139,47,201,0.4)')}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-sm font-medium" style={{ color: '#e0e0e0' }}>
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={handleChange}
                        placeholder={contact.form.messagePlaceholder}
                        className="rounded-md px-4 py-3 text-sm outline-none transition-all resize-none"
                        style={{
                          background: '#0a0a0a',
                          border: '1px solid rgba(139,47,201,0.4)',
                          color: '#e0e0e0',
                        }}
                        onFocus={(e) => (e.currentTarget.style.border = '1px solid #8b2fc9')}
                        onBlur={(e) => (e.currentTarget.style.border = '1px solid rgba(139,47,201,0.4)')}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md font-semibold text-white transition-all disabled:opacity-60"
                      style={{ background: '#8b2fc9' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = '#7b2ab8')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
                    >
                      {status === 'sending' ? 'Sending…' : contact.form.submitLabel}
                      <Send size={16} />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h2
                  className="text-2xl font-bold text-white mb-6"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {contact.social.heading}
                </h2>
                <div className="flex flex-col gap-4">
                  {contact.social.links.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl transition-all"
                      style={{
                        background: '#1a1a1a',
                        border: '1px solid rgba(139,47,201,0.3)',
                        color: '#e0e0e0',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.border = '1px solid #8b2fc9';
                        e.currentTarget.style.color = '#8b2fc9';
                        e.currentTarget.style.boxShadow = '0 0 16px rgba(139,47,201,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.border = '1px solid rgba(139,47,201,0.3)';
                        e.currentTarget.style.color = '#e0e0e0';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <span>{socialIcons[link.id]}</span>
                      <span className="font-medium text-sm">{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Panda mascot */}
              <div className="mt-4 flex justify-center">
                <img
                  src="/assets/images/d07c26834d2b6567e0870c989000b2aa.png"
                  alt="Panda mascot"
                  className="h-32 w-auto object-contain opacity-60"
                  width={85}
                  height={128}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
