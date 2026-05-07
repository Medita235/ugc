import Link from "next/link"
import type { Metadata } from "next"
import type { Article } from "@/lib/blog/content"
import { articles, categories } from "@/lib/blog/content"
import { buildMetadata } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: "Expert guides on dropshipping, AI video ads, Shopify optimization, and e-commerce marketing. Learn how to find winning products and scale your store.",
  path: "/blog",
})

function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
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
        <div className="flex items-center gap-2 text-xs">
          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
            {categories.find((c) => c.slug === article.category)?.name}
          </span>
          {article.isPillar && (
            <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 font-medium text-xs">
              Featured
            </span>
          )}
          <span className="text-muted-foreground">{article.readingTime} min read</span>
        </div>
        <h3 className="font-semibold leading-snug group-hover:text-primary transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{article.description}</p>
        <div className="flex items-center gap-2 pt-2 text-xs text-muted-foreground">
          <span>{article.author}</span>
          <span>·</span>
          <time dateTime={article.publishedDate}>
            {new Date(article.publishedDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </div>
      </div>
    </Link>
  )
}

export default function BlogPage() {
  const pillars = articles.filter((a) => a.isPillar)
  const clusterArticles = articles.filter((a) => !a.isPillar)

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }]} />
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tight mb-4">AdFoundry Blog</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expert guides on dropshipping, AI video ads, Shopify optimization, and e-commerce marketing.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            <Link
              href="/blog"
              className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium"
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/category/${cat.slug}`}
                className="px-4 py-2 rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary text-sm font-medium transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Guides</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {pillars.map((pillar) => (
                <Link
                  key={pillar.slug}
                  href={`/blog/${pillar.slug}`}
                  className="group relative rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-background overflow-hidden p-6 hover:border-primary/40 transition-all"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full" />
                  <div className="relative">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{pillar.description}</p>
                    <span className="text-xs font-medium text-primary">
                      Read the guide →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6">Latest Articles</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {clusterArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
