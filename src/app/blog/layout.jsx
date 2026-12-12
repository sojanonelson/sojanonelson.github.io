// Kept out of the index until the blog API is live in production
// (the page currently fetches from a localhost API, so crawlers see no posts).
export const metadata = {
  title: "Blog",
  description: "Engineering notes by Sojan O Nelson on web engineering, AI and security.",
  alternates: { canonical: "/blog/" },
  robots: { index: false, follow: true },
};

export default function BlogLayout({ children }) {
  return children;
}
