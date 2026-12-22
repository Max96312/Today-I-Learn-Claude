"use client"

import { Copy } from "lucide-react"
import { toast } from "sonner"
import { useCopyToClipboard } from "usehooks-ts"

import { Button } from "@/components/ui/button"

export function CopyCommand({ command }: { command: string }) {
  const [, copy] = useCopyToClipboard()

  async function handleCopy() {
    if (await copy(command)) toast.success("명령어를 복사했습니다.")
    else toast.error("복사하지 못했습니다. 직접 선택해 복사해 주세요.")
  }

  return (
    <div className="flex max-w-full items-center gap-2 rounded-lg border bg-muted/50 py-1 pr-1 pl-3">
      <code className="overflow-x-auto font-mono text-sm whitespace-nowrap">
        {command}
      </code>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="명령어 복사"
        onClick={handleCopy}
      >
        <Copy />
      </Button>
    </div>
  )
}
