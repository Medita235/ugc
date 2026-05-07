export const AI_ACTORS = [
  { id: "actor-1", name: "Alex", gender: "male", age: "25-30", style: "casual", thumbnail: "/actors/actor-1.jpg" },
  { id: "actor-2", name: "Jordan", gender: "male", age: "30-35", style: "professional", thumbnail: "/actors/actor-2.jpg" },
  { id: "actor-3", name: "Sam", gender: "male", age: "22-28", style: "sporty", thumbnail: "/actors/actor-3.jpg" },
  { id: "actor-4", name: "Taylor", gender: "male", age: "28-35", style: "hiking", thumbnail: "/actors/actor-4.jpg" },
  { id: "actor-5", name: "Morgan", gender: "male", age: "35-45", style: "executive", thumbnail: "/actors/actor-5.jpg" },
  { id: "actor-6", name: "Mia", gender: "female", age: "22-28", style: "trendy", thumbnail: "/actors/actor-6.jpg" },
  { id: "actor-7", name: "Emma", gender: "female", age: "25-32", style: "mom-next-door", thumbnail: "/actors/actor-7.jpg" },
  { id: "actor-8", name: "Sophia", gender: "female", age: "28-35", style: "professional", thumbnail: "/actors/actor-8.jpg" },
  { id: "actor-9", name: "Ava", gender: "female", age: "22-28", style: "sporty", thumbnail: "/actors/actor-9.jpg" },
  { id: "actor-10", name: "Olivia", gender: "female", age: "30-40", style: "executive", thumbnail: "/actors/actor-10.jpg" },
] as const

export const AI_VOICES = [
  { id: "voice-1", name: "James", gender: "male", accent: "american", previewUrl: "/voices/james.mp3" },
  { id: "voice-2", name: "Sarah", gender: "female", accent: "american", previewUrl: "/voices/sarah.mp3" },
  { id: "voice-3", name: "Mike", gender: "male", accent: "american", previewUrl: "/voices/mike.mp3" },
  { id: "voice-4", name: "Emily", gender: "female", accent: "british", previewUrl: "/voices/emily.mp3" },
  { id: "voice-5", name: "Carlos", gender: "male", accent: "spanish", previewUrl: "/voices/carlos.mp3" },
] as const

export const STORE_THEMES = [
  { id: "minimal", name: "Minimal", description: "Clean, white, modern", image: "/themes/minimal.jpg" },
  { id: "bold", name: "Bold", description: "Dark, high-contrast, edgy", image: "/themes/bold.jpg" },
  { id: "premium", name: "Premium", description: "Luxury feel, serif fonts", image: "/themes/premium.jpg" },
  { id: "playful", name: "Playful", description: "Bright colors, rounded", image: "/themes/playful.jpg" },
  { id: "minimalist-dark", name: "Dark Mode", description: "Minimal but dark", image: "/themes/dark.jpg" },
] as const

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Product Research", href: "/dashboard/research", icon: "Search" },
  { label: "Videos", href: "/dashboard/videos", icon: "Video" },
  { label: "Stores", href: "/dashboard/stores", icon: "Store" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "BarChart3" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
] as const

export const CATEGORIES = [
  "All",
  "Beauty",
  "Fashion",
  "Electronics",
  "Home & Garden",
  "Sports",
  "Health & Wellness",
  "Pet Supplies",
  "Kitchen",
  "Toys & Games",
  "Automotive",
  "Office",
  "Accessories",
] as const

export const PLATFORMS = ["All", "Shopify", "Amazon", "AliExpress", "TikTok Shop"] as const

export const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    credits: 10,
    description: "Test the waters",
    features: ["1 demo video", "10 product searches", "Basic support", "No store builder"],
    cta: "Get Started",
    href: "/sign-up",
    popular: false,
  },
  {
    name: "Starter",
    price: "$19",
    period: "/month",
    credits: 150,
    description: "For hobbyists testing products",
    features: ["15 video ads/month", "Unlimited product searches", "1 store build/month", "Email support"],
    cta: "Start $1 Trial",
    href: "/pricing",
    popular: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    credits: 500,
    description: "For serious dropshippers",
    features: ["50 video ads/month", "Unlimited + AdSpy", "5 stores/month", "Priority chat support", "A/B testing"],
    cta: "Start $1 Trial",
    href: "/pricing",
    popular: true,
  },
  {
    name: "Agency",
    price: "$149",
    period: "/month",
    credits: 2000,
    description: "For agencies & power sellers",
    features: ["200 video ads/month", "Full AdSpy + API", "25 stores/month", "Dedicated support", "White-label option"],
    cta: "Contact Sales",
    href: "/pricing",
    popular: false,
  },
] as const

export const FAQ_ITEMS = [
  {
    q: "How does the credit system work?",
    a: "Each action (video generation, store build, product search) uses a set number of credits. Plans include a monthly allowance. Unused credits rollover up to 50% month-to-month.",
  },
  {
    q: "Who owns the content I create?",
    a: "You own 100% of all generated content — videos, stores, scripts, and images. Cancel anytime, your content stays yours.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. One click in your dashboard. No emails, no phone calls. Your plan stays active until the billing period ends.",
  },
  {
    q: "Does the store builder work with my existing Shopify store?",
    a: "Yes. Generated stores import as a new theme. Works with any Shopify plan.",
  },
  {
    q: "What platforms can I advertise on?",
    a: "Facebook, Instagram, TikTok, YouTube Shorts, and Pinterest. Videos export as standard MP4 (1080p, 30fps).",
  },
  {
    q: "What's your refund policy?",
    a: "Pay $1, test for 7 days. If you upgrade and change your mind within 48 hours, we'll refund the plan payment.",
  },
  {
    q: "Can agencies use this for multiple clients?",
    a: "Yes. The Agency plan includes white-label options, multi-brand management, and client-level analytics.",
  },
  {
    q: "Do I need a powerful computer?",
    a: "No. Everything runs in the browser. Video rendering happens on our servers.",
  },
] as const
