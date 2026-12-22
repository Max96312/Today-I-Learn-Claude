import { useMediaQuery } from "usehooks-ts"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  // 서버에서는 화면 너비를 알 수 없으므로 첫 렌더링은 false로 맞춰 hydration 불일치를 막는다.
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, {
    initializeWithValue: false,
  })
}
