import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { AnalyticsClient } from "./analytics-client"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "Analytics",
  description: "Track dropshipping store performance, ad campaign analytics, and revenue metrics. Connect Shopify and Facebook Ads for real-time data.",
  path: "/dashboard/analytics",
})

export default function AnalyticsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Dashboard", href: "/dashboard" },
          { name: "Analytics", href: "/dashboard/analytics" },
        ]}
      />
      <AnalyticsClient />
    </>
  )
}
