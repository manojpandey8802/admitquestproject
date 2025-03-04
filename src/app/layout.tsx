import type { Metadata } from "next";
import { poppins } from "@/app/ui/fonts";
import "../../styles/base/_reset.scss";
import "../../styles/_mixins.scss";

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
        {children}
      </body>
    </html>
  );
}
