import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { DashboardClient } from "./dashboard-client"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "Dashboard",
  description: "Your AdFoundry dashboard — manage AI-generated videos, product research, Shopify stores, and track your dropshipping performance.",
  path: "/dashboard",
})

export default function DashboardPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Dashboard", href: "/dashboard" },
        ]}
      />
      <DashboardClient />
    </>
  )
}
