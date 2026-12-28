import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { DemoBanner } from '@/components/DemoBanner';
import { siteChrome } from '@/config/site-content';
// Cormorant Garamond and DM Sans ship in @bitbaum/design-tokens; ./fonts is generated from it.
import { body, display } from './fonts';

const chrome = siteChrome();

// A shared link and a browser tab show these two and nothing else, so both
// say what this is.
const TITLE = `${chrome.name} — ${chrome.tagline} · fiktive Demo`;
const DESCRIPTION =
  'Erfundene französische Boulangerie in Zürich — Demo der OrangeCat Site Factory, keine echte Bäckerei.';

export const metadata: Metadata = {
  title: {
    default: TITLE,
    template: `%s · ${chrome.name}`,
  },
  description: DESCRIPTION,
  // openGraph is what LinkedIn, WhatsApp and Slack read. Without it they fall
  // back to guessing, and a demo shown to a prospect previews as a bare link.
  // noindex above is about SEARCH, which is a different question from sharing.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'de_CH',
  },
  // A demo about a fictional business has no business in a search index.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">
        <DemoBanner />
        {children}

        {/* Loki feedback widget — env-gated, see docs/architecture/feedback-widget.md */}
        {process.env.NEXT_PUBLIC_FC_WIDGET_TOKEN && (
          <Script
            src="https://loki.orangecat.ch/widget.js"
            strategy="afterInteractive"
            data-fc-project={process.env.NEXT_PUBLIC_FC_WIDGET_TOKEN}
          />
        )}
      </body>
    </html>
  );
}
