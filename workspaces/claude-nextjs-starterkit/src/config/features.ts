import { Layers, Palette, Shapes, ShieldCheck, type LucideIcon } from "lucide-react"

export type Feature = {
  title: string
  description: string
  icon: LucideIcon
}

export const features: Feature[] = [
  {
    title: "Next.js 15 App Router",
    description: "서버 컴포넌트와 Turbopack 기반의 최신 React 프레임워크.",
    icon: Layers,
  },
  {
    title: "TypeScript",
    description: "엄격한 타입 검사로 안전하게 개발합니다.",
    icon: ShieldCheck,
  },
  {
    title: "Tailwind CSS v4",
    description: "tailwind.config 없이 CSS 안에서 테마를 설정합니다.",
    icon: Palette,
  },
  {
    title: "shadcn/ui + lucide-react",
    description: "복사해서 쓰는 접근성 좋은 컴포넌트와 아이콘 세트.",
    icon: Shapes,
  },
  // TODO(human): 프로젝트에 맞는 기능 카드를 1~2개 더 추가하세요.
]
