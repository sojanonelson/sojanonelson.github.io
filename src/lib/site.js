// Single source of truth for SEO metadata, sitemap and structured data.
export const SITE_URL = "https://sojanonelson.github.io";
export const NAME = "Sojan O Nelson";
export const ROLE = "Software Engineer";
export const TITLE = `${NAME} | Software Engineer in Bangalore`;
export const DESCRIPTION =
  "Sojan O Nelson is a Bangalore-based software engineer who designs and ships secure, production-grade web, mobile and IoT software with React, Next.js and Node.js.";

// Static 1200x630 share image (public/og-image.png).
export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: `${NAME}, Software Engineer in Bangalore` };

export const SAME_AS = [
  "https://github.com/sojanonelson",
  "https://www.linkedin.com/in/sojanonelson",
  "https://www.youtube.com/@CodeBrotherIn",
];

export const KNOWS_ABOUT = [
  "Software Engineering",
  "Full-Stack Web Development",
  "React",
  "Next.js",
  "Node.js",
  "MongoDB",
  "IoT",
  "Web Application Security",
  "Penetration Testing",
];

// Section routes render the same single page, so they point their canonical
// URL at the home page to avoid duplicate-content signals.
export const sectionMetadata = (title, description) => ({
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title: `${title} | ${NAME}`, description, url: "/", siteName: NAME, type: "profile", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: `${title} | ${NAME}`, description, images: [OG_IMAGE.url] },
});
