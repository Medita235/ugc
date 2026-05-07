import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "sonner"
import { OrganizationSchema } from "@/components/seo/schemas"
import { siteName, siteDescription, siteUrl } from "@/lib/seo"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Find It. Film It. Ship It.`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "AI dropshipping",
    "AI video ads for Shopify",
    "UGC ad generator",
    "product research tool dropshipping",
    "AI store builder",
    "winning products 2026",
    "AI UGC video generation",
    "Shopify store builder AI",
    "dropshipping automation",
    "AI advertising for ecommerce",
    "find winning products",
    "AI ad creative generator",
    "ecommerce AI platform",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName,
    title: `${siteName} — Find It. Film It. Ship It.`,
    description: siteDescription,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Find It. Film It. Ship It.`,
    description: siteDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  verification: {
    google: "your-google-site-verification",
  },
  category: "technology",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href={siteUrl} />
        <OrganizationSchema />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
