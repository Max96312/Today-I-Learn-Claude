"use client"

import { Info } from "lucide-react"
import { toast } from "sonner"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const frameworks = [
  { label: "Next.js", value: "next" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
]

function Example({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-3">
        {children}
      </CardContent>
    </Card>
  )
}

export function ComponentShowcase() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Example title="버튼">
        <Button>기본</Button>
        <Button variant="secondary">보조</Button>
        <Button variant="outline">외곽선</Button>
        <Button variant="ghost">고스트</Button>
        <Button variant="destructive">삭제</Button>
      </Example>

      <Example title="배지와 아바타">
        <Badge>기본</Badge>
        <Badge variant="secondary">보조</Badge>
        <Badge variant="outline">외곽선</Badge>
        <Avatar>
          <AvatarFallback>홍</AvatarFallback>
        </Avatar>
      </Example>

      <Example title="입력">
        <div className="grid w-full gap-2">
          <Label htmlFor="showcase-input">이름</Label>
          <Input id="showcase-input" placeholder="홍길동" />
        </div>
        <Label>
          <Checkbox /> 약관에 동의합니다
        </Label>
      </Example>

      <Example title="선택">
        <Select items={frameworks} defaultValue="next">
          <SelectTrigger className="w-44" aria-label="프레임워크">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {frameworks.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Example>

      <Example title="대화상자, 툴팁, 토스트">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            대화상자 열기
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>변경 사항을 저장할까요?</DialogTitle>
              <DialogDescription>
                대화상자 예시입니다. 실제로 저장되는 내용은 없습니다.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                취소
              </DialogClose>
              <DialogClose render={<Button />}>저장</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>
            툴팁
          </TooltipTrigger>
          <TooltipContent>짧은 도움말입니다</TooltipContent>
        </Tooltip>
        <Button variant="outline" onClick={() => toast("알림 예시입니다.")}>
          토스트
        </Button>
      </Example>

      <Example title="탭">
        <Tabs defaultValue="preview" className="w-full">
          <TabsList>
            <TabsTrigger value="preview">미리보기</TabsTrigger>
            <TabsTrigger value="usage">사용법</TabsTrigger>
          </TabsList>
          <TabsContent value="preview">선택한 탭의 내용입니다.</TabsContent>
          <TabsContent value="usage">
            <code className="font-mono text-sm">
              {'import { Tabs } from "@/components/ui/tabs"'}
            </code>
          </TabsContent>
        </Tabs>
      </Example>

      <Example title="안내">
        <Alert>
          <Info />
          <AlertTitle>참고</AlertTitle>
          <AlertDescription>
            페이지 안에 계속 보여야 하는 안내에 사용합니다.
          </AlertDescription>
        </Alert>
      </Example>

      <Example title="로딩 자리표시자">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </Example>
    </div>
  )
}
