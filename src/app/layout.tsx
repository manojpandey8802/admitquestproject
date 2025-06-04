"use client"; // Mark this component as a Client Component

// import { createMetadata } from "@/components/SEO";
import NewRootLayout from "./new-layout";
import DesktopLayout from "./desktop-layout";
// import { Metadata } from "next";
import { usePathname } from "next/navigation";

// export const metadata: Metadata = createMetadata({
//   title: "AdmitQuest – Your College Admission Companion",
//   description: "Start your journey to top colleges with AdmitQuest. Easy applications, smart recommendations, and more.",
// });

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const pathname = usePathname();
  console.log("pathname",pathname)
  const alternateViewPaths = ['/articles', '/aboutus', '/terms' , '/privacy', '/frequentlyaskedquestions'];
  const isDesktopPath = !alternateViewPaths.some(path => pathname?.startsWith(path));
  
  console.log("isDesktop", isDesktopPath);

  return (
    <NewRootLayout>
      <div style={{ backgroundColor: isDesktopPath ? '#131313' : 'white' }}>
        {isDesktopPath ? <DesktopLayout>{children}</DesktopLayout> : children}
      </div>
    </NewRootLayout>
  );
}