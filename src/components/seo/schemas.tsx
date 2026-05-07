"use client"

import { siteName, siteUrl, jsonLd } from "@/lib/seo"

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteName,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "AI-powered dropshipping platform combining product research, AI UGC video generation, and one-click Shopify store building.",
    url: siteUrl,
    offers: [
      { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free tier with 10 credits" },
      { "@type": "Offer", price: "19", priceCurrency: "USD", description: "Starter plan, 150 credits/month" },
      { "@type": "Offer", price: "49", priceCurrency: "USD", description: "Pro plan, 500 credits/month" },
      { "@type": "Offer", price: "149", priceCurrency: "USD", description: "Agency plan, 2000 credits/month" },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      bestRating: "5",
      ratingCount: "8500",
    },
    featureList: [
      "AI product research from 500K+ stores",
      "AI UGC video generation with 30+ actors",
      "One-click Shopify store builder",
      "AdSpy competitor intelligence",
      "A/B testing for video ads",
      "Multi-language output (60+ languages)",
    ],
    screenshot: `${siteUrl}/og-image.png`,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
    />
  )
}

export function FaqSchema({ items }: { items: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
    />
  )
}

export function BreadcrumbSchema({ items }: { items: { name: string; href: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.href}`,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
    />
  )
}

export function ProductSchema({
  name,
  description,
  price,
  currency = "USD",
  image,
  score,
}: {
  name: string
  description: string
  price: number
  currency?: string
  image?: string
  score?: number
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: image || undefined,
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: currency,
      availability: "https://schema.org/InStock",
    },
    ...(score && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: score,
        bestRating: 100,
        ratingCount: 1,
      },
    }),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
    />
  )
}
