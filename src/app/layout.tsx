import { createMetadata } from "@/components/SEO";
import NewRootLayout from "./new-layout";
import DesktopLayout from "./desktop-layout";
import { Metadata } from "next";
import { headers } from "next/headers";

export const metadata: Metadata = createMetadata({
  title: "AdmitQuest – Your College Admission Companion",
  description: "Start your journey to top colleges with AdmitQuest. Easy applications, smart recommendations, and more.",
});

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  
  const headersData = await headers();
  const pathname = headersData.get("x-pathname") || "/articles";
  console.log("Current pathname:", pathname);

  // Define paths that should have a different view
  const alternateViewPaths = ['/articles', '/aboutus', '/resources'];
  const isDesktopPath = !alternateViewPaths.some(path => pathname.startsWith(path));

  return (
    <NewRootLayout>
      {isDesktopPath ? <DesktopLayout>{children}</DesktopLayout> : children}
    </NewRootLayout>
  );
}