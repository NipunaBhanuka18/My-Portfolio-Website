import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { profile } from '@/data/portfolio';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const title = `${profile.name} | ${profile.role}`;

/*
 * Production origin, used to turn relative metadata URLs (OpenGraph image, etc.)
 * into absolute ones for link previews. Set this to the domain the site is actually
 * deployed on. Note: the CV currently links to my-portfolio-puce-nine-8i62tfzqea.vercel.app.
 */
const SITE_URL = 'https://nipunabhanuka.vercel.app';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: profile.tagline,
  openGraph: {
    title,
    description: profile.tagline,
    type: 'website',
    images: [profile.photos.profileImage],
  },
};

export const viewport = {
  themeColor: '#E3ECE3',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
