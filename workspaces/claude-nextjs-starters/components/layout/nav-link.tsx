"use client"

import Link from "next/link"
import { useSelectedLayoutSegment } from "next/navigation"
import { Suspense } from "react"

import type { NavItem } from "@/lib/site-config"
import { cn } from "@/lib/utils"

type NavLinkProps = {
  item: NavItem
  className?: string
  onClick?: () => void
}

function BaseLink({
  item,
  className,
  active = false,
  onClick,
}: NavLinkProps & { active?: boolean }) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={cn(
        "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground",
        className
      )}
    >
      {item.title}
    </Link>
  )
}

function ActiveLink(props: NavLinkProps) {
  const segment = useSelectedLayoutSegment()
  return <BaseLink {...props} active={segment === props.item.segment} />
}

// 동적 경로([id] 등)를 추가하면 세그먼트를 요청 시점에야 알 수 있다.
// 그때도 링크 자체는 정적 HTML에 남도록 비활성 상태의 링크를 fallback으로 둔다.
export function NavLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<BaseLink {...props} />}>
      <ActiveLink {...props} />
    </Suspense>
  )
}
