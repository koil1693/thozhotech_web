import { FormEvent, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { COMPANY_INFO, TAWK_CONFIG } from '../data/siteContent';
import { isTawkConfigured, openTawkChat } from '../components/TawkChat';
import {
  buildSafeMailtoUrl,
  FIELD_LIMITS,
  PROJECT_STAGES,
  PROJECT_TYPES,
  resolveAllowlistedValue,
  type SanitizedInquiry,
  validateInquiryPayload,
  type ValidationErrors,
} from '../utils/security';

interface SubmittedState {
  data: SanitizedInquiry;
  referenceCode: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTopic = resolveAllowlistedValue(
    searchParams.get('topic'),
    PROJECT_TYPES,
    PROJECT_TYPES[0]
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [projectType, setProjectType] = useState<string>(initialTopic);
  const [stage, setStage] = useState<string>(PROJECT_STAGES[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<SubmittedState | null>(null);
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);
  const [chatNotice, setChatNotice] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'address' | null>(null);

  async function handleCopy(kind: 'email' | 'address', value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(kind);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const now = Date.now();
    if (now - lastSubmitAt < 2000) {
      setErrors({ form: 'Please wait a moment before submitting again.' });
      return;
    }

    const result = validateInquiryPayload({
      name,
      email,
      phone,
      organization,
      projectType,
      stage,
      message,
      honeypot,
    });

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...result.data,
          honeypot,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: ValidationErrors;
        inquiry?: { referenceCode?: string };
      };

      if (!response.ok || !payload.ok) {
        setErrors(
          payload.errors ?? {
            form: payload.error || 'Could not submit inquiry right now. Please try again or email us directly.',
          }
        );
        return;
      }

      setLastSubmitAt(now);
      setSubmittedState({
        data: result.data,
        referenceCode: payload.inquiry?.referenceCode ?? 'RECEIVED',
      });
    } catch {
      setErrors({
        form: `Network error sending your inquiry. Please try again or email ${COMPANY_INFO.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setSubmittedState(null);
    setErrors({});
    setMessage('');
    setHoneypot('');
  }

  function handleOpenLiveChat() {
    if (isTawkConfigured() && openTawkChat()) {
      setChatNotice(false);
      return;
    }
    setChatNotice(true);
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Let's build your next digital solution together"
        description="Reach out via our contact form, start a live chat, email us directly, or visit our office in Singamparai, Mukkudal, Tirunelveli District."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column: Address, Email, Live Chat */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#F9FBFE] p-7 shadow-2xs">
              <h2 className="text-lg font-bold text-slate-950">Office &amp; Direct Contact</h2>

              <ul className="mt-5 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0A3C6D]" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-slate-900">Address</p>
                      <button
                        type="button"
                        onClick={() => handleCopy('address', COMPANY_INFO.location)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-[#4C4C4A] transition-colors hover:border-[#BFDBFA] hover:text-[#0062C3]"
                      >
                        {copiedField === 'address' ? (
                          <>
                            <Check className="h-3 w-3 text-[#0062C3]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <address className="mt-0.5 not-italic leading-relaxed text-[#4C4C4A]">
                      {COMPANY_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0062C3]" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-slate-900">Email</p>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', COMPANY_INFO.email)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-[#4C4C4A] transition-colors hover:border-[#BFDBFA] hover:text-[#0062C3]"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="h-3 w-3 text-[#0062C3]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-medium text-[#0062C3] hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </li>

                {COMPANY_INFO.phone && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0062C3]" />
                    <div>
                      <p className="font-semibold text-slate-900">Mobile</p>
                      <a
                        href={`tel:${COMPANY_INFO.phone}`}
                        className="font-medium text-slate-700 hover:text-[#0062C3]"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </li>
                )}

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0062C3]" />
                  <div>
                    <p className="font-semibold text-slate-900">Response Time</p>
                    <p className="text-[#4C4C4A]">{COMPANY_INFO.responseSla}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Live Chat (tawk.to) Card */}
            <div className="rounded-2xl border border-[#BFDBFA] bg-gradient-to-br from-[#F2F7FD] via-white to-[#EBF4FD]/80 p-7 text-slate-900">
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-5 w-5 text-[#0062C3]" />
                <h2 className="text-base font-bold text-slate-950">Live Chat Support</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#4C4C4A]">
                Need quick answers about our services or an upcoming project? Connect with our team
                through live chat powered by{' '}
                <a
                  href={TAWK_CONFIG.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0062C3] underline"
                >
                  tawk.to
                </a>
                .
              </p>
              <button
                type="button"
                onClick={handleOpenLiveChat}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0062C3] px-4 py-2.5 text-sm font-semibold text-white shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0A3C6D]"
              >
                <MessageCircle className="h-4 w-4 text-sky-200" />
                Start Live Chat
              </button>
              {chatNotice && (
                <p className="mt-3 rounded-lg border border-[#BFDBFA] bg-[#F2F7FD] px-3 py-2 text-xs text-[#4C4C4A]">
                  Live chat widget activates once your tawk.to Property ID and Widget ID are added
                  (`VITE_TAWK_PROPERTY_ID` &amp; `VITE_TAWK_WIDGET_ID`). Meanwhile, send your
                  inquiry using the contact form or email{' '}
                  <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-[#0062C3] underline">
                    {COMPANY_INFO.email}
                  </a>
                  .
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Hardened Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9">
              <h2 className="text-xl font-bold text-slate-950">Send Us a Message</h2>
              <p className="mt-1 text-sm text-[#4C4C4A]">
                Tell us about your requirements and our team will get back to you promptly.
              </p>

              {submittedState ? (
                <div className="py-8">
                  <div className="text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF4FD] text-[#0062C3]">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#0062C3]">
                      Reference · {submittedState.referenceCode}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-slate-950">
                      Inquiry Received
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4C4C4A]">
                      Thank you, <span className="font-semibold text-slate-900">{submittedState.data.name}</span>.
                      Your inquiry has been logged for our team, and we will respond within one
                      business day.
                    </p>
                  </div>

                  <div className="mt-6 rounded-xl border border-[#D6E6F7] bg-[#F6F9FD] p-4 text-left text-xs text-[#4C4C4A]">
                    <p>
                      <strong className="text-slate-900">Service:</strong>{' '}
                      {submittedState.data.projectType} ({submittedState.data.stage})
                    </p>
                    <p className="mt-1">
                      <strong className="text-slate-900">Reply Email:</strong>{' '}
                      {submittedState.data.email}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-lg bg-[#0062C3] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#0A3C6D]"
                    >
                      Submit Another Inquiry
                    </button>
                    <a
                      href={buildSafeMailtoUrl(COMPANY_INFO.email, submittedState.data)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#4C4C4A] hover:bg-[#F6F9FD]"
                    >
                      <Mail className="h-4 w-4 text-[#0062C3]" />
                      Also Send via Email App
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {errors.form && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                      <span>{errors.form}</span>
                    </div>
                  )}

                  {/* Honeypot field hidden from human users to deter automated bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company-website">Website</label>
                    <input
                      id="company-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.name}
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0062C3] focus:ring-2 focus:ring-[#0062C3]/20"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email}
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@organization.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0062C3] focus:ring-2 focus:ring-[#0062C3]/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-800">
                        Mobile / Phone (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        maxLength={FIELD_LIMITS.phone}
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0062C3] focus:ring-2 focus:ring-[#0062C3]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="block text-sm font-medium text-slate-800">
                        Organization / Institution
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        maxLength={FIELD_LIMITS.organization}
                        autoComplete="organization"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="School, business, or organization"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0062C3] focus:ring-2 focus:ring-[#0062C3]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-type" className="block text-sm font-medium text-slate-800">
                        Service Needed
                      </label>
                      <select
                        id="contact-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0062C3] focus:ring-2 focus:ring-[#0062C3]/20"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-stage" className="block text-sm font-medium text-slate-800">
                        Project Stage
                      </label>
                      <select
                        id="contact-stage"
                        value={stage}
                        onChange={(e) => setStage(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0062C3] focus:ring-2 focus:ring-[#0062C3]/20"
                      >
                        {PROJECT_STAGES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                        Message *
                      </label>
                      <span className="font-mono text-[11px] text-slate-400">
                        {message.length}/{FIELD_LIMITS.message}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      maxLength={FIELD_LIMITS.message}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your project, goals, or how we can help..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0062C3] focus:ring-2 focus:ring-[#0062C3]/20"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0062C3] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0A3C6D] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-sky-200" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-sky-200" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F6F9FD] px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-slate-950">Find Us on Google Maps</h2>
                <p className="text-xs text-[#4C4C4A]">{COMPANY_INFO.location}</p>
              </div>
              <a
                href={COMPANY_INFO.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFA] bg-white px-3.5 py-2 text-xs font-semibold text-[#0062C3] hover:bg-[#EBF4FD]"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <iframe
              title="Thozho Technologies Office Location"
              src={COMPANY_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 sm:h-96"
            />
          </div>
        </div>
      </section>
    </>
  );
}
