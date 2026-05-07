import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import Link from "next/link"

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description: "Join the AdFoundry team — build the future of AI-powered e-commerce.",
  path: "/careers",
})

const roles: { title: string; department: string; location: string }[] = [
  { title: "Senior Full-Stack Engineer", department: "Engineering", location: "Remote" },
  { title: "Product Designer", department: "Product", location: "Remote" },
  { title: "Customer Success Manager", department: "Support", location: "Remote" },
  { title: "Content Marketing Lead", department: "Marketing", location: "Remote" },
]

export default function CareersPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", href: "/" }, { name: "Careers", href: "/careers" }]} />
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="text-3xl font-bold mb-2">Join the Team</h1>
          <p className="text-muted-foreground mb-10">We're building the operating system for e-commerce entrepreneurs. Remote-first, small team, big impact.</p>

          <div className="space-y-4 mb-12">
            {roles.length === 0 ? (
              <div className="rounded-xl border border-border/50 p-8 text-center">
                <p className="text-muted-foreground">No open positions right now.</p>
                <p className="text-sm text-muted-foreground mt-1">Drop us a resume at <span className="text-primary">careers@adfoundry.ai</span> and we'll keep you on file.</p>
              </div>
            ) : (
              roles.map((role) => (
                <div key={role.title} className="rounded-xl border border-border/50 p-5 hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold">{role.title}</h2>
                      <p className="text-sm text-muted-foreground">{role.department} · {role.location}</p>
                    </div>
                    <a
                      href={`mailto:careers@adfoundry.ai?subject=${encodeURIComponent(role.title)}`}
                      className="text-sm text-primary hover:underline whitespace-nowrap"
                    >
                      Apply →
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="rounded-xl bg-muted/50 p-6 text-center">
            <p className="text-sm text-muted-foreground">Don't see the right role?</p>
            <p className="text-sm text-muted-foreground">Send your resume to <span className="text-primary">careers@adfoundry.ai</span>.</p>
          </div>

          <div className="mt-12 pt-6 border-t border-border/50">
            <Link href="/" className="text-sm text-primary hover:underline">← Back to Home</Link>
          </div>
        </div>
      </div>
    </>
  )
}
