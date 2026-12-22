import Link from "next/link"

import { ButtonLink } from "@/components/common/button-link"
import { Container } from "@/components/common/container"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { MainNav } from "@/components/layout/main-nav"
import { MobileNav } from "@/components/layout/mobile-nav"
import { siteConfig } from "@/lib/site-config"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-14 items-center gap-2">
        <MobileNav />
        <Link href="/" className="mr-4 font-semibold">
          {siteConfig.name}
        </Link>
        <MainNav />
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink href="/dashboard" variant="outline">
            대시보드
          </ButtonLink>
        </div>
      </Container>
    </header>
  )
}
