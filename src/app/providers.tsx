'use client';

import { SessionProvider } from 'next-auth/react';
import { CourseProvider } from '@/context/CourseContext';
import { UserProvider } from '@/context/UserContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <UserProvider>
        <CourseProvider>
          {children}
        </CourseProvider>
      </UserProvider>
    </SessionProvider>
  );
}
