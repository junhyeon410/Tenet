import { partColor } from "@/components/timeline/part-color"
import { addDays, dayOfMonth, diffDays, formatWithWeekday, startOfMonth, startOfWeek, WEEKDAYS } from "@/lib/date"
import type { Part, Plan } from "@/lib/timeline"
import { cn } from "@/lib/utils"

const DAYS = [0, 1, 2, 3, 4, 5, 6]
const ORDER = { sprint: 0, milestone: 1, part: 2 }

/** S-15 캘린더. 팀 일정과 파트마다 세운 계획만 보여 준다. 개인 업무와 요청은 타임라인에서 본다 */
export function MonthView({
  plans,
  parts,
  date,
  today,
  onOpenWeek,
}: {
  plans: Plan[]
  parts: Part[]
  /** 보여 줄 달의 아무 날 */
  date: string
  today: string
  onOpenWeek: (date: string) => void
}) {
  const month = date.slice(0, 7)
  const first = startOfWeek(startOfMonth(date))
  const weekCount = Math.ceil(diffDays(first, startOfMonth(date, 1)) / 7)
  const partIndex = (plan: Plan) => parts.findIndex((part) => part.id === plan.partId)
  const sorted = [...plans].sort(
    (a, b) => ORDER[a.kind] - ORDER[b.kind] || partIndex(a) - partIndex(b) || a.start.localeCompare(b.start)
  )

  return (
    <div className="flex min-h-full flex-col overflow-hidden rounded-lg border border-border-default">
      <div aria-hidden="true" className="grid h-8 shrink-0 grid-cols-7 items-center bg-bg-muted">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="pl-3 text-label-sm text-text-secondary">
            {weekday}
          </span>
        ))}
      </div>
      {Array.from({ length: weekCount }, (_, index) => {
        const weekStart = addDays(first, index * 7)
        const weekEnd = addDays(weekStart, 6)
        return (
          <section
            key={weekStart}
            aria-label={`${formatWithWeekday(weekStart)}부터 한 주`}
            className="relative min-h-35 flex-1 border-t border-border-default pt-8 pb-1"
          >
            <div className="absolute inset-0 grid grid-cols-7">
              {DAYS.map((day) => {
                const iso = addDays(weekStart, day)
                const isToday = iso === today
                return (
                  <button
                    key={day}
                    type="button"
                    aria-label={`${formatWithWeekday(iso)}${isToday ? ", 오늘" : ""}, 이 주 보기`}
                    onClick={() => onOpenWeek(iso)}
                    className={cn(
                      "flex cursor-pointer items-start border-border-subtle pt-1 pl-1 hover:bg-bg-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus",
                      day > 0 && "border-l",
                      day > 4 && "bg-bg-muted hover:bg-bg-elevated"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-label-md",
                        isToday && "bg-bg-brand text-text-on-brand",
                        !iso.startsWith(month) && "text-text-tertiary opacity-60"
                      )}
                    >
                      {dayOfMonth(iso)}
                    </span>
                  </button>
                )
              })}
            </div>
            {/* 막대는 누를 수 없어서, 막대 위를 눌러도 그 아래 날짜가 눌린다 */}
            <ul className="pointer-events-none relative flex flex-col gap-0.5">
              {sorted
                .filter((plan) => plan.start <= weekEnd && plan.end >= weekStart)
                .map((plan) => (
                  <PlanBar
                    key={plan.id}
                    plan={plan}
                    part={parts[partIndex(plan)]}
                    from={Math.max(diffDays(weekStart, plan.start), 0)}
                    to={Math.min(diffDays(weekStart, plan.end), 6)}
                  />
                ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

function PlanBar({ plan, part, from, to }: { plan: Plan; part?: Part; from: number; to: number }) {
  const color = part && partColor[part.color]
  return (
    <li
      style={{ marginLeft: `calc(${(from / 7) * 100}% + 3px)`, marginRight: `calc(${((6 - to) / 7) * 100}% + 3px)` }}
      className={cn(
        "flex h-6 items-center gap-1.5 rounded-sm px-2 text-label-sm",
        plan.kind === "milestone" ? "border border-border-field bg-bg-canvas" : (color?.fill ?? "bg-bg-control"),
        color?.text
      )}
    >
      {plan.kind === "milestone" && <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-icon-primary" />}
      <span className="truncate">
        {part && `${part.name} · `}
        {plan.title}
        <span className="sr-only">
          , {formatWithWeekday(plan.start)}
          {plan.start !== plan.end && `부터 ${formatWithWeekday(plan.end)}까지`}
        </span>
      </span>
    </li>
  )
}
