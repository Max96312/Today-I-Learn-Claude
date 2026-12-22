import type { Metadata } from "next"

import { ThemeToggle } from "@/components/common/theme-toggle"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { SkipLink } from "@/components/layout/skip-link"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export const metadata: Metadata = { title: "대시보드" }

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <SidebarProvider>
      <SkipLink />
      <AppSidebar />
      <SidebarInset id="main-content" tabIndex={-1} className="min-w-0 outline-none">
        <div className="flex h-14 items-center justify-between border-b px-4">
          <SidebarTrigger />
          <ThemeToggle />
        </div>
        <div className="flex-1 space-y-6 p-4 sm:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
