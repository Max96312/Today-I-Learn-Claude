import type { LucideIcon } from "lucide-react"

/** 빈 목록, 404, 오류처럼 보여줄 내용이 없는 화면에 사용한다. */
export function EmptyState({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <Icon aria-hidden className="size-10 text-muted-foreground" />
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      {children}
    </div>
  )
}
