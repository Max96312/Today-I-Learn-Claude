import { NavLink } from "@/components/layout/nav-link"
import { siteConfig } from "@/lib/site-config"

export function MainNav() {
  return (
    <nav aria-label="주 메뉴" className="hidden items-center md:flex">
      {siteConfig.mainNav.map((item) => (
        <NavLink key={item.href} item={item} />
      ))}
    </nav>
  )
}
