import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { SignUpForm } from "./sign-up-form"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "Start Your $1 Trial",
  description: "Create your AdFoundry account for $1. Get 60 credits to test AI video generation, product research, and Shopify store building — no commitment required.",
  path: "/sign-up",
})

export default function SignUpPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Sign Up", href: "/sign-up" },
        ]}
      />
      <SignUpForm />
    </>
  )
}
