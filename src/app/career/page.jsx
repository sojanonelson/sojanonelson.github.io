import PortfolioView from "../../components/PortfolioView";
import { sectionMetadata } from "../../lib/site";

export const metadata = sectionMetadata(
  "Experience",
  "Career of Sojan O Nelson, from full-stack developer at Fosoft Solutions to Technology Designer at Webyfy IOT."
);

export default function CareerPage() {
  return <PortfolioView />;
}
