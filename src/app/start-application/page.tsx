import { createMetadata } from "@/components/SEO";
import StartApplication from "./ClientPage";

export const metadata = createMetadata({
  title: "Start Your Application – AdmitQuest",
  description: "Browse available courses and begin your college application through the AdmitQuest platform.",
});

export default function StartApplicationPage() {
  return <StartApplication />;
}
