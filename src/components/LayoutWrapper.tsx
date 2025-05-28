// components/LayoutWrapper.tsx (Client Component)
'use client';
import { usePathname } from "next/navigation";
import DesktopLayout from "../../src/app/desktop-layout"; // Adjust path if needed

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname();
  const isDesktopPath = !pathname?.startsWith('/some-other-path'); // Your logic

  return (
    <>
      {isDesktopPath ? <DesktopLayout>{children}</DesktopLayout> : children}
    </>
  );
}