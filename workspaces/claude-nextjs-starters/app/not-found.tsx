import { SearchX } from "lucide-react"
import type { Metadata } from "next"

import { ButtonLink } from "@/components/common/button-link"
import { EmptyState } from "@/components/common/empty-state"

export const metadata: Metadata = { title: "페이지를 찾을 수 없음" }

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <EmptyState
        icon={SearchX}
        title="페이지를 찾을 수 없습니다"
        description="주소가 바뀌었거나 삭제된 페이지입니다."
      >
        <ButtonLink href="/">
          홈으로 이동
        </ButtonLink>
      </EmptyState>
    </main>
  )
}
