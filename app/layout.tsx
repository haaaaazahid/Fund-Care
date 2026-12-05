import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/lib/theme-provider';
import LogoIntro from '@/components/LogoIntro';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloater from '@/components/WhatsAppFloater';

export const metadata: Metadata = {
  title: { default: 'Fund Care | Thoughtful Financial Planning', template: '%s | Fund Care' },
  description: 'Explore financial planning tools and learn about investment, protection, retirement and goal-based planning with Fund Care.',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: 'Fund Care | Thoughtful Financial Planning',
    description: 'Plan with clarity. Build with purpose.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ThemeProvider>
          <LogoIntro />
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] bg-gold text-navy px-4 py-3">Skip to content</a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloater />
        </ThemeProvider>
      </body>
    </html>
  );
}
