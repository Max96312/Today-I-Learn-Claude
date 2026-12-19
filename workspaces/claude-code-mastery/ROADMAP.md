# 개발자 웹 이력서 ROADMAP

## 1. 프로젝트 개요

- **목표**: 개발자 개인 웹 이력서(단일 페이지) 제작 및 배포
- **기술 스택**: HTML, CSS, JavaScript, Tailwind CSS (CDN 방식)
- **특징**: 반응형, 다크모드, 인쇄(PDF 저장) 지원, 빌드 도구 없이 동작

## 2. 폴더 구조

```
claude-code-mastery/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # Tailwind로 처리 안 되는 커스텀 스타일, 인쇄용 스타일
├── js/
│   └── main.js         # 다크모드, 스크롤 효과, 메뉴 동작
├── assets/
│   └── images/         # 프로필 사진, 프로젝트 썸네일
└── ROADMAP.md
```

## 3. 이력서 콘텐츠 (샘플 내용)

| 섹션 | 내용 |
|------|------|
| Header / Hero | 이름: 홍길동, 직무: 프론트엔드 개발자, 한 줄 소개, 연락처 버튼 |
| About | 3~4문장 자기소개, 개발 철학 |
| Skills | HTML/CSS, JavaScript, Tailwind CSS, React, Git, Figma (숙련도 바) |
| Experience | 회사명 / 직책 / 기간 / 주요 업무 2~3줄 × 2곳 |
| Projects | 프로젝트 3개 (이름, 설명, 사용 기술, GitHub/데모 링크) |
| Education | 대학교 / 전공 / 기간, 교육 과정·자격증 |
| SNS | GitHub, YouTube, Instagram, LinkedIn, 블로그 링크 카드 |
| Contact | 이메일 (복사 버튼) |

> 실제 내용은 본인 정보로 교체합니다.

## 4. 개발 단계

### Phase 1. 환경 설정 및 기획
- [x] `index.html` 기본 뼈대 작성 (시맨틱 태그: header, main, section, footer)
- [x] Tailwind CSS CDN 연결 및 `tailwind.config`(색상, 폰트) 설정
- [x] 웹 폰트(Pretendard 등) 적용
- [x] 폴더 구조 생성, Git 초기 커밋

### Phase 2. 레이아웃 및 정적 콘텐츠
- [x] 상단 고정 네비게이션 바
- [x] Hero 섹션
- [x] About, Skills, Experience, Projects, Education, SNS, Contact 섹션 마크업
- [x] 공통 컴포넌트 스타일 정리 (카드, 태그, 버튼)
- [x] Footer

### Phase 3. 반응형 디자인
- [x] 모바일 우선(Mobile First)으로 작성
- [x] 브레이크포인트별 레이아웃 (`sm`, `md`, `lg`)
- [x] 모바일 햄버거 메뉴
- [ ] 360px / 768px / 1280px에서 확인

### Phase 4. JavaScript 인터랙션
- [x] 다크모드 토글 (`localStorage` 저장, 시스템 설정 감지)
- [x] 부드러운 스크롤 및 현재 섹션 네비게이션 하이라이트 (`IntersectionObserver`)
- [x] 스크롤 시 섹션 페이드인 애니메이션
- [x] 스킬 숙련도 바 애니메이션
- [x] 맨 위로 가기 버튼

### Phase 5. 부가 기능
- [x] 인쇄/PDF 저장용 스타일 (`@media print`) 및 "PDF 다운로드" 버튼 (`window.print()`)
- [x] 프로젝트 데이터를 JS 객체로 분리하여 동적 렌더링 (선택)
- [x] 연락처 이메일 복사 기능 (선택)

### Phase 6. 품질 점검 및 최적화
- [x] SEO: `title`, `meta description`, Open Graph 태그
- [x] 접근성: `alt` 속성, 색 대비, 키보드 탐색, `aria-label`
- [ ] 이미지 최적화 (WebP, `loading="lazy"`)
- [ ] Lighthouse 점수 확인 (목표: 각 항목 90+)
- [ ] 크로스 브라우저 테스트 (Chrome, Safari, Firefox)

### Phase 7. 배포
- [ ] GitHub 저장소에 push
- [ ] GitHub Pages(또는 Netlify, Vercel)로 배포
- [ ] 배포 URL 확인 및 이력서/프로필에 링크 추가

## 5. 완료 기준 (Definition of Done)

- 모든 섹션이 표시되고 링크가 정상 동작한다.
- 모바일, 태블릿, 데스크톱에서 레이아웃이 깨지지 않는다.
- 다크모드가 새로고침 후에도 유지된다.
- 인쇄 시 A4 한 장~두 장으로 깔끔하게 출력된다.
- Lighthouse 성능, 접근성, SEO가 90점 이상이다.
- 공개 URL로 접속할 수 있다.

## 6. 참고 자료

- Tailwind CSS 문서: https://tailwindcss.com/docs
- MDN Web Docs: https://developer.mozilla.org
- GitHub Pages 가이드: https://pages.github.com
