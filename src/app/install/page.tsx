import type { Metadata } from "next"
import Link from "next/link"
import { EntryCard, EntryLayout, EntryNotice } from "@/components/entry/entry-card"
import { Button, buttonVariants } from "@/components/ui/button"
import { NOT_READY } from "@/lib/not-ready"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "앱 설치 · Tenet" }

// S-04 앱 설치. 설치하려면 앱 아이콘이 있어야 해서 로고를 정한 뒤에 연결한다
export default function InstallPage() {
  return (
    <EntryLayout>
      <EntryCard isNarrow>
        <EntryNotice icon="T" title="Tenet 앱 설치" description="작업 표시줄에서 바로 열 수 있어요" />
        <div className="flex gap-2">
          <Link href="/timeline" className={cn(buttonVariants({ size: "large" }), "flex-1")}>
            나중에
          </Link>
          <Button variant="primary" size="large" className="flex-1" {...NOT_READY}>
            설치
          </Button>
        </div>
      </EntryCard>
    </EntryLayout>
  )
}
