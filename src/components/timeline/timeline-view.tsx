"use client"

import { useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { Icon } from "@/components/icon"
import { FilterSelect } from "@/components/filter-select"
import { MonthView } from "@/components/timeline/month-view"
import { PeriodControl } from "@/components/timeline/period-control"
import { WeekView } from "@/components/timeline/week-view"
import { TaskCreatePanel, type NewTask } from "@/components/task/task-create-panel"
import { TaskDetailPanel } from "@/components/task/task-detail-panel"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { addDays, formatMonth, startOfMonth, startOfWeek } from "@/lib/date"
import {
  addItem,
  findItem,
  rememberPeriod,
  removeItem,
  toPeriod,
  updateItem,
  type Part,
  type Period,
  type Plan,
} from "@/lib/timeline"

const PERIOD_STEP: Record<Period, string> = { week: "주", month: "달" }

/** 화면을 새로 불러오지 않고 주소만 바꾼다. 새로고침이나 뒤로 가기를 해도 같은 화면이 열린다 */
const navigate = (search: string) => window.history.pushState(null, "", search)

/** S-10 타임라인(주/월)과 옆 패널 */
export function TimelineView({
  team,
  me: profile,
  parts: initialParts,
  plans,
  savedPeriod,
  today,
  closedParts = [],
}: {
  team: { name: string; initial: string }
  me: { name: string; role: string }
  parts: Part[]
  plans: Plan[]
  /** 마지막에 본 주/월 */
  savedPeriod: Period
  today: string
  closedParts?: string[]
}) {
  const params = useSearchParams()
  // 주소에 없으면 마지막에 본 것
  const [lastPeriod, setLastPeriod] = useState(savedPeriod)
  const period = toPeriod(params.get("period")) ?? lastPeriod
  // 파트·사람 필터. ""이면 전체
  const [partId, setPartId] = useState("")
  const [personId, setPersonId] = useState("")
  // 기본은 모든 파트가 같은 주를 본다. 카드의 ‹ ›를 누른 파트만 몇 주 떨어져 있는지 따로 기억한다
  const [date, setDate] = useState(today)
  const weekStart = startOfWeek(date)
  const [partWeeks, setPartWeeks] = useState<Record<string, number>>({})
  const [closed, setClosed] = useState(() => new Set(closedParts))
  // DB를 연결하기 전이라 고친 내용은 이 화면에만 남고, 새로고침하면 예시 데이터로 돌아간다
  const [parts, setParts] = useState(initialParts)
  // 업무의 id
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const meId = parts.flatMap((part) => part.members).find((member) => member.isMe)?.id ?? ""
  const opener = useRef<HTMLElement | null>(null)

  const openTask = isCreating ? null : findItem(parts, selectedId)
  const isPanelOpen = isCreating || openTask !== null

  const shownParts = parts
    .filter((part) => !partId || part.id === partId)
    .map((part) => (personId ? { ...part, members: part.members.filter((member) => member.id === personId) } : part))
    .filter((part) => part.members.length > 0)
  // 닫으면 패널을 열 때 눌렀던 곳으로 포커스를 돌려준다
  const rememberOpener = () => {
    opener.current = document.activeElement as HTMLElement | null
  }
  /** 패널에 보여 줄 업무를 바꾼다 */
  const show = (id: string | null) => {
    setIsCreating(false)
    setSelectedId(id)
  }
  const closePanel = () => {
    show(null)
    if (!isPanelOpen) return
    opener.current?.focus()
  }
  const startCreating = () => {
    rememberOpener()
    show(null)
    setIsCreating(true)
  }
  const selectItem = (id: string) => {
    rememberOpener()
    show(selectedId === id ? null : id)
  }
  const createTask = ({ memberId, ...task }: NewTask) => {
    const id = crypto.randomUUID()
    setParts((prev) => addItem(prev, memberId, { id, type: "task", ...task }))
    show(id)
  }

  // 위쪽 ‹ ›와 [오늘]은 모든 파트를 다시 같은 주로 맞춘다
  const showDate = (next: string) => {
    setDate(next)
    setPartWeeks({})
  }
  const step = (count: number) =>
    period === "month" ? startOfMonth(date, count) : addDays(date, count * 7)
  const showPeriod = (next: Period) => {
    navigate(`?period=${next}`)
    setLastPeriod(next)
    rememberPeriod(next)
  }

  const toggle = (id: string) =>
    setClosed((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  const filters = (
    <div className="ml-auto flex gap-2">
      <FilterSelect
        label="파트"
        allLabel="파트 전체"
        value={partId}
        options={parts.map((part) => ({ id: part.id, label: part.name }))}
        onChange={setPartId}
      />
      <FilterSelect
        label="사람"
        allLabel="사람 전체"
        value={personId}
        // 나를 맨 위에 둔다
        options={parts
          .flatMap((part) => part.members)
          .sort((a, b) => Number(b.isMe ?? false) - Number(a.isMe ?? false))
          .map((member) => ({ id: member.id, label: member.isMe ? `${member.name} (나)` : member.name }))}
        onChange={setPersonId}
      />
    </div>
  )

  return (
    <AppShell team={team} me={profile}>
      <div
        className="relative flex min-h-0 flex-1"
        onKeyDown={(event) => {
          // 작은 창이나 메뉴에서 누른 Esc는 그 창만 닫는다
          const isInside = event.currentTarget.contains(event.target as Node)
          if (event.key === "Escape" && !event.defaultPrevented && isInside) closePanel()
        }}
      >
        <div className="relative flex min-w-0 flex-1 flex-col">
          <header className="flex h-14 shrink-0 items-center justify-between px-6">
            <h1 className="text-title-lg">타임라인</h1>
            <Button variant="primary" onClick={startCreating}>
              <Icon name="plus" />
              추가
            </Button>
          </header>

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto border-t px-6 pt-4 pb-24">
            <div className="flex h-8 shrink-0 items-center gap-1">
              <p aria-live="polite" className="mr-5 text-title-xl whitespace-nowrap">
                {formatMonth(period === "week" ? weekStart : date)}
              </p>
              <IconButton icon="chevron-left" label={`이전 ${PERIOD_STEP[period]}`} variant="secondary" onClick={() => showDate(step(-1))} />
              <Button onClick={() => showDate(today)}>오늘</Button>
              <IconButton icon="chevron-right" label={`다음 ${PERIOD_STEP[period]}`} variant="secondary" onClick={() => showDate(step(1))} />
              {filters}
            </div>
            <div className="mt-8 flex flex-1 flex-col">
              {period === "month" && (
                <MonthView
                  // 월에는 개인 일이 없어서, 사람으로 거르면 그 사람 파트의 계획을 본다
                  plans={plans.filter((plan) => !plan.partId || shownParts.some((part) => part.id === plan.partId))}
                  parts={parts}
                  date={date}
                  today={today}
                  onOpenWeek={(next) => {
                    showDate(next)
                    showPeriod("week")
                  }}
                />
              )}
              {period === "week" && (
                <WeekView
                  parts={shownParts}
                  plans={plans}
                  weekStart={weekStart}
                  today={today}
                  partWeeks={partWeeks}
                  closed={closed}
                  selectedId={selectedId}
                  onMovePart={(id, weeks) => setPartWeeks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + weeks }))}
                  onTogglePart={toggle}
                  onSelect={selectItem}
                  onCreateTask={(memberId, task) =>
                    setParts((prev) => addItem(prev, memberId, { type: "task", ...task }))
                  }
                />
              )}
            </div>
          </div>
          <PeriodControl value={period} onChange={showPeriod} />
        </div>

      {isCreating && (
        <TaskCreatePanel
          parts={parts}
          defaultMemberId={meId}
          today={today}
          onCreate={createTask}
          onClose={closePanel}
        />
      )}
      {openTask && (
        <TaskDetailPanel
          key={openTask.item.id}
          item={openTask.item}
          memberId={openTask.member.id}
          parts={parts}
          today={today}
          onChange={(patch) => setParts((prev) => updateItem(prev, openTask.item.id, patch))}
          onAssign={(memberId) =>
            setParts((prev) => addItem(removeItem(prev, openTask.item.id), memberId, openTask.item))
          }
          onDelete={() => {
            setParts((prev) => removeItem(prev, openTask.item.id))
            closePanel()
          }}
          onClose={closePanel}
        />
      )}
      </div>
    </AppShell>
  )
}
