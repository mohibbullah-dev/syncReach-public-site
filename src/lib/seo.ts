/**
 * Central SEO config + helpers.
 * Set VITE_SITE_URL in your env (e.g. https://syncreach.com). Falls back to the placeholder.
 * NOTE: public/robots.txt, public/sitemap.xml also contain https://www.syncreachai.com — replace there too.
 */
export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() || "https://www.syncreachai.com"
).replace(/\/$/, "");

export const SITE_NAME = "SyncReach";
export const DEFAULT_TITLE = "SyncReach | B2B Cold Email & LinkedIn Lead Generation Agency";
export const DEFAULT_DESCRIPTION =
  "SyncReach builds qualified B2B sales pipelines with cold email and LinkedIn outreach, AI personalisation, and appointment setting. Book a free consultation.";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const LOGO_URL = `${SITE_URL}/android-chrome-512x512.png`;

export const SOCIAL_LINKS = [
  "https://www.facebook.com/SyncReachai",
  "https://www.linkedin.com/in/emailmarketerr/",
  "https://x.com/ismail3dartist",
];

export const CONTACT = {
  email: "Safiq@syncreachai.com",
  telephone: "+880 1315 121758",
  locality: "Faridpur, Dhaka",
  country: "BD",
};

/** Per-route head: title, description, canonical, OG + Twitter. */
export function pageHead({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function jsonLdScript(data: unknown) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: LOGO_URL,
  description: DEFAULT_DESCRIPTION,
  email: CONTACT.email,
  telephone: CONTACT.telephone,
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.locality,
    addressCountry: CONTACT.country,
  },
  sameAs: SOCIAL_LINKS,
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#organization` },
};
