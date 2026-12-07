import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please add a little more detail (at least 10 characters).';
  }

  return errors;
}

const fieldClasses = (hasError) =>
  `mt-1.5 w-full rounded-xl border bg-navy/60 px-4 py-3 text-sm text-heading placeholder:text-body/50 transition-colors focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/25'
      : 'border-line focus:border-accent focus:ring-accent/25'
  }`;

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitMessage, setSubmitMessage] = useState('');

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      setCopiedField('');
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
    setSubmitMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const subject = encodeURIComponent(`${form.subject.trim()} — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    );

    // No backend email service is configured. Hand the message to the user's
    // email client instead of pretending the form submits to a server.
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitMessage(
      'Your email app should open with this message ready to send. If it did not open, email me directly using the address above.'
    );
  };

  return (
    <section id="contact" className="relative z-10 border-t border-line/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let’s Build Something Impactful"
            description="Open to React.js and frontend engineering opportunities, as well as conversations about accessible, high-performance web applications."
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Email Card */}
          <RevealOnScroll delay={60} className="h-full">
            <SpotlightCard className="flex h-full flex-col justify-between p-6">
              <div>
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-[#C4B5FD]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-heading">Email</h3>
                <p className="mt-1 break-all text-sm text-body">{PROFILE.email}</p>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="rounded-lg border border-brand/30 bg-brand/15 px-3 py-1.5 text-xs font-medium text-[#DDD6FE] transition hover:bg-brand/25"
                >
                  Email Me
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-body transition hover:text-heading"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>
          </RevealOnScroll>

          {/* Phone Card */}
          <RevealOnScroll delay={120} className="h-full">
            <SpotlightCard className="flex h-full flex-col justify-between p-6">
              <div>
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-heading">Phone</h3>
                <p className="mt-1 text-sm text-body">{PROFILE.phone}</p>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="rounded-lg border border-accent/30 bg-accent/15 px-3 py-1.5 text-xs font-medium text-[#5EEAD4] transition hover:bg-accent/25"
                >
                  Call Me
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-body transition hover:text-heading"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>
          </RevealOnScroll>

          {/* Location & Social Card */}
          <RevealOnScroll delay={180} className="h-full">
            <SpotlightCard className="flex h-full flex-col justify-between p-6">
              <div>
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-[#C4B5FD]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-heading">Location &amp; Profiles</h3>
                <p className="mt-1 text-sm text-body">{PROFILE.location}</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-body transition hover:border-brand/45 hover:text-[#C4B5FD]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-body transition hover:border-accent/45 hover:text-accent"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </SpotlightCard>
          </RevealOnScroll>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact form */}
          <div className="lg:col-span-7">
            <RevealOnScroll delay={80} className="h-full">
              <SpotlightCard className="h-full p-6 sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-[#C4B5FD]">
                    <Send className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-heading">Send a Message</h3>
                </div>

                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="text-sm font-medium text-heading">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={fieldClasses(Boolean(errors.name))}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="text-sm font-medium text-heading">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={fieldClasses(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="text-sm font-medium text-heading">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What would you like to talk about?"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={fieldClasses(Boolean(errors.subject))}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-sm font-medium text-heading">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about the role, project, or idea..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`${fieldClasses(Boolean(errors.message))} resize-y`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand to-accent px-6 py-3 text-sm font-semibold text-[#080D1A] shadow-lg shadow-brand/20 transition hover:brightness-110"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </button>
                    <p className="text-xs text-body/80">
                      This form opens your email app — it does not store your data.
                    </p>
                  </div>

                  <div aria-live="polite" role="status">
                    {submitMessage && (
                      <p className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-xs leading-relaxed text-[#5EEAD4]">
                        {submitMessage}
                      </p>
                    )}
                  </div>
                </form>
              </SpotlightCard>
            </RevealOnScroll>
          </div>

          {/* Direct contact panel */}
          <div className="lg:col-span-5">
            <RevealOnScroll delay={140} className="h-full">
              <SpotlightCard
                className="flex h-full flex-col justify-between p-6 sm:p-8"
                spotlightColor="rgba(45, 212, 191, 0.14)"
              >
                <div>
                  <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-medium text-[#5EEAD4]">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {PROFILE.availability}
                  </span>
                  <h3 className="text-xl font-bold text-heading">
                    Prefer a direct conversation?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    Reach out by email or phone for opportunities, collaborations, or a straight
                    answer about my experience in banking and financial web applications.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm">
                    <li className="flex items-center gap-2.5 text-body">
                      <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="break-all transition-colors hover:text-heading"
                      >
                        {PROFILE.email}
                      </a>
                    </li>
                    <li className="flex items-center gap-2.5 text-body">
                      <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <a
                        href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                        className="transition-colors hover:text-heading"
                      >
                        {PROFILE.phone}
                      </a>
                    </li>
                    <li className="flex items-center gap-2.5 text-body">
                      <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {PROFILE.location}
                    </li>
                  </ul>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-5 py-3 text-sm font-semibold text-[#5EEAD4] transition hover:bg-accent/20"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                  <div className="flex items-center justify-center gap-2">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs font-medium text-body transition hover:border-brand/45 hover:text-[#C4B5FD]"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      LinkedIn
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs font-medium text-body transition hover:border-accent/45 hover:text-accent"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
