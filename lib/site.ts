/**
 * Site-wide configuration. Edit these values before deploying.
 * No environment variables or backend are required.
 */
export const site = {
  name: "NEXORA AI",
  /** Replace with your real inbox. All "Book a call" email CTAs use this. */
  contactEmail: "hello@your-domain.com",
  /**
   * Optional: a real booking link (Calendly, Cal.com, etc.). While empty, the
   * "Book 15-min Call" buttons scroll to the contact section instead.
   */
  bookingUrl: "",
  /**
   * Approved social profiles, shown in the footer only when listed here.
   * Example: { label: "LinkedIn", href: "https://www.linkedin.com/company/your-company" }
   * Left empty on purpose: no profiles are invented.
   */
  socials: [] as { label: string; href: string }[],
  /**
   * Public URL, used for metadata only (canonical, Open Graph, sitemap).
   * On Vercel this resolves to the production domain automatically.
   */
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://your-domain.com",
};

export const bookingHref = site.bookingUrl || "#contact";

export const bookingMailto = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
  "Strategy call request",
)}&body=${encodeURIComponent(
  "Hi NEXORA AI,\n\nI'd like to book a free strategy call.\n\nCompany:\nWhat I'd like to automate:\nBest times to talk:\n",
)}`;
