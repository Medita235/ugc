import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { articles, categories, getArticlesByCategory, getPillarByCategory } from "@/lib/blog/content"
import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)
  if (!category) return {}
  return buildMetadata({
    title: `${category.name} Articles`,
    description: category.description,
    path: `/blog/category/${slug}`,
  })
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)
  if (!category) notFound()

  const categoryArticles = getArticlesByCategory(slug)
  const pillar = getPillarByCategory(slug)
  const clusters = categoryArticles.filter((a) => !a.isPillar)

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: category.name, href: `/blog/category/${category.slug}` },
        ]}
      />
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="mb-8">
            <Link
              href="/blog"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              ← All Topics
            </Link>
          </div>

          <div className="mb-12">
            <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
            <p className="text-lg text-muted-foreground">{category.description}</p>
          </div>

          {pillar && (
            <section className="mb-12">
              <Link
                href={`/blog/${pillar.slug}`}
                className="group block rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-background p-6 hover:border-primary/40 transition-all"
              >
                <span className="text-xs font-medium text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-full">
                  Guide
                </span>
                <h2 className="text-xl font-bold mt-2 mb-2 group-hover:text-primary transition-colors">
                  {pillar.title}
                </h2>
                <p className="text-sm text-muted-foreground mb-3">{pillar.description}</p>
                <span className="text-sm font-medium text-primary">
                  Read the complete guide →
                </span>
              </Link>
            </section>
          )}

          <section>
            <h2 className="text-xl font-bold mb-6">
              Articles
              <span className="text-muted-foreground font-normal ml-2">
                ({clusters.length})
              </span>
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {clusters.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group block rounded-xl border border-border/50 overflow-hidden bg-card hover:border-primary/30 transition-all hover:shadow-lg"
                >
                  <div className="aspect-[3/2] bg-muted overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{article.readingTime} min read</span>
                      <span>·</span>
                      <span>{article.author}</span>
                    </div>
                    <h3 className="font-semibold leading-snug group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {article.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {clusters.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No articles yet in this category. Check back soon.
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  )
}
