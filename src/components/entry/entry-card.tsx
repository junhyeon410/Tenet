import type { ReactNode } from "react"
import { Icon, type IconName } from "@/components/icon"
import { cn } from "@/lib/utils"

/** 로그인부터 앱 설치까지, 타임라인에 들어가기 전 화면의 틀 */
export function EntryLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh items-center justify-center px-5 py-10">
      {children}
      <p className="pointer-events-none fixed bottom-5 rounded-full bg-bg-emphasis px-3 py-1 text-label-sm text-text-secondary">
        예시 데이터
      </p>
    </main>
  )
}

export function EntryCard({ isNarrow, className, children }: { isNarrow?: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "flex max-w-full flex-col gap-6 rounded-xl border border-border-subtle bg-bg-elevated p-8",
        isNarrow ? "w-100" : "w-110",
        className
      )}
    >
      {children}
    </div>
  )
}

export function EntryHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-title-lg wrap-anywhere">{title}</h1>
      <p className="text-body-md text-text-secondary">{description}</p>
    </div>
  )
}

/** 아이콘이 위에 있는 가운데 정렬 안내 */
export function EntryNotice({ icon, title, description }: { icon: IconName | "T"; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-bg-emphasis">
        {/* 로고가 정해지면 T를 바꾼다 */}
        {icon === "T" ? (
          <span aria-hidden="true" className="text-title-lg">
            T
          </span>
        ) : (
          <Icon name={icon} className="size-5" />
        )}
      </span>
      <EntryHeading title={title} description={description} />
    </div>
  )
}
