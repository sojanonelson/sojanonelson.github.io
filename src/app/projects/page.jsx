import PortfolioView from "../../components/PortfolioView";
import { sectionMetadata } from "../../lib/site";

export const metadata = sectionMetadata(
  "Projects",
  "Client e-commerce stores and side projects built by Sojan O Nelson with React, Node.js and MongoDB."
);

export default function ProjectsPage() {
  return <PortfolioView />;
}
