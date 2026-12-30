import type { Metadata } from 'next';
import './globals.css';
import { SiteShell } from '../components/shell';

export const metadata: Metadata = {
  title: 'Shayan Ahmed — Software Engineer & React Native Developer',
  description:
    'Portfolio of Shayan Ahmed, a Software Engineer, React Native and MERN stack developer building web and mobile products.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
