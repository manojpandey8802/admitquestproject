export interface OnboardingProps {
    normalText: string;
    highlightText: string;
    paraContent: string;
    currentStep: number;
    onNext: () => void;
    hideSkipButton?: string;
  }