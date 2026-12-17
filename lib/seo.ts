import type { Metadata } from "next"

import { siteConfig } from "@/lib/site"

export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Relic UI: interfaces that feel alive",
}

type PageMetadataOptions = {
  title: string
  absoluteTitle?: boolean
  description: string
  path: string
  keywords?: string[]
  ogType?: "website" | "article"
  /** Omit explicit image when the route has its own opengraph-image file. */
  includeDefaultImage?: boolean
}

/** Builds consistent canonical, OpenGraph, and Twitter metadata for a route. */
export function createPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  keywords,
  ogType = "website",
  includeDefaultImage = true,
}: PageMetadataOptions): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} – ${siteConfig.name}`

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: ogType,
      locale: "en_US",
      url: path,
      siteName: siteConfig.name,
      title: socialTitle,
      description,
      ...(includeDefaultImage ? { images: [defaultOgImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      creator: `@${siteConfig.x.handle}`,
      site: `@${siteConfig.x.handle}`,
      ...(includeDefaultImage ? { images: [defaultOgImage] } : {}),
    },
  }
}
