export const siteConfig = {
  name: "Next.js Starter Kit",
  description:
    "Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui로 웹 개발을 빠르게 시작하세요.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    github: "https://github.com",
  },
  nav: [
    { title: "홈", href: "/" },
    { title: "기능", href: "/#features" },
  ],
} as const

export type NavItem = (typeof siteConfig.nav)[number]
