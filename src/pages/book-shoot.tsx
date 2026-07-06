import { useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Camera, Send, MapPin, Clock, CalendarDays, User, Mail, Phone, FileText } from 'lucide-react';
import { book_shoot } from 'virtual:content';

const SHOOT_TYPES = [
  { value: 'portrait', label: 'Portrait' },
  { value: 'family', label: 'Family' },
  { value: 'pets', label: 'Pets' },
  { value: 'headshots', label: 'Headshots' },
  { value: 'event', label: 'Event' },
  { value: 'other', label: 'Other' },
] as const;

type ShootType = typeof SHOOT_TYPES[number]['value'];

interface FormState {
  name: string;
  email: string;
  phone: string;
  shootType: ShootType | '';
  preferredDate: string;
  preferredTime: string;
  location: string;
  notes: string;
}

const EMPTY: FormState = {
  name: '',
  email: '',
  phone: '',
  shootType: '',
  preferredDate: '',
  preferredTime: '',
  location: '',
  notes: '',
};

export default function BookShootPage() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.shootType) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/shoot-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm(EMPTY);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const inputStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(139,47,201,0.3)',
    borderRadius: '8px',
    color: '#f5f5f5',
    padding: '0.65rem 0.9rem',
    width: '100%',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  const labelStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    fontSize: '0.8rem',
    fontWeight: 600,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: '#a0a0a0',
    marginBottom: '0.4rem',
  };

  return (
    <>
      <Helmet>
        <title>Book a Shoot — Kay's Portfolio</title>
        <meta name="description" content="Request a photo shoot with Kay — portraits, family, pets, headshots, and more." />
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-20 pb-14 overflow-hidden" style={{ background: '#000000' }}>
        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[9rem] font-black select-none pointer-events-none leading-none hidden lg:block"
          style={{ color: 'rgba(139,47,201,0.07)', fontFamily: 'var(--font-heading)' }}
          aria-hidden="true"
        >
          BOOK
        </span>

        <div className="container mx-auto px-4 relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' as const }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg" style={{ background: 'rgba(139,47,201,0.15)' }}>
                <Camera size={20} style={{ color: '#8b2fc9' }} />
              </div>
              <p className="text-sm font-semibold tracking-widest uppercase" style={{ color: '#8b2fc9' }}>
                {book_shoot.hero.eyebrow}
              </p>
            </div>

            <h1
              className="text-4xl md:text-5xl font-black text-white mb-3 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {book_shoot.hero.heading}
            </h1>
            <p className="text-lg mb-2" style={{ color: '#c084fc' }}>
              {book_shoot.hero.subheading}
            </p>
            <div className="flex items-center gap-2 mb-6">
              <MapPin size={14} style={{ color: '#a0a0a0' }} />
              <p className="text-sm" style={{ color: '#a0a0a0' }}>{book_shoot.hero.location}</p>
            </div>

            {/* Hiatus notice */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
              style={{
                background: 'rgba(201,47,47,0.1)',
                border: '1px solid rgba(201,47,47,0.35)',
                color: '#f87171',
              }}
            >
              <Clock size={14} />
              <span>{book_shoot.hero.hiatusNotice}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' as const }}
            className="mt-10 h-px"
            style={{ background: 'linear-gradient(to right, #8b2fc9, transparent)' }}
          />
        </div>
      </section>

      {/* Form */}
      <section className="py-16" style={{ background: '#0a0a0a' }}>
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-2xl p-8"
            style={{ background: '#111', border: '1px solid rgba(139,47,201,0.25)' }}
          >
            {status === 'success' ? (
              <div className="text-center py-12">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(139,47,201,0.2)', border: '2px solid #8b2fc9' }}
                >
                  <Camera size={28} style={{ color: '#8b2fc9' }} />
                </div>
                <p className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {book_shoot.success.heading}
                </p>
                <p style={{ color: '#a0a0a0' }}>
                  {book_shoot.success.body}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {status === 'error' && (
                  <p className="text-sm rounded-md px-4 py-3" style={{ background: 'rgba(201,47,47,0.15)', border: '1px solid rgba(201,47,47,0.5)', color: '#f87171' }}>
                    {book_shoot.form.errorMessage}
                  </p>
                )}

                {/* Name + Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>
                      <User size={12} />
                      Name <span style={{ color: '#8b2fc9' }}>*</span>
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder={book_shoot.form.namePlaceholder}
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#8b2fc9')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.3)')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>
                      <Mail size={12} />
                      Email <span style={{ color: '#8b2fc9' }}>*</span>
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder={book_shoot.form.emailPlaceholder}
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#8b2fc9')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.3)')}
                    />
                  </div>
                </div>

                {/* Phone + Shoot Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>
                      <Phone size={12} />
                      Phone
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={book_shoot.form.phonePlaceholder}
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#8b2fc9')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.3)')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>
                      <Camera size={12} />
                      Shoot Type <span style={{ color: '#8b2fc9' }}>*</span>
                    </label>
                    <select
                      name="shootType"
                      value={form.shootType}
                      onChange={handleChange}
                      required
                      style={{ ...inputStyle, cursor: 'pointer' }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#8b2fc9')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.3)')}
                    >
                      <option value="" disabled style={{ background: '#111' }}>{book_shoot.form.shootTypePlaceholder}</option>
                      {SHOOT_TYPES.map((t) => (
                        <option key={t.value} value={t.value} style={{ background: '#111' }}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date + Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>
                      <CalendarDays size={12} />
                      Preferred Date
                    </label>
                    <input
                      name="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={handleChange}
                      style={{ ...inputStyle, colorScheme: 'dark' }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#8b2fc9')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.3)')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>
                      <Clock size={12} />
                      Preferred Time
                    </label>
                    <input
                      name="preferredTime"
                      type="time"
                      value={form.preferredTime}
                      onChange={handleChange}
                      style={{ ...inputStyle, colorScheme: 'dark' }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#8b2fc9')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.3)')}
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label style={labelStyle}>
                    <MapPin size={12} />
                    Preferred Location
                  </label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder={book_shoot.form.locationPlaceholder}
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = '#8b2fc9')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.3)')}
                  />
                </div>

                {/* Notes */}
                <div>
                  <label style={labelStyle}>
                    <FileText size={12} />
                    Additional Notes
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={4}
                    placeholder={book_shoot.form.notesPlaceholder}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = '#8b2fc9')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(139,47,201,0.3)')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md font-semibold text-white transition-all disabled:opacity-60"
                  style={{ background: '#8b2fc9' }}
                  onMouseEnter={(e) => { if (status !== 'sending') e.currentTarget.style.background = '#7b2ab8'; }}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '#8b2fc9')}
                >
                  <Send size={16} />
                  <span>{status === 'sending' ? book_shoot.form.sendingLabel : book_shoot.form.submitLabel}</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
