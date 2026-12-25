"use client"

import { useRef, useState } from "react"
import { Icon } from "@/components/icon"
import { CounterLabel } from "@/components/counter-label"
import { PartCard } from "@/components/timeline/part-card"
import { RequestCreatePanel, type NewRequest } from "@/components/request/request-create-panel"
import { TaskCreatePanel, type NewTask } from "@/components/task/task-create-panel"
import { TaskDetailPanel } from "@/components/task/task-detail-panel"
import { TimelineSprintBar } from "@/components/timeline/timeline-sprint-bar"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { addDays, formatMonth, startOfWeek } from "@/lib/date"
import { mockSendRequest } from "@/lib/mock/send-request"
import { NOT_READY } from "@/lib/not-ready"
import { addItem, findItem, removeItem, updateItem, type Part, type Sprint, type TimelineItem } from "@/lib/timeline"

/** S-10 타임라인 / default */
export function TimelineView({
  parts: initialParts,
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
  // DB를 연결하기 전이라 고친 내용은 이 화면에만 남고, 새로고침하면 예시 데이터로 돌아간다
  const [parts, setParts] = useState(initialParts)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  // 업무에서 [요청하기]를 누르면 requesting, 보내거나 취소하고 그 업무로 돌아오면 returned
  const [requestStep, setRequestStep] = useState<"none" | "requesting" | "returned">("none")
  const opener = useRef<HTMLElement | null>(null)

  // 요청 상세 화면은 아직 없어서 업무를 골랐을 때만 패널을 연다
  const selected = findItem(parts, selectedId)
  const openTask = !isCreating && selected?.item.type === "task" ? selected : null
  const isPanelOpen = isCreating || openTask !== null

  // 닫으면 패널을 열 때 눌렀던 곳으로 포커스를 돌려준다
  const rememberOpener = () => {
    opener.current = document.activeElement as HTMLElement | null
  }
  const closePanel = () => {
    setRequestStep("none")
    setIsCreating(false)
    setSelectedId(null)
    if (isPanelOpen) opener.current?.focus()
  }
  const selectItem = (id: string) => {
    rememberOpener()
    setRequestStep("none")
    setIsCreating(false)
    setSelectedId((prev) => (prev === id ? null : id))
  }
  const createTask = ({ memberId, ...task }: NewTask) => {
    const id = crypto.randomUUID()
    setParts((prev) => addItem(prev, memberId, { id, type: "task", ...task }))
    setIsCreating(false)
    setSelectedId(id)
  }
  const sendRequest = async (task: TimelineItem, request: NewRequest) => {
    await mockSendRequest()
    const sent = { id: crypto.randomUUID(), status: "requested" as const, ...request }
    setParts((prev) => updateItem(prev, task.id, { sentRequests: [sent, ...(task.sentRequests ?? [])] }))
    setRequestStep("returned")
  }
  // Esc는 한 단계씩 돌아간다
  const goBack = () => (openTask && requestStep === "requesting" ? setRequestStep("returned") : closePanel())
  const me = parts.flatMap((part) => part.members).find((member) => member.isMe)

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
      className="relative flex min-h-0 flex-1"
      onKeyDown={(event) => event.key === "Escape" && !event.defaultPrevented && goBack()}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between px-6">
          <h1 className="text-title-lg">타임라인</h1>
          <div className="flex gap-2">
            <Button
              variant="primary"
              onClick={() => {
                rememberOpener()
                setRequestStep("none")
                setSelectedId(null)
                setIsCreating(true)
              }}
            >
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
                onSelect={selectItem}
              />
            ))}
          </div>
        </div>
      </div>

      {isCreating && me && (
        <TaskCreatePanel
          parts={parts}
          defaultMemberId={me.id}
          today={today}
          onCreate={createTask}
          onClose={closePanel}
        />
      )}
      {openTask && requestStep === "requesting" && (
        <RequestCreatePanel
          key={openTask.item.id}
          task={openTask.item}
          member={openTask.member}
          part={openTask.part}
          parts={parts}
          today={today}
          onSend={(request) => sendRequest(openTask.item, request)}
          onCancel={goBack}
          onClose={closePanel}
        />
      )}
      {openTask && requestStep !== "requesting" && (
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
          onRequest={() => setRequestStep("requesting")}
          isRequestFocused={requestStep === "returned"}
          onClose={closePanel}
        />
      )}
    </div>
  )
}
