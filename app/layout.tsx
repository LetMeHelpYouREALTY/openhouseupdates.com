import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import { pageMetadata } from "@/lib/page-metadata";
import { siteConfig } from "@/lib/site-config";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  ...pageMetadata({
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    path: "/",
    keywords: [siteConfig.primaryKeyword, ...siteConfig.secondaryKeywords],
  }),
  metadataBase: new URL(getSiteUrl()),
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body>
        <Script
          src="https://em.realscout.com/widgets/realscout-widgets.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
        {children}
        <Analytics />
        <Script
          id="fub-widget-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function() {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"), (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i; e.parentNode.insertBefore(t,e);}) (window,"https://widgetbe.com/agent",document,"widgetTracker"); window.widgetTracker("create", "WT-XQHVYQWW"); window.widgetTracker("send", "pageview");`,
          }}
        />
      </body>
    </html>
  );
}
