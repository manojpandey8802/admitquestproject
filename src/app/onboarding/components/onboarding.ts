export interface OnboardingProps {
    imageSrc: string;
    normalText: string;
    highlightText: string;
    paraContent: string;
    currentStep: number;
    onNext: () => void;
    hideSkipButton?: string;
  }