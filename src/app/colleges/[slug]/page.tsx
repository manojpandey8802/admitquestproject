import CollegesPage from "./ClientPage";
import { createMetadata } from "@/components/SEO";

export const metadata = createMetadata({
  title: "Top Colleges in – AdmitQuest",
  description: "Explore top-rated colleges in AdmitQuest to find your best match and apply easily.",
});

export default function CollegesListingPage() {
  return <CollegesPage />;
}
