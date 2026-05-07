import type { Metadata } from "next"
import { Header } from "@/components/landing/header"
import { HeroSection } from "@/components/landing/hero-section"
import { HowItWorksSection } from "@/components/landing/how-it-works"
import { FeaturesSection } from "@/components/landing/features-section"
import { PricingSection } from "@/components/landing/pricing-section"
import { SocialProofSection } from "@/components/landing/social-proof-section"
import { FAQSection } from "@/components/landing/faq-section"
import { CtaSection } from "@/components/landing/cta-section"
import { Footer } from "@/components/landing/footer"
import { FaqSchema, BreadcrumbSchema } from "@/components/seo/schemas"
import { FAQ_ITEMS } from "@/lib/constants"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "AI Dropshipping Platform",
  description:
    "AdFoundry is the all-in-one AI dropshipping platform for finding winning products, generating UGC video ads with AI actors, and launching Shopify stores in minutes. Trusted by 8,500+ dropshippers.",
  path: "/",
})

export default function Home() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", href: "/" }]} />
      <FaqSchema
        items={FAQ_ITEMS.map((item) => ({ q: item.q, a: item.a }))}
      />
      <Header />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <PricingSection />
      <SocialProofSection />
      <FAQSection />
      <CtaSection />
      <Footer />
    </>
  )
}
