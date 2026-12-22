# Next Starter

Next.js 16 App Router, TypeScript, Tailwind CSS v4, shadcn/ui(Base UI), lucide-react로 구성한 웹 스타터킷입니다.

## 시작하기

```bash
npm install
npm run dev
```

<http://localhost:3000>에서 확인합니다. 배포 전에는 `npm run lint`와 `npm run build`를 실행하세요.

## 페이지

| 주소 | 내용 |
|---|---|
| `/` | 랜딩 페이지 |
| `/components` | 설치된 UI 컴포넌트 예시 |
| `/contact` | 문의 폼 예시 |
| `/dashboard` | 사이드바 레이아웃과 예시 데이터 |

`/`, `/components`, `/contact`는 `app/(site)/layout.tsx`의 헤더와 푸터를 함께 사용합니다. 404 화면은 `app/not-found.tsx`, 오류 화면은 `app/error.tsx`입니다.

## 새 프로젝트에 맞게 바꾸기

1. `lib/site-config.ts`: 사이트 이름, 설명, 메뉴
2. `app/globals.css`: 색상과 모서리 등 테마 변수
3. `components/sections/`: 랜딩 화면 내용
4. `components/layout/app-sidebar.tsx`: 대시보드 메뉴
5. 필요 없는 예시(`app/dashboard`, `app/(site)/components`, `app/(site)/contact`) 삭제. 메뉴와 버튼 링크도 함께 정리

## 컴포넌트 계층

번호가 큰 계층만 작은 계층을 import합니다. 예를 들어 `ui`는 `layout`을 import하지 않습니다.

| 계층 | 위치 | 넣을 것 |
|---|---|---|
| 1. 기본 UI | `components/ui` | shadcn CLI로 추가한 컴포넌트 |
| 2. 공통 | `components/common` | 여러 화면에서 쓰는 조합 |
| 3. 레이아웃 | `components/layout` | 헤더, 푸터, 메뉴, 사이드바 |
| 4. 화면 단위 | `components/sections`, `components/forms` | 특정 화면의 섹션과 폼 |
| 5. 페이지 | `app` | 위 계층의 조합과 데이터 조회 |

## 컴포넌트 추가하기

```bash
npx shadcn@latest add accordion
```

- Base UI 기반이므로 `asChild` 대신 `render`를 사용합니다.
- 버튼 모양의 링크는 `components/common/button-link.tsx`의 `ButtonLink`로 만듭니다.
- 폼은 `field`와 React Hook Form의 `Controller`를 조합합니다. 예시는 `components/forms/contact-form.tsx`에 있습니다.

## 라이브러리

직접 만들기 전에 Next.js 내장 기능, shadcn/ui, 검증된 라이브러리 순으로 찾아봅니다.

| 용도 | 라이브러리 | 상태 |
|---|---|---|
| 테마 | next-themes | 설치됨 |
| 토스트 | sonner | 설치됨 |
| 폼과 검증 | react-hook-form, zod | 설치됨 |
| 범용 훅 | usehooks-ts | 설치됨 |
| 날짜 | date-fns | 필요할 때 설치 |
| 클라이언트 데이터 요청 | @tanstack/react-query | 필요할 때 설치 |
| 전역 상태 | zustand | 필요할 때 설치 |
| 큰 표 | @tanstack/react-table | 필요할 때 설치 |

## 알아둘 점

- `cacheComponents`가 켜져 있습니다. 요청마다 달라지는 데이터는 `<Suspense>`로 감싸고, 재사용할 데이터는 `use cache`로 캐시합니다.
- 사이드바를 접은 상태는 새로고침하면 초기화됩니다.
- 문의 폼은 예시이며 실제로 전송하지 않습니다.
- 문의 폼의 검증 규칙은 아직 비어 있어 빈 값도 통과합니다. `lib/schemas/contact.ts`의 `TODO(human)`에 규칙을 추가하세요.
