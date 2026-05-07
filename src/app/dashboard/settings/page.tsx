import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { SettingsClient } from "./settings-client"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "Settings",
  description: "Manage your AdFoundry account settings, billing, Shopify integration, and notification preferences.",
  path: "/dashboard/settings",
})

export default function SettingsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Dashboard", href: "/dashboard" },
          { name: "Settings", href: "/dashboard/settings" },
        ]}
      />
      <SettingsClient />
    </>
  )
}
