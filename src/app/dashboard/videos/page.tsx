import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { VideosClient } from "./videos-client"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "AI Video Studio",
  description: "Generate AI UGC video ads for dropshipping products. Choose from 30+ AI actors, auto-generate scripts, and produce hyper-realistic product videos in 90 seconds.",
  path: "/dashboard/videos",
})

export default function VideosPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Dashboard", href: "/dashboard" },
          { name: "Video Studio", href: "/dashboard/videos" },
        ]}
      />
      <VideosClient />
    </>
  )
}
