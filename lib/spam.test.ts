import { beforeAll, describe, expect, it } from "vitest";
import { HONEYPOT_FIELD } from "./enquirySchema";
import {
  claimFormStamp,
  createFormStamp,
  isFormStampAcceptable,
  isHoneypotFilled,
  isWithinAttemptLimit,
  isWithinRateLimit,
} from "./spam";

const SECOND = 1000;
const HOUR = 60 * 60 * SECOND;
const issuedAt = Date.UTC(2026, 11, 25, 12);

beforeAll(() => {
  process.env.FORM_SIGNING_SECRET = "test-secret";
});

describe("form stamp", () => {
  it("is accepted three seconds after it was issued", () => {
    const stamp = createFormStamp(issuedAt);
    expect(isFormStampAcceptable(stamp, issuedAt + 3 * SECOND)).toBe(true);
  });

  it("is rejected when the form comes back faster than that", () => {
    const stamp = createFormStamp(issuedAt);
    expect(isFormStampAcceptable(stamp, issuedAt + 2 * SECOND)).toBe(false);
  });

  it("is rejected once it is more than a day old", () => {
    const stamp = createFormStamp(issuedAt);
    expect(isFormStampAcceptable(stamp, issuedAt + 25 * HOUR)).toBe(false);
  });

  it("is rejected when the time has been changed", () => {
    const signature = createFormStamp(issuedAt).split(".")[1];
    const forged = `${issuedAt - HOUR}.${signature}`;
    expect(isFormStampAcceptable(forged, issuedAt + 5 * SECOND)).toBe(false);
  });

  it("is rejected when it is missing or malformed", () => {
    expect(isFormStampAcceptable(null, issuedAt)).toBe(false);
    expect(isFormStampAcceptable("", issuedAt)).toBe(false);
    expect(isFormStampAcceptable("not-a-stamp", issuedAt)).toBe(false);
  });
});

describe("honeypot", () => {
  it("passes when the field is sent empty", () => {
    const formData = new FormData();
    formData.set(HONEYPOT_FIELD, "");
    expect(isHoneypotFilled(formData)).toBe(false);
  });

  it("catches a filled field and a missing one", () => {
    const filled = new FormData();
    filled.set(HONEYPOT_FIELD, "ACME");
    expect(isHoneypotFilled(filled)).toBe(true);
    expect(isHoneypotFilled(new FormData())).toBe(true);
  });
});

describe("rate limit", () => {
  it("allows five submissions from one address and refuses the sixth", async () => {
    const results: boolean[] = [];
    for (let attempt = 0; attempt < 6; attempt += 1) {
      results.push(await isWithinRateLimit("203.0.113.7"));
    }
    expect(results).toEqual([true, true, true, true, true, false]);
  });

  it("counts each address separately", async () => {
    expect(await isWithinRateLimit("203.0.113.8")).toBe(true);
  });

  it("allows thirty attempts of any kind and refuses the next", async () => {
    const results: boolean[] = [];
    for (let attempt = 0; attempt < 31; attempt += 1) {
      results.push(await isWithinAttemptLimit("203.0.113.9"));
    }
    expect(results.slice(0, 30).every(Boolean)).toBe(true);
    expect(results[30]).toBe(false);
  });
});

describe("stamp reuse", () => {
  it("lets a stamp carry one accepted enquiry only", async () => {
    const stamp = createFormStamp(issuedAt);
    expect(await claimFormStamp(stamp)).toBe(true);
    expect(await claimFormStamp(stamp)).toBe(false);
  });
});
