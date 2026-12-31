import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Suspense } from "react"
import Script from "next/script"
import { SpeedInsights } from "@vercel/speed-insights/next"
import FloatingWhatsApp from "@/components/floating-whatsapp"
import { ReferralEvents } from "@/components/referral-events"
import { MarketingTags } from "@/components/marketing-tags"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.strata.sg"),
  title: "Strata.SG - Singapore Renovation Company | HDB & Condo Specialists",
  description:
    "Professional renovation services in Singapore. From HDB to condos to commercial spaces - we deliver quality, on-time, and stress-free renovation solutions.",
  keywords:
    "renovation company Singapore, HDB renovation contractor Singapore, condo renovation Singapore, commercial renovation Singapore, office renovation Singapore",
  generator: "v0.app",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Google Ads Global Site Tag */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17630860223"
        />
        <Script id="google-ads-base" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17630860223');
          `}
        </Script>

        {/* High-intent contact conversion tracker: WhatsApp and phone only */}
        <Script id="outbound-click-tracker" strategy="afterInteractive">
          {`
            if (!window.__strataOutboundClickTrackerInstalled) {
            window.__strataOutboundClickTrackerInstalled = true;
            document.addEventListener('click', function(e) {
              var el = e.target && (e.target.closest ? e.target.closest('a') : null);
              if (!el) return;
              var href = el.getAttribute('href') || '';
              var url;
              try { url = new URL(href, window.location.href); } catch (_) { return; }
              var isWhatsApp = url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com';
              var isCall = href.startsWith('tel:');
              if (isWhatsApp && window.fbq) {
                window.fbq('trackSingle', '1747241863174318', 'Contact');
              }
              if (isWhatsApp || isCall) {
                if (typeof gtag === 'function') {
                  gtag('event', 'conversion', {
                    send_to: 'AW-17630860223/jOHWCKGV7KwbEL-nhtdB'
                  });
                }
              }
            });
            }
          `}
        </Script>
      </head>
      <body className="bg-white">
        <MarketingTags />
        <ReferralEvents />
        <Suspense fallback={<div>Loading...</div>}>
          {children}
          <FloatingWhatsApp />
        </Suspense>
        <SpeedInsights />
      </body>
    </html>
  )
}
