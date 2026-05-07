import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { VideoDetailClient } from "./video-detail-client"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "Video Details",
  description: "View, download, and share your AI-generated UGC video ad. Preview AI actor performance, review script, and export in 1080p.",
  path: "/dashboard/videos",
})

export default function VideoDetailPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Dashboard", href: "/dashboard" },
          { name: "Videos", href: "/dashboard/videos" },
          { name: "Video Details", href: "/dashboard/videos/1" },
        ]}
      />
      <VideoDetailClient />
    </>
  )
}
