import type { Metadata } from "next"

type PageSeo = {
  title: string
  description: string
  path: string
  image?: string
  type?: "website" | "article"
  publishedTime?: string
}

const siteName = "AdFoundry"
const siteDescription = "AI-powered dropshipping platform. Find winning products, generate UGC video ads with AI actors, and build Shopify stores in minutes — no video skills needed."
const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://adfoundry.ai"
const defaultImage = "/og-image.png"

export function buildMetadata(seo: PageSeo): Metadata {
  const url = `${siteUrl}${seo.path}`
  const image = seo.image || defaultImage

  return {
    title: `${seo.title} | ${siteName}`,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${seo.title} | ${siteName}`,
      description: seo.description,
      url,
      siteName,
      images: [{ url: image, width: 1200, height: 630 }],
      type: seo.type || "website",
      ...(seo.publishedTime && { publishedTime: seo.publishedTime }),
    },
    twitter: {
      card: "summary_large_image",
      title: `${seo.title} | ${siteName}`,
      description: seo.description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  }
}

export function jsonLd<T>(schema: T): string {
  return JSON.stringify(schema)
}

export { siteName, siteDescription, siteUrl, defaultImage }
