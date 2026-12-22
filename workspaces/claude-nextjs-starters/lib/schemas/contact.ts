import { z } from "zod"

// TODO(human): 각 필드에 검증 규칙과 한국어 오류 문구를 추가하세요.
export const contactSchema = z.object({
  name: z.string(),
  email: z.string(),
  message: z.string(),
})

export type ContactValues = z.infer<typeof contactSchema>
