import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { PROFILE, type SocialLink } from '../data/profile';
import { Reveal } from './Reveal';

interface ContactProps {
  onPlaceholderSocial: (social: SocialLink) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact({ onPlaceholderSocial }: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) {
      next.name = 'Please enter your full name.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) {
      next.subject = 'Please add a subject line.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedMailto) {
      setPreparedMailto(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const bodyText = `Hi ${PROFILE.fullName},\n\n${values.message.trim()}\n\n---\nFrom: ${values.name.trim()}\nReply to: ${values.email.trim()}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;
    setPreparedMailto(mailtoHref);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PROFILE.email}\nSubject: ${values.subject.trim()}\nFrom: ${values.name.trim()} <${values.email.trim()}>\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const githubSocial = PROFILE.socials.find((s) => s.id === 'github')!;
  const linkedinSocial = PROFILE.socials.find((s) => s.id === 'linkedin')!;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/[0.06] bg-[#0A0E1A]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-blue-400">Contact</p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white"
          >
            Let&apos;s Work Together
          </h2>
          <p className="mt-3 max-w-[58ch] text-[15px] sm:text-base leading-relaxed text-slate-400">
            Open to entry-level developer roles, internships, and collaborative
            web or machine learning projects.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact details */}
          <Reveal delay={0.06} className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-[#101626] border border-white/[0.08] p-6 divide-y divide-white/[0.07]">
              {/* Email */}
              <div className="pb-5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-blue-400">
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block text-sm font-medium text-white hover:text-blue-400 transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] text-slate-400 hover:text-white hover:border-white/[0.2] transition-colors"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="py-5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-blue-400">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Phone</p>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="mt-0.5 block font-mono text-sm font-medium text-white hover:text-blue-400 transition-colors tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] text-slate-400 hover:text-white hover:border-white/[0.2] transition-colors"
                >
                  {copiedPhone ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <div className="py-5 flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-blue-400">
                  <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">LinkedIn</p>
                  {linkedinSocial.isPlaceholder ? (
                    <button
                      type="button"
                      onClick={() => onPlaceholderSocial(linkedinSocial)}
                      className="mt-0.5 text-sm font-medium text-slate-200 hover:text-blue-400 transition-colors text-left break-all"
                    >
                      {linkedinSocial.displayValue}
                    </button>
                  ) : (
                    <a
                      href={linkedinSocial.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-sm font-medium text-white hover:text-blue-400 transition-colors break-all"
                    >
                      {linkedinSocial.displayValue}
                    </a>
                  )}
                </div>
              </div>

              {/* GitHub */}
              <div className="py-5 flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-blue-400">
                  <Github className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">GitHub</p>
                  {githubSocial.isPlaceholder ? (
                    <button
                      type="button"
                      onClick={() => onPlaceholderSocial(githubSocial)}
                      className="mt-0.5 text-sm font-medium text-slate-200 hover:text-blue-400 transition-colors text-left break-all"
                    >
                      {githubSocial.displayValue}
                    </button>
                  ) : (
                    <a
                      href={githubSocial.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-sm font-medium text-white hover:text-blue-400 transition-colors break-all"
                    >
                      {githubSocial.displayValue}
                    </a>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="pt-5 flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/12 text-violet-400">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Validated contact form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#101626] border border-white/[0.08] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl bg-[#080B14] border border-white/[0.1] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl bg-[#080B14] border border-white/[0.1] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Opportunity or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  className="w-full rounded-xl bg-[#080B14] border border-white/[0.1] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  className="w-full resize-y rounded-xl bg-[#080B14] border border-white/[0.1] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-500 leading-relaxed">
                  Form delivery backend is not connected yet — validated messages
                  can be opened directly in your email app.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
              </div>

              {/* Honest draft ready banner after validation passes */}
              {preparedMailto && (
                <div
                  role="status"
                  className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-slate-200"
                >
                  <p className="font-medium text-white">
                    Message validated — no email service is connected yet
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Nothing was sent automatically. Use either button below to
                    send your message via your email client or copy the draft.
                  </p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={preparedMailto}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.15] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/[0.08] transition-colors"
                    >
                      {copiedDraft ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {copiedDraft ? 'Draft Copied' : 'Copy Draft'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
