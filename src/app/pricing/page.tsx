import { Header } from "@/components/landing/header"
import { PricingSection } from "@/components/landing/pricing-section"
import { FAQSection } from "@/components/landing/faq-section"
import { CtaSection } from "@/components/landing/cta-section"
import { Footer } from "@/components/landing/footer"
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/schemas"
import { FAQ_ITEMS } from "@/lib/constants"
import { buildMetadata } from "@/lib/seo"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "Pricing",
  description:
    "AdFoundry pricing — Start with $1 for 7 days. Plans from $19/mo (Starter) to $149/mo (Agency). All plans include AI video generation, product research, and store building. Annual discount: 30% off.",
  path: "/pricing",
})

export default function PricingPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Pricing", href: "/pricing" },
        ]}
      />
      <FaqSchema
        items={FAQ_ITEMS.slice(0, 5).map((item) => ({ q: item.q, a: item.a }))}
      />
      <Header />
      <div className="pt-24">
        <PricingSection />
        <FAQSection />
        <CtaSection />
      </div>
      <Footer />
    </>
  )
}
