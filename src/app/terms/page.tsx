import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import Link from "next/link"

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: "AdFoundry terms of service — your rights, our obligations, and the rules for using our AI dropshipping platform.",
  path: "/terms",
})

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", href: "/" }, { name: "Terms of Service", href: "/terms" }]} />
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: April 28, 2026</p>

          <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">1. Acceptance of Terms</h2>
              <p>By accessing or using AdFoundry ("the Platform"), you agree to be bound by these Terms of Service. If you do not agree, do not use the Platform.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">2. Description of Service</h2>
              <p>AdFoundry provides AI-powered tools for product research, video ad generation, and Shopify store building. Features, pricing, and availability may change at any time with reasonable notice.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">3. Account Registration</h2>
              <p>You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account. Notify us immediately of unauthorized use.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">4. Credits and Billing</h2>
              <p>Credits are consumed when you use Platform features (video generation, store builds, product searches). Credits are non-refundable and non-transferable. Paid plans auto-renew unless cancelled. Pricing is listed on our pricing page and may change with 30 days notice.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">5. Acceptable Use</h2>
              <p>You agree not to:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Use the Platform for any illegal purpose</li>
                <li>Infringe on intellectual property rights of others</li>
                <li>Scrape, crawl, or reverse-engineer the Platform</li>
                <li>Create misleading or fraudulent content</li>
                <li>Upload malware or harmful code</li>
                <li>Attempt to access other users' accounts</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">6. Intellectual Property</h2>
              <p>The Platform, including its code, design, and underlying technology, is owned by AdFoundry. Content you create using the Platform belongs to you. You grant us a license to use your content solely to provide and improve the service.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">7. Limitation of Liability</h2>
              <p>AdFoundry is provided "as is" without warranties of any kind. We are not liable for any indirect, incidental, or consequential damages arising from your use of the Platform. Our total liability is limited to the amount you paid in the 12 months preceding the claim.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">8. Termination</h2>
              <p>We may suspend or terminate your account for violation of these terms. You may cancel at any time from your account settings. Upon termination, you lose access to your account and any unused credits.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">9. Changes to Terms</h2>
              <p>We may update these terms at any time. Material changes will be notified via email or Platform notice. Continued use after changes constitutes acceptance.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">10. Contact</h2>
              <p>For questions about these terms, contact us at <span className="text-primary">support@adfoundry.ai</span>.</p>
            </section>
          </div>

          <div className="mt-12 pt-6 border-t border-border/50">
            <Link href="/" className="text-sm text-primary hover:underline">← Back to Home</Link>
          </div>
        </div>
      </div>
    </>
  )
}
