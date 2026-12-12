import { SITE_URL } from "../lib/site";

export const dynamic = "force-static";

// Section routes (/about/, /projects/ …) canonicalise to "/", so only the
// home page is listed. Add /blog/ once posts are served from a live API.
export default function sitemap() {
  return [{ url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
