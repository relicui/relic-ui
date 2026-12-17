import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"

import "./globals.css"
import { CopyToast } from "@/components/copy-toast"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ThemeProvider } from "@/components/theme-provider"
import { defaultOgImage } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  // Makes generated image URLs (link previews) absolute.
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Animated React Components for shadcn/ui`,
    template: `%s – ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Relic UI",
    "React components",
    "animated React components",
    "shadcn/ui",
    "shadcn registry",
    "Tailwind CSS components",
    "Motion",
    "Framer Motion",
    "micro-interactions",
    "React UI library",
    "open source UI components",
    "TypeScript UI components",
  ],
  authors: [{ name: siteConfig.operator, url: siteConfig.github }],
  creator: siteConfig.operator,
  publisher: siteConfig.name,
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Animated React Components for shadcn/ui`,
    description: siteConfig.description,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Animated React Components for shadcn/ui`,
    description: siteConfig.description,
    creator: `@${siteConfig.x.handle}`,
    site: `@${siteConfig.x.handle}`,
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

// Editorial accent, used sparingly (the animated word in the hero).
const fontSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        fontSerif.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          {children}
          <CopyToast />
          <SmoothScroll />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
