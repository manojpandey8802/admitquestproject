import MapPageContent from "./ClientPage";
import { createMetadata } from "@/components/SEO";

export const metadata = createMetadata({
  title: "Explore Colleges by Course – AdmitQuest",
  description: "View colleges offering your selected course across different states and UTs.",
});

export default function CollegesPage() {
  return <MapPageContent />;
}
