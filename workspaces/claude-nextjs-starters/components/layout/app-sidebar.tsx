"use client"

import { House, LayoutDashboard, type LucideIcon } from "lucide-react"
import Link from "next/link"
import { useSelectedLayoutSegment } from "next/navigation"
import { Suspense } from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { siteConfig, type NavItem } from "@/lib/site-config"

type SidebarItem = NavItem & { icon: LucideIcon }

/** app/dashboard 레이아웃의 메뉴. 페이지를 추가하면 여기에 항목을 넣는다. */
const dashboardNav: SidebarItem[] = [
  {
    title: "대시보드",
    href: "/dashboard",
    segment: null,
    icon: LayoutDashboard,
  },
]

function SidebarLink({
  item: { title, href, icon: Icon },
  active = false,
}: {
  item: Pick<SidebarItem, "title" | "href" | "icon">
  active?: boolean
}) {
  const { setOpenMobile } = useSidebar()

  return (
    <SidebarMenuButton
      isActive={active}
      tooltip={title}
      render={
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={() => setOpenMobile(false)}
        />
      }
    >
      <Icon />
      <span>{title}</span>
    </SidebarMenuButton>
  )
}

function ActiveSidebarLink({ item }: { item: SidebarItem }) {
  const segment = useSelectedLayoutSegment()
  return <SidebarLink item={item} active={segment === item.segment} />
}

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <span className="truncate px-2 py-1 font-semibold group-data-[collapsible=icon]:hidden">
          {siteConfig.name}
        </span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>메뉴</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {dashboardNav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Suspense fallback={<SidebarLink item={item} />}>
                    <ActiveSidebarLink item={item} />
                  </Suspense>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarLink
              item={{ title: "사이트로 돌아가기", href: "/", icon: House }}
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
