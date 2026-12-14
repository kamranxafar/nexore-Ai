/**
 * Site-wide configuration. Edit these values before deploying.
 * No environment variables or backend are required.
 */
export const site = {
  name: "NEXORA AI",
  /** Replace with your real inbox. All "Book a call" email CTAs use this. */
  contactEmail: "hello@your-domain.com",
  /**
   * Public URL, used for metadata only (canonical, Open Graph, sitemap).
   * On Vercel this resolves to the production domain automatically; replace the
   * fallback with your custom domain once you have one.
   */
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://your-domain.com",
};

export const bookingMailto = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
  "Strategy call request",
)}&body=${encodeURIComponent(
  "Hi NEXORA AI,\n\nI'd like to book a free strategy call.\n\nCompany:\nWhat I'd like to automate:\nBest times to talk:\n",
)}`;
