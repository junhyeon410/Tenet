import { useState } from "react"
import type { NewRequest } from "@/components/request/request-create-panel"
import type { WeekDraft } from "@/components/timeline/member-row"
import { PartCard } from "@/components/timeline/part-card"
import { TimelineSprintBar } from "@/components/timeline/timeline-sprint-bar"
import { RequestPopover, TaskPopover } from "@/components/timeline/week-create-popover"
import { addDays } from "@/lib/date"
import { findMember } from "@/lib/request"
import type { Part, Plan, TimelineItem } from "@/lib/timeline"

/** 타임라인 · 주 (S-10). 사람마다 기간별로 할 일과 수락한 요청을 본다 */
export function WeekView({
  parts,
  plans,
  weekStart,
  today,
  partWeeks,
  closed,
  selectedId,
  onMovePart,
  onTogglePart,
  onSelect,
  onCreateTask,
  onSendRequest,
}: {
  parts: Part[]
  plans: Plan[]
  weekStart: string
  today: string
  /** ‹ ›를 누른 파트만 몇 주 떨어져 있는지 */
  partWeeks: Record<string, number>
  closed: Set<string>
  selectedId: string | null
  onMovePart: (partId: string, weeks: number) => void
  onTogglePart: (partId: string) => void
  onSelect: (id: string) => void
  onCreateTask: (memberId: string, task: Omit<TimelineItem, "type">) => void
  /** 보내지 못하면 reject한다 */
  onSendRequest: (request: NewRequest) => Promise<void>
}) {
  const [draft, setDraft] = useState<WeekDraft | null>(null)
  const target = draft && findMember(parts, draft.memberId)
  const close = () => setDraft(null)

  return (
    <>
      <TimelineSprintBar sprints={plans.filter((plan) => plan.kind === "sprint")} weekStart={weekStart} />
      <div className="mt-2 flex flex-col gap-3">
        {parts.map((part) => (
          <PartCard
            key={part.id}
            part={part}
            plans={plans.filter((plan) => plan.partId === part.id)}
            weekStart={addDays(weekStart, (partWeeks[part.id] ?? 0) * 7)}
            today={today}
            isOpen={!closed.has(part.id)}
            draft={draft}
            selectedId={selectedId}
            onToggle={() => onTogglePart(part.id)}
            onMove={(weeks) => onMovePart(part.id, weeks)}
            onDraw={(memberId, period) => setDraft({ memberId, title: "", ...period })}
            onSelect={onSelect}
          />
        ))}
      </div>
      {target?.member.isMe && (
        <TaskPopover
          draft={draft!}
          onChange={setDraft}
          onCreate={(task) => {
            onCreateTask(target.member.id, task)
            close()
          }}
          onClose={close}
        />
      )}
      {target && !target.member.isMe && (
        <RequestPopover
          draft={draft!}
          member={target.member}
          part={target.part}
          today={today}
          onChange={setDraft}
          onSend={async (request) => {
            await onSendRequest(request)
            close()
          }}
          onClose={close}
        />
      )}
    </>
  )
}
