import Link from "next/link"

import { Container } from "@/components/common/container"
import { siteConfig } from "@/lib/site-config"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {siteConfig.name}</p>
        <nav aria-label="푸터 메뉴" className="flex gap-4">
          {siteConfig.mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  )
}
