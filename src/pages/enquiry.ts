import { SERVICES } from '../content/data.js';
import { LANGS } from '../site/i18n.js';

/** What the enquiry form sends. Every field is optional on the wire. */
export interface EnquiryInput {
  name?: unknown;
  email?: unknown;
  organisation?: unknown;
  service?: unknown;
  timeline?: unknown;
  message?: unknown;
  /** Website or reference link (optional). */
  reference?: unknown;
  /** Approximate budget, in the visitor's own words (optional). */
  budget?: unknown;
  /** Honeypot: hidden from people, filled in by simple bots. */
  website?: unknown;
}

export interface Enquiry {
  name: string;
  email: string;
  organisation: string;
  service: string;
  timeline: string;
  message: string;
  reference: string;
  budget: string;
}

export type EnquiryField = keyof Enquiry;
export type EnquiryError = 'required' | 'email' | 'tooLong' | 'tooShort' | 'choice';

export const TIMELINES = ['flexible', 'asap', 'month', 'quarter'] as const;
export const LIMITS = { name: 120, email: 200, organisation: 160, message: 4000, messageMin: 10, reference: 300, budget: 120 } as const;

/** Service values the form offers: every service title, plus "other". */
export const SERVICE_VALUES = new Set<string>(['other', ...SERVICES.flatMap((s) => LANGS.map((l) => s.title[l]))]);

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type EnquiryResult =
  | { ok: true; enquiry: Enquiry; bot: boolean }
  | { ok: false; values: Enquiry; errors: Partial<Record<EnquiryField, EnquiryError>> };

/** Checks an enquiry. Returns the cleaned values, or the values with errors per field. */
export function validateEnquiry(input: EnquiryInput): EnquiryResult {
  const values: Enquiry = {
    name: text(input.name),
    email: text(input.email),
    organisation: text(input.organisation),
    service: text(input.service),
    timeline: text(input.timeline),
    message: text(input.message),
    reference: text(input.reference),
    budget: text(input.budget),
  };
  const errors: Partial<Record<EnquiryField, EnquiryError>> = {};

  if (!values.name) errors.name = 'required';
  else if (values.name.length > LIMITS.name) errors.name = 'tooLong';

  if (!values.email) errors.email = 'required';
  else if (values.email.length > LIMITS.email) errors.email = 'tooLong';
  else if (!EMAIL.test(values.email)) errors.email = 'email';

  if (values.organisation.length > LIMITS.organisation) errors.organisation = 'tooLong';
  if (values.service && !SERVICE_VALUES.has(values.service)) errors.service = 'choice';
  if (values.timeline && !(TIMELINES as readonly string[]).includes(values.timeline)) errors.timeline = 'choice';

  if (!values.message) errors.message = 'required';
  else if (values.message.length < LIMITS.messageMin) errors.message = 'tooShort';
  else if (values.message.length > LIMITS.message) errors.message = 'tooLong';

  if (values.reference.length > LIMITS.reference) errors.reference = 'tooLong';
  if (values.budget.length > LIMITS.budget) errors.budget = 'tooLong';

  if (Object.keys(errors).length > 0) return { ok: false, values, errors };
  return { ok: true, enquiry: values, bot: text(input.website) !== '' };
}
