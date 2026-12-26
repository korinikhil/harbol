import { z } from "zod";
import { enquiry } from "./content";

const { messages } = enquiry;

// zod normally compiles validators with `new Function`. The site's
// Content-Security-Policy forbids that, and even the attempt is reported as a
// violation in the browser, so the compiler is switched off.
z.config({ jitless: true });

export const ENQUIRY_FORM_ID = "enquiry-form";
export const HONEYPOT_FIELD = "reference";
export const STAMP_FIELD = "startedAt";

export const enquiryFields = ["name", "email", "boatLength", "startMonth"] as const;

export type EnquiryField = (typeof enquiryFields)[number];
export type EnquiryValues = Record<EnquiryField, string>;
export type EnquiryFieldErrors = Partial<Record<EnquiryField, string>>;
export type MonthOption = { value: string; label: string };

export type Enquiry = {
  name: string;
  email: string;
  boatLength: number;
  startMonth: string;
};

export type EnquiryValidation =
  { ok: true; enquiry: Enquiry } | { ok: false; fieldErrors: EnquiryFieldErrors };

const START_MONTH_COUNT = 12;

const monthLabel = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function monthValue(date: Date) {
  return date.toISOString().slice(0, 7);
}

export function currentMonthValue(today: Date) {
  return monthValue(today);
}

export function listStartMonths(today: Date): MonthOption[] {
  return Array.from({ length: START_MONTH_COUNT }, (_, index) => {
    const month = new Date(
      Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1 + index, 1),
    );
    return { value: monthValue(month), label: monthLabel.format(month) };
  });
}

function buildSchema(acceptedMonths: readonly string[]) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, messages.nameMissing)
      .min(2, messages.nameLength)
      .max(80, messages.nameLength),
    email: z
      .string()
      .trim()
      .min(1, messages.emailMissing)
      .max(254, messages.emailInvalid)
      .pipe(z.email(messages.emailInvalid)),
    boatLength: z
      .string()
      .trim()
      .min(1, messages.boatLengthMissing)
      .regex(/^\d+$/, messages.boatLengthInvalid)
      .transform(Number)
      .pipe(
        z
          .number()
          .min(15, messages.boatLengthInvalid)
          .max(200, messages.boatLengthInvalid),
      ),
    startMonth: z
      .string()
      .min(1, messages.startMonthMissing)
      .refine((value) => acceptedMonths.includes(value), messages.startMonthInvalid),
  });
}

function isEnquiryField(key: PropertyKey | undefined): key is EnquiryField {
  return enquiryFields.some((field) => field === key);
}

export function validateEnquiry(
  values: EnquiryValues,
  acceptedMonths: readonly string[],
): EnquiryValidation {
  const result = buildSchema(acceptedMonths).safeParse(values);
  if (result.success) {
    return { ok: true, enquiry: result.data };
  }

  const fieldErrors: EnquiryFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (isEnquiryField(field) && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }
  return { ok: false, fieldErrors };
}

export function readEnquiryValues(formData: FormData): EnquiryValues {
  const read = (field: EnquiryField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value : "";
  };
  return {
    name: read("name"),
    email: read("email"),
    boatLength: read("boatLength"),
    startMonth: read("startMonth"),
  };
}
