# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

## 프로젝트 개요

개발자 개인 웹 이력서(단일 페이지)를 만드는 프로젝트입니다. 개발 순서와 완료 기준은 [ROADMAP.md](ROADMAP.md)를 따르며, 구현된 항목은 체크박스로 표시합니다. 이력서 내용(홍길동 등)은 샘플입니다.

- **기술 스택**: HTML, CSS, JavaScript, Tailwind CSS (CDN 방식)
- **빌드 도구 없음**: 번들러, 패키지 매니저, 테스트·린트 설정이 없습니다. `index.html`을 브라우저로 직접 열거나 정적 서버로 확인합니다.
- **배포 대상**: GitHub Pages (또는 Netlify, Vercel)

## 구조

- `index.html`: 메인 페이지. Tailwind CDN과 `tailwind.config`(다크모드 `class`, Pretendard, `brand` 색상)를 포함합니다. `<head>`의 인라인 스크립트가 렌더링 전에 다크모드를 적용하므로 지우면 깜빡임이 생깁니다.
- `css/style.css`: 맨 위 CSS 변수(`:root`, `.dark`)가 색상, 간격, 라운드, 파스텔 그라데이션의 단일 출처입니다. 색상이나 간격은 변수만 바꾸고, 공통 컴포넌트(`.card`, `.btn-*`, `.sns-link`, `.tag`)와 `@media print` 인쇄 스타일도 여기에 있습니다. CDN 환경이라 `@apply`를 쓸 수 없어 순수 CSS로 작성하며, 같은 요소에 Tailwind 유틸리티와 같은 속성을 겹쳐 지정하면 Tailwind가 이깁니다.
- `js/main.js`: `projects` 배열이 프로젝트 섹션을 동적으로 렌더링합니다. 다크모드, 햄버거 메뉴, `IntersectionObserver` 효과, 이메일 복사를 담당합니다.
- `assets/images/`: 프로필 사진, 프로젝트 썸네일 (현재 비어 있음)

섹션을 추가할 때는 `index.html`의 본문과 데스크톱·모바일 네비게이션 두 곳의 링크를 함께 수정합니다. SNS 링크의 `href="#"`는 실제 주소로 교체해야 합니다.

## 로컬 확인

`python3 -m http.server`로 서버를 띄운 뒤 브라우저에서 확인합니다.

## 구현 시 유의 사항

- 모바일 우선(Mobile First)으로 작성하고 Tailwind 브레이크포인트(`sm`, `md`, `lg`)로 확장합니다.
- 다크모드는 새로고침 후에도 유지되어야 하며, 시스템 설정을 감지합니다.
- 인쇄(PDF 저장) 시 A4 한~두 장으로 출력되어야 합니다.
- 이력서 샘플 내용(이름 "홍길동" 등)은 실제 정보로 교체될 자리 표시입니다.
