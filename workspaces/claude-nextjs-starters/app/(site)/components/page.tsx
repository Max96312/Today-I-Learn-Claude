import type { Metadata } from "next"

import { Container } from "@/components/common/container"
import { PageHeader } from "@/components/common/page-header"
import { ComponentShowcase } from "@/components/sections/component-showcase"

export const metadata: Metadata = { title: "컴포넌트" }

export default function ComponentsPage() {
  return (
    <Container className="space-y-8 py-12">
      <PageHeader
        title="컴포넌트"
        description="설치된 shadcn/ui 컴포넌트의 모양과 동작을 확인하세요."
      />
      <ComponentShowcase />
    </Container>
  )
}
