import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import Link from "next/link"

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Get in touch with the AdFoundry team — support, partnerships, and general inquiries.",
  path: "/contact",
})

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
          <p className="text-muted-foreground mb-10">We'll get back to you within 24 hours.</p>

          <div className="grid gap-8 sm:grid-cols-2 mb-12">
            <div className="rounded-xl border border-border/50 p-6">
              <h2 className="font-semibold mb-1">Support</h2>
              <p className="text-sm text-muted-foreground mb-3">Technical issues, billing questions, account help.</p>
              <a href="mailto:support@adfoundry.ai" className="text-sm text-primary hover:underline">support@adfoundry.ai</a>
            </div>
            <div className="rounded-xl border border-border/50 p-6">
              <h2 className="font-semibold mb-1">Partnerships</h2>
              <p className="text-sm text-muted-foreground mb-3">Collaborations, affiliate programs, integrations.</p>
              <a href="mailto:partners@adfoundry.ai" className="text-sm text-primary hover:underline">partners@adfoundry.ai</a>
            </div>
            <div className="rounded-xl border border-border/50 p-6">
              <h2 className="font-semibold mb-1">Press</h2>
              <p className="text-sm text-muted-foreground mb-3">Media inquiries, interviews, brand assets.</p>
              <a href="mailto:press@adfoundry.ai" className="text-sm text-primary hover:underline">press@adfoundry.ai</a>
            </div>
            <div className="rounded-xl border border-border/50 p-6">
              <h2 className="font-semibold mb-1">Social</h2>
              <p className="text-sm text-muted-foreground mb-3">Follow us for updates and e-commerce tips.</p>
              <div className="flex gap-3 text-sm">
                <span className="text-muted-foreground">Twitter / X</span>
                <span className="text-muted-foreground">LinkedIn</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-border/50">
            <Link href="/" className="text-sm text-primary hover:underline">← Back to Home</Link>
          </div>
        </div>
      </div>
    </>
  )
}
