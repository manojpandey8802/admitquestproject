import type { Metadata } from "next";
import { poppins } from "@/ui/fonts";
import "../styles/base/_reset.scss";
import "../styles/utils/_mixins.scss";
import { CourseProvider } from "@/context/CourseContext";

export const metadata: Metadata = {
  title: "Admit Quest",
  description: "Apply. Earn. Get Admitted",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className}`}>
        <CourseProvider>
          {children}
        </CourseProvider>
      </body>
    </html>
  );
}
