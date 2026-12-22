"use client"

import { Menu } from "lucide-react"
import { useState } from "react"

import { NavLink } from "@/components/layout/nav-link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { siteConfig } from "@/lib/site-config"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="메뉴 열기"
          />
        }
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>{siteConfig.name}</SheetTitle>
          <SheetDescription className="sr-only">
            이동할 페이지를 선택하세요.
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="모바일 메뉴" className="flex flex-col px-2">
          {siteConfig.mainNav.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              className="text-base"
              onClick={() => setOpen(false)}
            />
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
