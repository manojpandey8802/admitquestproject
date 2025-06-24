export type FAQItem = {
    id: string;
    question: string;
    answer: string;
    category?: string;
}

export type FAQCategory = {
    id: string;
    name: string;
    items: FAQItem[];
}

export const faqData: FAQItem[] = [
    {
        id: "1",
        question: " How do I create an AdmitQuest account?",
        answer: "Sign up using your mobile number. It's a mobile-first experience verified via a one-time password (OTP).",
        category: "Account & Profile"
    },
    {
        id: "2",
        question: "How can I edit my personal information?",
        answer: `Go to the "Edit Profile" section in your profile to update your personal and info details`,
        category: "Account & Profile"
    },
    {
        id: "1",
        question: "How do I find colleges for my course or state?",
        answer: "Use the college listing screen to explore colleges based on selected course and location combinations.",
        category: "College Search & Discovery"
    },
    {
        id: "2",
        question: "Will colleges contact me after I search or browse?",
        answer: "No, AdmitQuest protects your privacy—no spam calls or messages from applied colleges, Admitquest will take this responsibility.",
        category: "College Search & Discovery"
    },
    {
        id: "1",
        question: "How do I apply to colleges?",
        answer: "Choose your preferred programs after selecting college, fill out the common application form,  submit it in one go and pay the application fees.",
        category: "Application Process"
    },
    {
        id: "2",
        question: "Can I apply to multiple colleges together?",
        answer: "Yes, AdmitQuest lets you apply to multiple colleges through a single, unified form and payment.",
        category: "Application Process"
    },
    {
        id: "3",
        question: "Where can I review my filled-in application?",
        answer: `Before submitting, you can view all your filled details on the "Application Preview" screen`,
        category: "Application Process"
    },
    {
        id: "1",
        question: "Are there any coupons or discounts while applying?",
        answer: `Yes, available coupons will automatically appear during the payment step, if applicable`,
        category: "Payments & Coupons"
    },
    {
        id: "2",
        question: "My payment failed. What should I do?",
        answer: `You can retry the transaction by returning to the application form and proceeding with payment again.`,
        category: "Payments & Coupons"
    },
    {
        id: "3",
        question: "How will I know if my payment went through?",
        answer: `You'll be redirected to a success page and also receive a confirmation via SMS or email.`,
        category: "Payments & Coupons"
    },
    {
        id: "1",
        question: "How do I check my application status?",
        answer: `Log in to your profile to view the status of each submitted college application`,
        category: "Application Status & Help"
    },
    {
        id: "2",
        question: " I’m facing issues with a college or the admission process. Who can help?",
        answer: ` Use the "Call Us Now" option from the help section to speak directly with our support team.`,
        category: "Application Status & Help"
    }
]; 