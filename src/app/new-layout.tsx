import Analytics from "@/components/GoogleAnalytics";
import Clarity from "@/components/Clarity";
import { Metadata } from "next";
import { poppins } from "@/ui/fonts";

const isProduction = process.env.NODE_ENV === 'production';


export const metadata: Metadata = {
  title: "Your New Layout Title", // Optional: Define a default title
  description: "Description for pages using this layout", // Optional: Define a default description
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function NewRootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
      {!isProduction && (
          <meta name="robots" content="noindex, nofollow" />
        )}
        <Clarity />
      </head>
      <body className={`${poppins.className}`}>
        <Analytics />
        {children}
      </body>
    </html>
  );
}