import { TimelinePlanBar } from "@/components/timeline/timeline-plan-bar"
import { formatShort } from "@/lib/date"
import { placeInWeek, type Plan } from "@/lib/timeline"

// Figma "TimelineSprintBar". 위쪽 ‹ ›로 정한 주를 기준으로 그린다
export function TimelineSprintBar({ sprints, weekStart }: { sprints: Plan[]; weekStart: string }) {
  const placed = sprints.flatMap((sprint) => {
    const placement = placeInWeek(sprint, weekStart)
    return placement ? [{ sprint, placement }] : []
  })
  return (
    <div className="flex h-6 items-center">
      <p className="w-42 shrink-0 text-label-sm text-text-tertiary">스프린트</p>
      <div className="relative h-full flex-1">
        {placed.map(({ sprint, placement }) => (
          <TimelinePlanBar key={sprint.id} placement={placement}>
            {sprint.title} · {formatShort(sprint.start)} ~ {formatShort(sprint.end)}
          </TimelinePlanBar>
        ))}
        {placed.length === 0 && <p className="py-1 text-label-sm text-text-tertiary">이 주에는 스프린트가 없어요</p>}
      </div>
    </div>
  )
}
