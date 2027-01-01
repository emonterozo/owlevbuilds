import './globals.css';

import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono, Sora } from 'next/font/google';

import { ContactFooter } from '@/components/contact-footer';
import { Header } from '@/components/header';
import { site } from '@/content/site';

const sora = Sora({ variable: '--font-sora', subsets: ['latin'] });
const dmSans = DM_Sans({ variable: '--font-dm-sans', subsets: ['latin'] });
const jetbrains = JetBrains_Mono({ variable: '--font-jetbrains', subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${dmSans.variable} ${jetbrains.variable} antialiased`}
    >
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-white px-4 py-3 font-semibold text-primary-500 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <ContactFooter />
      </body>
    </html>
  );
}
