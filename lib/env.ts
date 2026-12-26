const developmentDefaults: Record<string, string> = {
  FORM_SIGNING_SECRET: "development-only-secret",
  REPOSITORY_URL: "https://github.com/example/harbor-and-vale",
};

export function requireEnv(name: string): string {
  const fallback =
    process.env.NODE_ENV === "production" ? undefined : developmentDefaults[name];
  const value = process.env[name] || fallback;
  if (!value) {
    throw new Error(
      `${name} is not set. Copy .env.example to .env.local and fill it in.`,
    );
  }
  return value;
}

export function getSiteUrl(): string {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}
