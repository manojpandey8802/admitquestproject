import OnboardingComponent from "./ClientPage";
import { createMetadata } from "@/components/SEO";

export const metadata = createMetadata({
  title: "Onboarding On AdmitQuest",
  description: "Begin your personalized onboarding to find the right colleges and streamline your admission process.",
});

const Onboarding = () => {
  return <OnboardingComponent />;
};

export default Onboarding;