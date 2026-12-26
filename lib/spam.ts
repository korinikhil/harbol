import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { requireEnv } from "./env";
import { HONEYPOT_FIELD } from "./enquirySchema";

const MIN_FILL_TIME_MS = 3_000;
const MAX_STAMP_AGE_MS = 24 * 60 * 60 * 1000;
const MAX_ACCEPTED_ENQUIRIES = 5;
const MAX_ATTEMPTS = 30;
const RATE_WINDOW_SECONDS = 10 * 60;

function sign(issuedAt: string) {
  return createHmac("sha256", requireEnv("FORM_SIGNING_SECRET"))
    .update(issuedAt)
    .digest("base64url");
}

export function createFormStamp(now = Date.now()) {
  const issuedAt = String(now);
  return `${issuedAt}.${sign(issuedAt)}`;
}

export function isFormStampAcceptable(
  stamp: FormDataEntryValue | null,
  now: number,
): stamp is string {
  if (typeof stamp !== "string") {
    return false;
  }
  const [issuedAt, signature, ...extra] = stamp.split(".");
  if (!issuedAt || !signature || extra.length > 0) {
    return false;
  }

  const expected = Buffer.from(sign(issuedAt));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) {
    return false;
  }

  const age = now - Number(issuedAt);
  return age >= MIN_FILL_TIME_MS && age <= MAX_STAMP_AGE_MS;
}

export function isHoneypotFilled(formData: FormData) {
  return formData.get(HONEYPOT_FIELD) !== "";
}

type CounterStore = {
  increment(key: string, windowSeconds: number): Promise<number>;
};

const memoryCounters = new Map<string, { count: number; expiresAt: number }>();

const memoryStore: CounterStore = {
  async increment(key, windowSeconds) {
    const now = Date.now();
    for (const [storedKey, counter] of memoryCounters) {
      if (counter.expiresAt <= now) {
        memoryCounters.delete(storedKey);
      }
    }

    const counter = memoryCounters.get(key);
    if (!counter) {
      memoryCounters.set(key, { count: 1, expiresAt: now + windowSeconds * 1000 });
      return 1;
    }
    counter.count += 1;
    return counter.count;
  },
};

const upstashPipelineResult = z.tuple([z.object({ result: z.number() }), z.unknown()]);

function createUpstashStore(url: string, token: string): CounterStore {
  return {
    async increment(key, windowSeconds) {
      const response = await fetch(`${url}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, windowSeconds, "NX"],
        ]),
      });
      if (!response.ok) {
        throw new Error(`Rate limit store answered ${response.status}`);
      }
      const [increment] = upstashPipelineResult.parse(await response.json());
      return increment.result;
    },
  };
}

function getCounterStore() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? createUpstashStore(url, token) : memoryStore;
}

function hashed(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

// Every request to the form counts here, valid or not, so a script cannot
// hammer the action with junk. The limit is loose enough that a person
// correcting mistakes never reaches it.
export async function isWithinAttemptLimit(clientAddress: string) {
  const key = `enquiry-attempts:${hashed(clientAddress)}`;
  const attempts = await getCounterStore().increment(key, RATE_WINDOW_SECONDS);
  return attempts <= MAX_ATTEMPTS;
}

export async function isWithinRateLimit(clientAddress: string) {
  const key = `enquiry:${hashed(clientAddress)}`;
  const accepted = await getCounterStore().increment(key, RATE_WINDOW_SECONDS);
  return accepted <= MAX_ACCEPTED_ENQUIRIES;
}

// A stamp can carry one accepted enquiry. Without this, one page load would
// be enough to replay the same stamp for a day.
export async function claimFormStamp(stamp: string) {
  const key = `enquiry-stamp:${hashed(stamp)}`;
  const uses = await getCounterStore().increment(key, MAX_STAMP_AGE_MS / 1000);
  return uses === 1;
}
