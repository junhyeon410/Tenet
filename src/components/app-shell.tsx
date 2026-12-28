import type { ReactNode } from "react"
import { Icon } from "@/components/icon"
import { MemberAvatar } from "@/components/member-avatar"
import { NavItem } from "@/components/nav-item"
import { IconButton } from "@/components/ui/icon-button"
import { NOT_READY } from "@/lib/not-ready"

export type ViewName = "timeline" | "board" | "calendar"

// 팀 레일(72) + 사이드바(240) + 본문. 모든 팀 화면이 같이 쓴다
export function AppShell({
  team,
  me,
  current,
  boardCount,
  onNavigate,
  children,
}: {
  team: { name: string; initial: string }
  me: { name: string; role: string }
  current: ViewName
  /** 내가 답할 요청 수. 0이면 숫자가 없다 */
  boardCount: number
  onNavigate: (view: ViewName) => void
  children: ReactNode
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <nav aria-label="팀" className="relative flex w-18 shrink-0 flex-col items-center gap-3 bg-bg-muted pt-3">
        <span className="absolute top-6 left-0 h-6 w-[3px] bg-text-primary" />
        {/* Figma "TeamRailButton" selected */}
        <span
          aria-current="true"
          title={team.name}
          className="flex size-12 items-center justify-center rounded-lg bg-bg-brand-subtle text-label-md text-text-brand"
        >
          <span aria-hidden="true">{team.initial}</span>
          <span className="sr-only">{team.name}</span>
        </span>
        <button
          type="button"
          aria-label="팀 추가"
          {...NOT_READY}
          className="flex size-12 cursor-not-allowed items-center justify-center rounded-lg bg-bg-control text-icon-secondary focus-visible:outline-2 focus-visible:outline-border-focus"
        >
          <Icon name="plus" />
        </button>
      </nav>

      <div className="flex w-60 shrink-0 flex-col bg-bg-muted">
        <p className="flex h-14 items-center truncate px-4 text-title-sm">{team.name}</p>
        <nav aria-label="메뉴" className="flex flex-col gap-0.5 px-2 pt-4">
          <p className="px-3 pb-1 text-label-sm text-text-tertiary">팀</p>
          <NavItem
            icon="clock"
            label="타임라인"
            href="/timeline"
            isSelected={current === "timeline"}
            onSelect={() => onNavigate("timeline")}
          />
          <NavItem
            icon="todo"
            label="보드"
            count={boardCount}
            countLabel="답할 요청"
            href="/timeline?view=board"
            isSelected={current === "board"}
            onSelect={() => onNavigate("board")}
          />
          <NavItem
            icon="calendar"
            label="캘린더"
            href="/timeline?view=calendar"
            isSelected={current === "calendar"}
            onSelect={() => onNavigate("calendar")}
          />
          <NavItem icon="ask" label="논의" count={2} />
        </nav>
        <div className="mt-auto flex items-center gap-3 pr-3 pb-5 pl-4">
          <MemberAvatar name={me.name} size={32} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-label-md">{me.name}</p>
            <p className="truncate text-label-sm text-text-tertiary">{me.role}</p>
          </div>
          <IconButton icon="settings" label="설정" {...NOT_READY} />
        </div>
      </div>

      <main className="flex min-w-0 flex-1 flex-col">{children}</main>
    </div>
  )
}
