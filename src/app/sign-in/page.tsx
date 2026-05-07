import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { SignInForm } from "./sign-in-form"
import type { Metadata } from "next"

export const metadata: Metadata = buildMetadata({
  title: "Sign In",
  description: "Sign in to your AdFoundry account to access AI product research, video generation, and Shopify store builder.",
  path: "/sign-in",
})

export default function SignInPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Sign In", href: "/sign-in" },
        ]}
      />
      <SignInForm />
    </>
  )
}
