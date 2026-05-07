import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import Link from "next/link"

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "AdFoundry privacy policy — how we collect, use, and protect your personal data.",
  path: "/privacy",
})

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy" }]} />
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: April 28, 2026</p>

          <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">1. Information We Collect</h2>
              <p className="mb-2">We collect information you provide directly:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Account information (name, email, password)</li>
                <li>Billing information (processed securely by Stripe, we never store full card details)</li>
                <li>Product URLs and store data you submit for analysis</li>
                <li>Communications with our support team</li>
              </ul>
              <p className="mt-2">We also collect automatically:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Usage data (pages visited, features used, time spent)</li>
                <li>Device and browser information</li>
                <li>IP address and location data</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">2. How We Use Your Information</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Provide, maintain, and improve the Platform</li>
                <li>Process transactions and send billing notifications</li>
                <li>Send product updates and marketing communications (with opt-out)</li>
                <li>Detect and prevent fraud or abuse</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">3. Third-Party Services</h2>
              <p className="mb-2">We use the following third-party services that process your data:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Clerk</strong> — authentication and user management</li>
                <li><strong>Stripe</strong> — payment processing</li>
                <li><strong>Fal.ai</strong> — AI video generation</li>
                <li><strong>ElevenLabs</strong> — AI voiceover generation</li>
                <li><strong>Upstash</strong> — rate limiting and caching</li>
              </ul>
              <p className="mt-2">Each service operates under its own privacy policy. We only share data necessary for the service to function.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">4. Data Retention</h2>
              <p>We retain your account data for as long as your account is active. If you delete your account, we delete your data within 30 days unless required to retain it for legal reasons. Generated videos and store content may be retained in anonymized form for service improvement.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">5. Your Rights</h2>
              <p className="mb-2">Depending on your location, you may have the right to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Delete your data</li>
                <li>Export your data in a portable format</li>
                <li>Object to or restrict processing</li>
                <li>Withdraw consent at any time</li>
              </ul>
              <p className="mt-2">To exercise these rights, email <span className="text-primary">support@adfoundry.ai</span>. We respond within 30 days.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">6. GDPR (EU Users)</h2>
              <p>If you are in the European Economic Area, we process your data under the lawful bases of consent, contract performance, and legitimate interest. You have the right to lodge a complaint with your local data protection authority.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">7. Contact</h2>
              <p>For privacy-related inquiries: <span className="text-primary">support@adfoundry.ai</span>. Our data protection officer can be reached at the same address.</p>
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
