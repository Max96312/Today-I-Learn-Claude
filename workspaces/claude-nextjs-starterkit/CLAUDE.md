# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm run dev      # next dev --turbopack
npm run build    # next build --turbopack
npm run start    # 프로덕션 서버
npm run lint     # eslint (eslint-config-next)
npx shadcn@latest add <component>   # shadcn/ui 컴포넌트 추가 (src/components/ui 로 생성)
```

테스트 러너는 설정되어 있지 않습니다.

## 스택과 주의점

- Next.js 15.5 (App Router) + React 19, TypeScript strict. 경로 별칭 `@/*` → `src/*`.
- **Tailwind CSS v4**: `tailwind.config` 파일이 없습니다. 테마/디자인 토큰은 [src/app/globals.css](src/app/globals.css)의 CSS 변수에서 설정합니다 (PostCSS 플러그인은 `@tailwindcss/postcss`).
- **shadcn/ui 스타일은 `base-nova`** ([components.json](components.json)). 일반적인 Radix 기반이 아니라 `@base-ui/react` 프리미티브 위에 만들어져 있으므로(예: [src/components/ui/button.tsx](src/components/ui/button.tsx)), Radix 전용 API(`asChild` 등)를 가정하지 말고 기존 `ui/` 컴포넌트의 패턴을 확인하세요. 변형은 `class-variance-authority`, 클래스 병합은 `cn()` ([src/lib/utils.ts](src/lib/utils.ts)).
- 아이콘은 `lucide-react`, 테마(라이트/다크/시스템)는 `next-themes`.

## 아키텍처

- [src/app/layout.tsx](src/app/layout.tsx)가 모든 페이지를 `ThemeProvider` → `SiteHeader` / `<main>` / `SiteFooter` 로 감쌉니다. `<html lang="ko" suppressHydrationWarning>`이며 테마는 `class` 속성 방식입니다. 새 페이지는 이 셸 안에 렌더링되므로 헤더/푸터를 페이지에서 다시 넣지 않습니다.
- `next-themes`는 클라이언트 전용이라 [src/components/providers/theme-provider.tsx](src/components/providers/theme-provider.tsx)에서 `"use client"`로 감싸 서버 레이아웃에서 사용합니다. 클라이언트 프로바이더는 이 디렉터리에 추가하는 패턴입니다.
- 사이트 전역 값은 코드에 흩어놓지 않고 [src/config/](src/config/)에 모읍니다.
  - [site.ts](src/config/site.ts): 이름, 설명, URL(`NEXT_PUBLIC_SITE_URL`, 기본 `http://localhost:3000`), 내비게이션. 헤더/모바일 내비/메타데이터가 모두 이 `siteConfig`를 참조하므로 메뉴나 사이트명 변경은 여기서만 합니다.
  - [features.ts](src/config/features.ts): 홈 페이지의 기능 카드 데이터(`Feature` 타입, lucide 아이콘 포함). 이 파일에는 사용자가 채우도록 남겨둔 `TODO(human)` 주석이 있습니다.
- 컴포넌트 구성: `components/ui`(shadcn 생성물), `components/layout`(헤더·푸터·모바일 내비·테마 토글), `components/providers`.

## 언어

README와 UI 문구, 코드 주석은 한국어로 작성되어 있습니다. 같은 관례를 따르세요.
