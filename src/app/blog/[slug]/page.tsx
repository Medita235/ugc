import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { articles, getClusterArticles, getRelatedArticles, categories } from "@/lib/blog/content"
import { buildMetadata, siteUrl } from "@/lib/seo"
import { BreadcrumbSchema } from "@/components/seo/schemas"
import { BlogPostingSchema } from "@/components/seo/blog-schema"

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) return {}
  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.publishedDate,
  })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) notFound()

  const clusterArticles = article.isPillar ? getClusterArticles(article.slug) : []
  const relatedArticles = getRelatedArticles(article.slug)
  const category = categories.find((c) => c.slug === article.category)

  return (
    <>
      <BlogPostingSchema article={article} />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: category?.name || "Articles", href: `/blog/category/${article.category}` },
          { name: article.title, href: `/blog/${article.slug}` },
        ]}
      />
      <article className="min-h-screen bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <div className="mb-8">
            <Link
              href="/blog"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              ← Back to Blog
            </Link>
          </div>

          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
            {category && (
              <Link
                href={`/blog/category/${category.slug}`}
                className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-colors"
              >
                {category.name}
              </Link>
            )}
            {article.isPillar && (
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 font-medium">
                Guide
              </span>
            )}
            <span>{article.readingTime} min read</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {article.title}
          </h1>

          <p className="text-lg text-muted-foreground mb-6">
            {article.description}
          </p>

          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-10 pb-6 border-b border-border/50">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs">
              {article.author.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <span className="text-foreground font-medium">{article.author}</span>
              <br />
              <time dateTime={article.publishedDate}>
                {new Date(article.publishedDate).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
            </div>
          </div>

          <p className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-3 mb-8 leading-relaxed italic">
            {article.authorBio}
          </p>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            {article.content.map((paragraph, i) => {
              if (paragraph.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-2xl font-bold mt-10 mb-4">
                    {paragraph.replace("## ", "")}
                  </h2>
                )
              }
              if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                return (
                  <p key={i} className="font-semibold text-lg mt-6 mb-2">
                    {paragraph.replace(/\*\*/g, "")}
                  </p>
                )
              }
              return (
                <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                  {paragraph}
                </p>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-border/50">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-muted text-xs text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>

          {article.isPillar && clusterArticles.length > 0 && (
            <section className="mt-16 pt-8 border-t border-border/50">
              <h2 className="text-2xl font-bold mb-2">Articles in This Series</h2>
              <p className="text-muted-foreground mb-6">
                Dive deeper into specific topics covered in this guide.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {clusterArticles.map((cluster) => (
                  <Link
                    key={cluster.slug}
                    href={`/blog/${cluster.slug}`}
                    className="rounded-lg border border-border/50 p-4 hover:border-primary/30 transition-all hover:bg-primary/5"
                  >
                    <h3 className="font-medium mb-1 hover:text-primary transition-colors">
                      {cluster.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {cluster.description}
                    </p>
                    <span className="text-xs text-muted-foreground mt-2 block">
                      {cluster.readingTime} min read
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {!article.isPillar && article.pillarSlug && (
            <section className="mt-16 pt-8 border-t border-border/50">
              <p className="text-sm text-muted-foreground mb-2">Part of the series</p>
              <Link
                href={`/blog/${article.pillarSlug}`}
                className="text-lg font-semibold text-primary hover:underline"
              >
                ← Read the complete {category?.name} guide
              </Link>
            </section>
          )}

          {relatedArticles.length > 0 && (
            <section className="mt-16 pt-8 border-t border-border/50">
              <h2 className="text-xl font-bold mb-6">Related Articles</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedArticles.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group block rounded-lg border border-border/50 overflow-hidden hover:border-primary/30 transition-all"
                  >
                    <div className="aspect-[2/1] bg-muted overflow-hidden">
                      <img
                        src={related.image}
                        alt={related.title}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-sm group-hover:text-primary transition-colors">
                        {related.title}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {related.readingTime} min read
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="mt-16 pt-8 border-t border-border/50 text-center">
            <h2 className="text-xl font-bold mb-2">Ready to Start Selling?</h2>
            <p className="text-muted-foreground mb-6">
              Try AdFoundry free for $1. Find products, create videos, and build your store in one platform.
            </p>
            <Link
              href="/sign-up"
              className="inline-flex items-center px-6 py-3 rounded-lg gradient-bg text-white font-medium hover:opacity-90 transition-opacity"
            >
              Start Your $1 Trial
            </Link>
          </section>
        </div>
      </article>
    </>
  )
}
