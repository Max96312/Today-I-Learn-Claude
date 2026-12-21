# Next.js Starter Kit

웹 개발을 빠르게 시작하기 위한 스타터 킷입니다.

## 기술 스택

- Next.js 15 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4 (`tailwind.config` 없음, `src/app/globals.css`에서 설정)
- shadcn/ui
- lucide-react
- next-themes (라이트/다크/시스템 테마)

## 시작하기

```bash
npm install
npm run dev
```

## 구조

```
src/
├─ app/                 # 라우트, 레이아웃, 전역 CSS
├─ components/
│  ├─ ui/               # shadcn/ui 컴포넌트
│  ├─ layout/           # 헤더, 푸터, 모바일 내비, 테마 토글
│  └─ providers/        # 클라이언트 프로바이더
├─ config/              # 사이트 설정, 기능 목록
├─ hooks/               # 커스텀 훅
└─ lib/utils.ts         # cn() 유틸
```

## 컴포넌트 추가

```bash
npx shadcn@latest add dialog
```
