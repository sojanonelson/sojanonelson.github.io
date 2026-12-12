import PortfolioView from "../../components/PortfolioView";
import { sectionMetadata } from "../../lib/site";

export const metadata = sectionMetadata(
  "Contact",
  "Contact Sojan O Nelson for full-time roles, freelance projects and security reviews."
);

export default function ContactPage() {
  return <PortfolioView />;
}
