import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import Link from "next/link"

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  description: "AdFoundry cookie policy — how we use cookies and similar tracking technologies on our platform.",
  path: "/cookies",
})

export default function CookiesPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", href: "/" }, { name: "Cookie Policy", href: "/cookies" }]} />
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="text-3xl font-bold mb-2">Cookie Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: April 28, 2026</p>

          <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">1. What Are Cookies</h2>
              <p>Cookies are small text files stored on your device when you visit a website. They help the website function properly, improve your experience, and provide analytics to the site owner.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">2. Cookies We Use</h2>

              <h3 className="font-medium text-foreground mt-4 mb-1">Essential Cookies</h3>
              <p className="mb-2">Required for the Platform to function. These cannot be disabled.</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Session cookie</strong> — keeps you logged in during your visit</li>
                <li><strong>CSRF token</strong> — prevents cross-site request forgery</li>
                <li><strong>Clerk session</strong> — manages authentication state</li>
              </ul>

              <h3 className="font-medium text-foreground mt-4 mb-1">Analytics Cookies</h3>
              <p className="mb-2">Help us understand how you use the Platform.</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Google Analytics</strong> — page views, feature usage, session duration (anonymized IP)</li>
              </ul>

              <h3 className="font-medium text-foreground mt-4 mb-1">Functional Cookies</h3>
              <p className="mb-2">Remember your preferences and settings.</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Theme preference</strong> — dark/light mode selection</li>
                <li><strong>Dashboard layout</strong> — saved workspace arrangement</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">3. Third-Party Cookies</h2>
              <p className="mb-2">Some third-party services we use may set their own cookies:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Stripe</strong> — fraud prevention and checkout processing</li>
                <li><strong>Clerk</strong> — authentication and session management</li>
              </ul>
              <p className="mt-2">These are governed by the respective third-party privacy policies.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">4. Managing Cookies</h2>
              <p className="mb-2">You can control cookies through your browser settings:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies</li>
                <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies</li>
                <li><strong>Safari:</strong> Preferences → Privacy → Cookies</li>
                <li><strong>Edge:</strong> Settings → Cookies and Site Permissions</li>
              </ul>
              <p className="mt-2">Disabling essential cookies may prevent the Platform from functioning correctly.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">5. Updates</h2>
              <p>We may update this policy as our cookie usage changes. Material updates will be notified via the Platform. Continued use after changes constitutes acceptance.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">6. Contact</h2>
              <p>Questions about cookies: <span className="text-primary">support@adfoundry.ai</span>.</p>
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
