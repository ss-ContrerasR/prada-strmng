import './globals.css';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import { Toaster } from 'sonner';
// import Providers from '@/components/Providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Exness2',
  description: 'Exness2 Streaming',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={cn('min-h-screen font-sans antialiased', inter.className)}>
        {/* <Providers> */}
                <Toaster richColors position="top-center" />
          {children}
        {/* </Providers> */}
      </body>
    </html>
  );
}
