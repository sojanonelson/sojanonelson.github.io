import PortfolioView from "../../components/PortfolioView";
import { sectionMetadata } from "../../lib/site";

export const metadata = sectionMetadata(
  "Skills & Education",
  "Skills, tech stack and education of Sojan O Nelson: React, Next.js, Node.js, MongoDB, IoT and web security."
);

export default function AboutPage() {
  return <PortfolioView />;
}
