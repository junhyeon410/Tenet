import { formatShort } from "@/lib/date"
import { placeInWeek, type Sprint } from "@/lib/timeline"

// Figma "TimelineSprintBar". 위쪽 ‹ ›로 정한 주를 기준으로 그린다
export function TimelineSprintBar({ sprint, weekStart }: { sprint: Sprint; weekStart: string }) {
  const place = placeInWeek(sprint, weekStart)
  return (
    <div className="flex h-6 items-center">
      <p className="w-42 shrink-0 text-label-sm text-text-tertiary">스프린트</p>
      <div className="relative h-full flex-1">
        {place ? (
          <p
            style={{ left: `${place.left}%`, right: `${place.right}%` }}
            className="absolute inset-y-0 truncate rounded-sm bg-bg-control px-2 py-1 text-label-sm"
          >
            {sprint.name} · {formatShort(sprint.start)} ~ {formatShort(sprint.end)}
          </p>
        ) : (
          <p className="py-1 text-label-sm text-text-tertiary">이 주에는 스프린트가 없어요</p>
        )}
      </div>
    </div>
  )
}
