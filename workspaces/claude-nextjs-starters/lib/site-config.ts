export type NavItem = {
  title: string
  href: string
  /** 메뉴가 놓인 레이아웃 바로 아래의 경로 세그먼트. 레이아웃의 첫 페이지는 null */
  segment: string | null
}

export const siteConfig = {
  name: "Next Starter",
  description:
    "Next.js, TypeScript, Tailwind CSS, shadcn/ui로 구성한 웹 스타터킷",
  /** app/(site) 레이아웃의 메뉴 */
  mainNav: [
    { title: "홈", href: "/", segment: null },
    { title: "컴포넌트", href: "/components", segment: "components" },
    { title: "문의", href: "/contact", segment: "contact" },
  ] as NavItem[],
}
