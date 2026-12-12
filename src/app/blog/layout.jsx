// Kept out of the index while the blog is an "under development" page:
// a page with no posts adds nothing for search engines.
export const metadata = {
  title: "Blog",
  description: "Engineering notes by Sojan O Nelson on web engineering, AI and security.",
  alternates: { canonical: "/blog/" },
  robots: { index: false, follow: true },
};

export default function BlogLayout({ children }) {
  return children;
}
