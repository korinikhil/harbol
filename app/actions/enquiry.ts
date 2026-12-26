"use server";

import { headers } from "next/headers";
import {
  STAMP_FIELD,
  currentMonthValue,
  listStartMonths,
  readEnquiryValues,
  validateEnquiry,
  type EnquiryFieldErrors,
  type EnquiryValues,
} from "@/lib/enquirySchema";
import { sendEnquiry } from "@/lib/sendEnquiry";
import {
  claimFormStamp,
  createFormStamp,
  isFormStampAcceptable,
  isHoneypotFilled,
  isWithinAttemptLimit,
  isWithinRateLimit,
} from "@/lib/spam";

export type EnquiryFormState =
  | { status: "idle" }
  | { status: "invalid"; values: EnquiryValues; fieldErrors: EnquiryFieldErrors }
  | { status: "rejected"; values: EnquiryValues; freshStamp: string }
  | { status: "failed"; values: EnquiryValues }
  | { status: "sent"; name: string; email: string };

async function readClientAddress() {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

export async function submitEnquiry(
  _previousState: EnquiryFormState,
  formData: FormData,
): Promise<EnquiryFormState> {
  const now = Date.now();
  const values = readEnquiryValues(formData);
  const rejected: EnquiryFormState = {
    status: "rejected",
    values,
    freshStamp: createFormStamp(now),
  };

  try {
    const clientAddress = await readClientAddress();
    if (!(await isWithinAttemptLimit(clientAddress))) {
      return rejected;
    }

    const stamp = formData.get(STAMP_FIELD);
    if (isHoneypotFilled(formData) || !isFormStampAcceptable(stamp, now)) {
      return rejected;
    }

    const today = new Date(now);
    const acceptedMonths = [
      currentMonthValue(today),
      ...listStartMonths(today).map((month) => month.value),
    ];
    const validation = validateEnquiry(values, acceptedMonths);
    if (!validation.ok) {
      return { status: "invalid", values, fieldErrors: validation.fieldErrors };
    }

    if (!(await isWithinRateLimit(clientAddress)) || !(await claimFormStamp(stamp))) {
      return rejected;
    }

    await sendEnquiry(validation.enquiry);
    return {
      status: "sent",
      name: validation.enquiry.name,
      email: validation.enquiry.email,
    };
  } catch {
    // Nothing is logged here: the error could carry the enquiry's contents.
    return { status: "failed", values };
  }
}
