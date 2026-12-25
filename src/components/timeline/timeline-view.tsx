"use client"

import { useState } from "react"
import { Icon } from "@/components/icon"
import { CounterLabel } from "@/components/counter-label"
import { PartCard } from "@/components/timeline/part-card"
import { TimelineSprintBar } from "@/components/timeline/timeline-sprint-bar"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { addDays, formatMonth, startOfWeek } from "@/lib/date"
import { NOT_READY } from "@/lib/not-ready"
import type { Part, Sprint } from "@/lib/timeline"

/** S-10 타임라인 / default */
export function TimelineView({
  parts,
  sprint,
  today,
  closedParts = [],
}: {
  parts: Part[]
  sprint: Sprint
  today: string
  closedParts?: string[]
}) {
  // 기본은 모든 파트가 같은 주를 본다. 카드의 ‹ ›를 누른 파트만 몇 주 떨어져 있는지 따로 기억한다
  const [weekStart, setWeekStart] = useState(() => startOfWeek(today))
  const [partWeeks, setPartWeeks] = useState<Record<string, number>>({})
  const [closed, setClosed] = useState(() => new Set(closedParts))
  const [selectedId, setSelectedId] = useState<string | null>(null)

  // 위쪽 ‹ ›와 [오늘]은 모든 파트를 다시 같은 주로 맞춘다
  const showWeek = (next: string) => {
    setWeekStart(next)
    setPartWeeks({})
  }

  const toggle = (id: string) =>
    setClosed((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  return (
    <div
      className="flex min-h-0 flex-1 flex-col"
      onKeyDown={(event) => event.key === "Escape" && setSelectedId(null)}
    >
      <header className="flex h-14 shrink-0 items-center justify-between px-6">
        <h1 className="text-title-lg">타임라인</h1>
        <div className="flex gap-2">
          <Button variant="primary" {...NOT_READY}>
            <Icon name="plus" />
            추가
          </Button>
          <div className="relative">
            <IconButton icon="bell" label="알림 3개" className="text-icon-primary" {...NOT_READY} />
            <CounterLabel count={3} variant="primary" className="pointer-events-none absolute -top-1 left-4" />
          </div>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto border-t px-6 pt-4 pb-10">
        <div className="flex items-center gap-2">
          <p aria-live="polite" className="text-title-xl">
            {formatMonth(weekStart)}
          </p>
          <IconButton
            icon="chevron-left"
            label="모든 파트 이전 주"
            variant="secondary"
            onClick={() => showWeek(addDays(weekStart, -7))}
          />
          <IconButton
            icon="chevron-right"
            label="모든 파트 다음 주"
            variant="secondary"
            onClick={() => showWeek(addDays(weekStart, 7))}
          />
          <Button onClick={() => showWeek(startOfWeek(today))}>오늘</Button>
        </div>

        <div className="mt-3 flex h-10 justify-between border-b">
          <nav aria-label="보기 방식" className="-mb-px flex gap-5">
            <span aria-current="page" className="flex items-center border-b-2 border-text-primary text-title-sm">
              타임라인
            </span>
            {["캘린더", "보드"].map((name) => (
              <span
                key={name}
                role="link"
                {...NOT_READY}
                className="flex cursor-not-allowed items-center text-label-md text-text-tertiary"
              >
                {name}
              </span>
            ))}
          </nav>
          <div className="flex gap-2">
            <Button {...NOT_READY}>
              파트 전체
              <Icon name="chevron-down" className="text-icon-secondary" />
            </Button>
            <Button {...NOT_READY}>
              업무 · 요청
              <Icon name="chevron-down" className="text-icon-secondary" />
            </Button>
            <Button {...NOT_READY}>
              <Icon name="filter" className="text-icon-secondary" />
              필터
            </Button>
          </div>
        </div>

        <div className="mt-3">
          <TimelineSprintBar sprint={sprint} weekStart={weekStart} />
        </div>

        <div className="mt-2 flex flex-col gap-3">
          {parts.map((part) => (
            <PartCard
              key={part.id}
              part={part}
              weekStart={addDays(weekStart, (partWeeks[part.id] ?? 0) * 7)}
              today={today}
              isOpen={!closed.has(part.id)}
              selectedId={selectedId}
              onToggle={() => toggle(part.id)}
              onMove={(weeks) =>
                setPartWeeks((prev) => ({ ...prev, [part.id]: (prev[part.id] ?? 0) + weeks }))
              }
              onSelect={(id) => setSelectedId((prev) => (prev === id ? null : id))}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
