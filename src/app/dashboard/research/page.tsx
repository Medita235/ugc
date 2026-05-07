import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { ResearchClient } from "./research-client"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "Product Research",
  description: "Find winning dropshipping products across 500K+ stores. Filter by platform, category, demand score, and monthly sales. AI-powered product validation.",
  path: "/dashboard/research",
})

export default function ResearchPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Dashboard", href: "/dashboard" },
          { name: "Product Research", href: "/dashboard/research" },
        ]}
      />
      <ResearchClient />
    </>
  )
}
