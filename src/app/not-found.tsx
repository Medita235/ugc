import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Page Not Found — AdFoundry",
  description: "The page you're looking for doesn't exist. Return to AdFoundry's AI dropshipping platform.",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-bg mb-6">
        <span className="text-2xl font-bold text-white">A</span>
      </div>
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="mt-6">
        <Button className="gradient-bg text-white">Go Home</Button>
      </Link>
    </div>
  )
}
