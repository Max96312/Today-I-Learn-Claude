import { ArrowRight } from "lucide-react"

import { ButtonLink } from "@/components/common/button-link"
import { Container } from "@/components/common/container"
import { CopyCommand } from "@/components/common/copy-command"
import { siteConfig } from "@/lib/site-config"

export function Hero() {
  return (
    <section className="border-b">
      <Container className="flex flex-col items-start gap-6 py-20 sm:py-28">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance break-keep sm:text-5xl">
          설정은 끝났습니다. 바로 화면부터 만드세요.
        </h1>
        <p className="max-w-2xl text-lg break-keep text-muted-foreground">
          {siteConfig.description}입니다. 레이아웃, 다크 모드, 폼 검증이 준비되어
          있습니다.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/components" size="lg">
            컴포넌트 보기
            <ArrowRight data-icon="inline-end" />
          </ButtonLink>
          <ButtonLink href="/dashboard" variant="outline" size="lg">
            대시보드 예시
          </ButtonLink>
        </div>
        <CopyCommand command="npx shadcn@latest add accordion" />
      </Container>
    </section>
  )
}
