export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 25,
  organization: 150,
  message: 2000,
} as const;

export const PROJECT_TYPES = [
  'Software Development',
  'Web Development',
  'Mobile Application Development',
  'Educational Technology Solutions',
  'Digital Transformation Consulting',
  'Cloud & Infrastructure Services',
  'Data Analytics & Intelligence',
  'Cybersecurity Solutions',
  'UI/UX Design',
  'Branding & Digital Presence',
  'General Consultation',
] as const;

export const PROJECT_STAGES = [
  'New Platform / Idea',
  'Modernizing Existing Systems',
  'Scaling or Upgrading Infrastructure',
  'Ongoing Maintenance & Support',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type ProjectStage = (typeof PROJECT_STAGES)[number];

export interface InquiryInput {
  name: string;
  email: string;
  phone?: string;
  organization: string;
  projectType: string;
  stage: string;
  message: string;
  honeypot?: string;
}

export interface SanitizedInquiry {
  name: string;
  email: string;
  phone: string;
  organization: string;
  projectType: ProjectType;
  stage: ProjectStage;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  organization?: string;
  message?: string;
  form?: string;
}

export type ValidationResult =
  | { ok: true; data: SanitizedInquiry }
  | { ok: false; errors: ValidationErrors };

const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{7,25}$/;

/**
 * Removes all ASCII control characters (including CR/LF) and enforces a strict character cap.
 */
export function sanitizeSingleLine(value: string, maxLength: number): string {
  // eslint-disable-next-line no-control-regex
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  return cleaned.slice(0, maxLength);
}

/**
 * Removes unsafe control characters while preserving standard newlines for message bodies.
 */
export function sanitizeMultiline(value: string, maxLength: number): string {
  const normalized = value.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  // eslint-disable-next-line no-control-regex
  const cleaned = normalized.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  return cleaned.slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > FIELD_LIMITS.email) {
    return false;
  }
  return EMAIL_PATTERN.test(email);
}

export function resolveAllowlistedValue<T extends string>(
  candidate: string | null | undefined,
  allowlist: readonly T[],
  fallback: T
): T {
  if (!candidate) {
    return fallback;
  }
  return allowlist.includes(candidate as T) ? (candidate as T) : fallback;
}

/**
 * Validates and sanitizes contact form payloads before display or mailto handoff.
 */
export function validateInquiryPayload(input: InquiryInput): ValidationResult {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return {
      ok: false,
      errors: { form: 'Submission rejected by automated spam protection.' },
    };
  }

  const name = sanitizeSingleLine(input.name, FIELD_LIMITS.name);
  const email = sanitizeSingleLine(input.email, FIELD_LIMITS.email);
  const phone = sanitizeSingleLine(input.phone ?? '', FIELD_LIMITS.phone);
  const organization = sanitizeSingleLine(input.organization, FIELD_LIMITS.organization);
  const message = sanitizeMultiline(input.message, FIELD_LIMITS.message);
  const projectType = resolveAllowlistedValue(input.projectType, PROJECT_TYPES, PROJECT_TYPES[0]);
  const stage = resolveAllowlistedValue(input.stage, PROJECT_STAGES, PROJECT_STAGES[0]);

  const errors: ValidationErrors = {};

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phone.length > 0 && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (message.length < 10) {
    errors.message = 'Please share a brief summary (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone,
      organization,
      projectType,
      stage,
      message,
    },
  };
}

/**
 * Builds a strictly encoded mailto URI using pre-sanitized fields.
 */
export function buildSafeMailtoUrl(recipient: string, data: SanitizedInquiry): string {
  const safeRecipient = sanitizeSingleLine(recipient, FIELD_LIMITS.email);
  if (!isValidEmail(safeRecipient)) {
    throw new Error('Invalid recipient email configuration');
  }

  const subject = `[${data.projectType}] Inquiry from ${data.name}`;
  const body = [
    `Name: ${data.name}`,
    `Organization: ${data.organization || 'N/A'}`,
    `Phone: ${data.phone || 'N/A'}`,
    `Service: ${data.projectType}`,
    `Project Stage: ${data.stage}`,
    `Reply-To: ${data.email}`,
    '',
    data.message,
  ].join('\n');

  return `mailto:${safeRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
