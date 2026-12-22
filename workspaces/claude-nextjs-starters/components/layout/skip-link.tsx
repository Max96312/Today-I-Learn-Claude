/** 키보드 사용자가 메뉴를 건너뛰고 본문으로 이동하는 링크. 대상에 id="main-content"가 필요하다. */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only z-50 rounded-md bg-background px-3 py-2 text-sm focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:ring-2 focus:ring-ring"
    >
      본문으로 바로가기
    </a>
  )
}
