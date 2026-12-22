"use client"

import { TriangleAlert } from "lucide-react"
import { useEffect } from "react"

import { EmptyState } from "@/components/common/empty-state"
import { Button } from "@/components/ui/button"

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    // 오류 수집 서비스를 쓴다면 여기에서 전송한다.
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <EmptyState
        icon={TriangleAlert}
        title="문제가 발생했습니다"
        description="잠시 후 다시 시도해 주세요."
      >
        <Button onClick={() => retry()}>다시 시도</Button>
      </EmptyState>
    </div>
  )
}
