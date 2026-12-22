import {
  FormInput,
  Layers,
  LayoutTemplate,
  type LucideIcon,
  Moon,
} from "lucide-react"

import { Container } from "@/components/common/container"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: LayoutTemplate,
    title: "두 가지 레이아웃",
    description:
      "헤더와 푸터가 있는 사이트 레이아웃, 사이드바가 있는 대시보드 레이아웃을 제공합니다.",
  },
  {
    icon: Layers,
    title: "계층별 컴포넌트",
    description:
      "기본 UI, 공통, 레이아웃, 화면 단위로 폴더를 나눠 새 컴포넌트의 위치를 쉽게 정합니다.",
  },
  {
    icon: Moon,
    title: "다크 모드",
    description:
      "next-themes로 라이트, 다크, 시스템 설정을 전환하고 선택을 기억합니다.",
  },
  {
    icon: FormInput,
    title: "폼 검증",
    description:
      "React Hook Form과 Zod로 입력값을 검증하고 오류를 필드 옆에 표시합니다.",
  },
]

export function Features() {
  return (
    <section>
      <Container className="space-y-8 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">포함된 기능</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader>
                <Icon aria-hidden className="mb-2 size-5" />
                <CardTitle>{title}</CardTitle>
                <CardDescription className="break-keep">
                  {description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
