import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import AnimatedSection from './AnimatedSection';
import { Mail, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

/* ── Contact-info tiles ── */
const contactLinks = [
  {
    id: 'github-link',
    Icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.725-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.304-5.466-1.333-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.002 0c2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.803 5.624-5.475 5.921.43.372.823 1.102.823 2.222 0 1.604-.014 2.896-.014 3.286 0 .319.216.694.825.576C20.565 21.795 24 17.297 24 12c0-6.63-5.37-12-12-12Z" />
      </svg>
    ),
    label: 'GitHub',
    text: 'github.com/Mohitss10',
    href: 'https://github.com/Mohitss10',
    external: true,
  },
  {
    id: 'linkedin-link',
    Icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM3.56 20.452h3.554V9H3.56v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
      </svg>
    ),
    label: 'LinkedIn',
    text: 'mohit-gawande-774402253',
    href: 'https://linkedin.com/in/mohit-gawande-774402253/',
    external: true,
  },
  {
    id: 'email-link',
    Icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
    label: 'Email',
    text: 'Send a message via the form',
    href: '#contact',
    external: false,
  },
];

/* ── Shared input class builder ── */
const inputCls = (hasError) =>
  [
    'w-full px-4 py-3 rounded-xl bg-bg-secondary text-text-primary text-sm',
    'placeholder:text-text-secondary/40 outline-none transition-all duration-200',
    'border focus:ring-1',
    hasError
      ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
      : 'border-white/[0.08] focus:border-accent/40 focus:ring-accent/[0.15]',
  ].join(' ');

/* ════════════════════════════════════════
   Contact Component
   ════════════════════════════════════════ */
