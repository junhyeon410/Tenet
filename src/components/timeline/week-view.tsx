import { PartCard } from "@/components/timeline/part-card"
import { TimelineSprintBar } from "@/components/timeline/timeline-sprint-bar"
import { addDays } from "@/lib/date"
import type { Part, Plan } from "@/lib/timeline"

/** 타임라인 · 주 (S-10). 사람마다 기간별로 할 일을 본다 */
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
}) {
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
            selectedId={selectedId}
            onToggle={() => onTogglePart(part.id)}
            onMove={(weeks) => onMovePart(part.id, weeks)}
            onSelect={onSelect}
          />
        ))}
      </div>
    </>
  )
}
