'use client';

import { ThemeProvider } from 'next-themes';
import { KindeProvider } from '@kinde-oss/kinde-auth-nextjs';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <KindeProvider>{children}</KindeProvider>
    </ThemeProvider>
  );
}
