import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import Link from "next/link"

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "AdFoundry helps e-commerce entrepreneurs find winning products, create AI video ads, and build Shopify stores — all in one platform.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="text-3xl font-bold mb-6">About AdFoundry</h1>

          <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">What We Do</h2>
              <p>AdFoundry is an all-in-one AI platform for e-commerce entrepreneurs. We help you find products people actually want to buy, create video ads that convert, and launch Shopify stores — all without leaving your browser.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">Why We Built It</h2>
              <p>We ran dropshipping stores for years. We knew the pain of juggling 10 different tools — one for product research, another for video creation, another for store building, spreadsheets for tracking. Nothing talked to each other. So we built the platform we wished existed: one place for the entire workflow, from product discovery to live store.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">The Team</h2>
              <p>We're a small team of founders, engineers, and e-commerce operators based remotely. Most of us have built and sold online businesses. We ship fast, listen to users, and don't believe in enterprise sales calls.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">Our Approach</h2>
              <p>AI shouldn't replace your judgment — it should handle the repetitive work so you can focus on decisions that matter. Every feature we build comes from a real need we or our users experienced. If a feature doesn't save time or make money, it doesn't belong in the product.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">Contact</h2>
              <p>Reach us at <span className="text-primary">support@adfoundry.ai</span>. We read every message.</p>
            </section>
          </div>

          <div className="mt-12 pt-6 border-t border-border/50 flex gap-4">
            <Link href="/contact" className="text-sm text-primary hover:underline">Contact Us →</Link>
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">← Home</Link>
          </div>
        </div>
      </div>
    </>
  )
}
