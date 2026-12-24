export const SITE_NAME = "Yérima Na'ari";

/** Promoter of the project, shown in the footer and structured data. */
export const PROMOTER = "AMS Solutions";

/**
 * Public URL of the site. Set NEXT_PUBLIC_SITE_URL once the domain is chosen;
 * on Vercel the production URL is used automatically until then.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
