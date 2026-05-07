import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { StoresClient } from "./stores-client"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "AI Store Builder",
  description: "Build a complete Shopify store in 5 minutes. Paste any product URL and AdFoundry AI generates a conversion-optimized store with product pages, reviews, and FAQ.",
  path: "/dashboard/stores",
})

export default function StoresPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Dashboard", href: "/dashboard" },
          { name: "Store Builder", href: "/dashboard/stores" },
        ]}
      />
      <StoresClient />
    </>
  )
}