const Contact = () => {
  const formRef = useRef(null);

  const [fields, setFields] = useState({
    name: '', email: '', subject: '', message: '', _trap: '',
  });
  const [errors,  setErrors]  = useState({});
  const [status,  setStatus]  = useState('idle');  // idle | loading | success | error
  const [errMsg,  setErrMsg]  = useState('');

  /* ── Validation ── */
  const validate = () => {
    const e = {};
    if (!fields.name.trim())    e.name    = 'Name is required.';
    if (!fields.email.trim()) {
      e.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!fields.subject.trim()) e.subject = 'Subject is required.';
    if (!fields.message.trim()) {
      e.message = 'Message is required.';
    } else if (fields.message.trim().length < 10) {
      e.message = 'Message must be at least 10 characters.';
    }
    return e;
  };

  /* ── Field change handler ── */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  /* ── Submit handler ── */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check — bots fill the hidden _trap field
    if (fields._trap) return;

    const valErrors = validate();
    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      return;
    }

    setStatus('loading');
    setErrMsg('');

    const serviceId  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setErrMsg(
        'EmailJS is not configured yet. Please add your credentials to the .env file. ' +
        'See README.md for instructions.',
      );
      return;
    }

    try {
      const result = await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      });

      if (result.status === 200) {
        setStatus('success');
        setFields({ name: '', email: '', subject: '', message: '', _trap: '' });
      } else {
        throw new Error(`Unexpected status: ${result.status}`);
      }
    } catch (err) {
      console.error('EmailJS send error:', err);
      setStatus('error');
      setErrMsg(
        err?.text ||
        'Something went wrong while sending. Please try again or reach me via GitHub/LinkedIn.',
      );
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setErrMsg('');
  };

  /* ════ Render ════ */
  return (
    <section id="contact" className="py-24 bg-bg-secondary" aria-label="Contact section">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Section header */}
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="section-line" aria-hidden="true" />
            <span className="text-accent font-mono text-xs tracking-widest uppercase">Contact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary">
            Let's work together
          </h2>
          <p className="text-text-secondary mt-3 max-w-xl leading-relaxed">
            Have a project in mind or want to discuss an opportunity? I'd love to
            hear from you — my inbox is always open.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-10 xl:gap-14">

          {/* ── Left: contact info ── */}
          <AnimatedSection delay={0.1} className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-text-primary font-heading font-semibold text-lg mb-3">
                Get in touch
              </h3>
              <p className="text-text-secondary leading-relaxed text-sm">
                Whether you have a question, a project idea or just want to say hello —
                fill out the form or reach me via the links below.
              </p>
            </div>

            <div className="space-y-3">
              {contactLinks.map(({ id,Icon, label, text, href, external }) => (
                <a
                  key={id}
                  id={id}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.08] bg-bg-card card-glow hover:border-accent/[0.2] group transition-all duration-200"
                  aria-label={`${label}: ${text}`}
                >
                  <div className="p-2.5 rounded-lg bg-accent/[0.08] border border-accent/[0.15] group-hover:bg-accent/[0.14] transition-colors flex-shrink-0">
                    <div className="text-accent">
  {Icon}
</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-text-secondary text-xs font-mono mb-0.5">{label}</div>
                    <div className="text-text-primary text-sm group-hover:text-accent transition-colors truncate">
                      {text}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </AnimatedSection>

          {/* ── Right: form ── */}
          <AnimatedSection delay={0.18} className="lg:col-span-3">
            <div className="p-7 sm:p-8 rounded-2xl border border-white/[0.08] bg-bg-card">
              <AnimatePresence mode="wait">

                {/* ── Success state ── */}
                {status === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-14 text-center gap-5"
                    role="alert"
                    aria-live="polite"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent/[0.1] border border-accent/20 flex items-center justify-center">
                      <CheckCircle2 size={30} className="text-accent" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-text-primary font-heading font-bold text-xl mb-2">
                        Message sent!
                      </h3>
                      <p className="text-text-secondary text-sm max-w-xs">
                        Thanks for reaching out. I'll get back to you as soon as possible.
                      </p>
                    </div>
                    <button
                      onClick={resetForm}
                      id="contact-send-another-btn"
                      className="px-5 py-2.5 rounded-xl border border-white/[0.1] text-text-secondary text-sm hover:border-accent/30 hover:text-accent transition-all duration-200"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}

                {/* ── Form state ── */}
                {status !== 'success' && (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    className="space-y-5"
                    noValidate
                    aria-label="Contact form"
                  >
                    {/* Honeypot — hidden from real users */}
                    <input
                      type="text"
                      name="_trap"
                      value={fields._trap}
                      onChange={handleChange}
                      tabIndex={-1}
                      aria-hidden="true"
                      style={{ display: 'none' }}
                    />

                    {/* Error banner */}
                    {status === 'error' && errMsg && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-start gap-3 p-4 rounded-xl border border-red-500/20 bg-red-500/[0.06]"
                        role="alert"
                        aria-live="assertive"
                      >
                        <AlertCircle size={15} className="text-red-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <p className="text-red-400 text-sm leading-relaxed">{errMsg}</p>
                      </motion.div>
                    )}

                    {/* Row: Name + Email */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block text-text-secondary text-xs font-mono mb-2">
                          Name <span className="text-red-400" aria-label="required">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={fields.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className={inputCls(!!errors.name)}
                          disabled={status === 'loading'}
                          autoComplete="name"
                          aria-required="true"
                          aria-describedby={errors.name ? 'err-name' : undefined}
                        />
                        {errors.name && (
                          <p id="err-name" className="text-red-400 text-xs mt-1" role="alert">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-text-secondary text-xs font-mono mb-2">
                          Email <span className="text-red-400" aria-label="required">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={fields.email}
                          onChange={handleChange}
                          placeholder="you@email.com"
                          className={inputCls(!!errors.email)}
                          disabled={status === 'loading'}
                          autoComplete="email"
                          aria-required="true"
                          aria-describedby={errors.email ? 'err-email' : undefined}
                        />
                        {errors.email && (
                          <p id="err-email" className="text-red-400 text-xs mt-1" role="alert">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="contact-subject" className="block text-text-secondary text-xs font-mono mb-2">
                        Subject <span className="text-red-400" aria-label="required">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={fields.subject}
                        onChange={handleChange}
                        placeholder="What's this about?"
                        className={inputCls(!!errors.subject)}
                        disabled={status === 'loading'}
                        aria-required="true"
                        aria-describedby={errors.subject ? 'err-subject' : undefined}
                      />
                      {errors.subject && (
                        <p id="err-subject" className="text-red-400 text-xs mt-1" role="alert">{errors.subject}</p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="contact-message" className="block text-text-secondary text-xs font-mono mb-2">
                        Message <span className="text-red-400" aria-label="required">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={fields.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project or inquiry…"
                        rows={5}
                        className={`${inputCls(!!errors.message)} resize-none`}
                        disabled={status === 'loading'}
                        aria-required="true"
                        aria-describedby={errors.message ? 'err-message' : undefined}
                      />
                      {errors.message && (
                        <p id="err-message" className="text-red-400 text-xs mt-1" role="alert">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      id="contact-submit-btn"
                      disabled={status === 'loading'}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-bg-primary font-heading font-semibold text-sm hover:bg-accent-dim transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99]"
                      aria-label="Send message"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={15} aria-hidden="true" />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Contact;
