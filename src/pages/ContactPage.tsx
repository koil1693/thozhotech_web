import { FormEvent, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, Send, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { COMPANY_INFO } from '../data/siteContent';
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

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTopic = resolveAllowlistedValue(
    searchParams.get('topic'),
    PROJECT_TYPES,
    PROJECT_TYPES[0]
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [projectType, setProjectType] = useState<string>(initialTopic);
  const [stage, setStage] = useState<string>(PROJECT_STAGES[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [sanitizedSubmission, setSanitizedSubmission] = useState<SanitizedInquiry | null>(null);
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const now = Date.now();
    if (now - lastSubmitAt < 2000) {
      setErrors({ form: 'Please wait a moment before submitting again.' });
      return;
    }

    const result = validateInquiryPayload({
      name,
      email,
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
    setLastSubmitAt(now);
    setSanitizedSubmission(result.data);
  }

  function handleReset() {
    setSanitizedSubmission(null);
    setErrors({});
    setMessage('');
    setHoneypot('');
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start a conversation about your next system"
        description="Share a brief overview of what you are building or modernizing. We will follow up to schedule a focused technical discovery call."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/40 p-7 shadow-2xs">
              <h2 className="text-lg font-bold text-slate-950">Direct Contact</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Prefer reaching out directly? Send your requirements or RFP notes to our team.
              </p>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#004A8F]" />
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-medium text-[#004A8F] hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                  <div>
                    <p className="font-semibold text-slate-900">Location</p>
                    <p className="text-slate-600">{COMPANY_INFO.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                  <div>
                    <p className="font-semibold text-slate-900">Response Time</p>
                    <p className="text-slate-600">{COMPANY_INFO.responseSla}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-amber-50/80 p-7 text-slate-900">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-600">
                What Helps Us Prepare
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li>• Key user roles and approval workflows involved</li>
                <li>• Existing tools, spreadsheets, or legacy systems in use</li>
                <li>• Target channels (web portal, mobile app, APIs)</li>
                <li>• Desired launch timeline or pilot milestones</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9">
              {sanitizedSubmission ? (
                <div className="py-10 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h2 className="mt-4 text-2xl font-bold text-slate-950">
                    Inquiry Ready to Send
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you,{' '}
                    <span className="font-semibold text-slate-900">
                      {sanitizedSubmission.name}
                    </span>
                    . Your validated summary for{' '}
                    <span className="font-semibold text-slate-900">
                      {sanitizedSubmission.projectType}
                    </span>{' '}
                    is ready. Open your mail client below to send directly to{' '}
                    <a
                      href={buildSafeMailtoUrl(COMPANY_INFO.email, sanitizedSubmission)}
                      className="font-semibold text-[#004A8F] underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#004A8F] focus:ring-2 focus:ring-sky-500/20"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email}
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#004A8F] focus:ring-2 focus:ring-sky-500/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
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
                      placeholder="Company or institution name"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#004A8F] focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-type" className="block text-sm font-medium text-slate-800">
                        Focus Area
                      </label>
                      <select
                        id="contact-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#004A8F] focus:ring-2 focus:ring-sky-500/20"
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
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#004A8F] focus:ring-2 focus:ring-sky-500/20"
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
                        Project Summary *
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
                      placeholder="Briefly describe your workflow, users, and goals..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#004A8F] focus:ring-2 focus:ring-sky-500/20"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#004A8F] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#003b73] sm:w-auto"
                  >
                    <Send className="h-4 w-4 text-amber-300" />
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
