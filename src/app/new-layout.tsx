import Analytics from "@/components/GoogleAnalytics";
import Clarity from "@/components/Clarity";
import { Metadata } from "next";
import { poppins } from "@/ui/fonts";
import { usePathname } from 'next/navigation';

const isProduction = process.env.NODE_ENV === 'production';

export const metadata: Metadata = {
  title: "Your New Layout Title",
  description: "Description for pages using this layout",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function NewRootLayout({ children }: RootLayoutProps) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  return (
    <html lang="en">
      <head>
      {!isProduction && (
          <meta name="robots" content="noindex, nofollow" />
        )}
        <Clarity />
        <meta name="facebook-domain-verification" content="l2yvywmr928fgovyaqi5hszbd2b223" />
        {isHomePage && (
          <>
            <title>AdmitQuest – Your College Admission Companion</title>
            <meta name="description" content="Start your journey to top colleges with AdmitQuest. Easy applications, smart recommendations, and more."></meta>
          </>
        )}
      </head>
      <body className={`${poppins.className}`}>
        <Analytics />
        {children}
      </body>
    </html>
  );
}