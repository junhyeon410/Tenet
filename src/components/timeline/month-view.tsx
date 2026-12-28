import type { ReactNode } from "react"
import { partColor } from "@/components/timeline/part-color"
import { addDays, dayOfMonth, diffDays, formatWithWeekday, startOfMonth, startOfWeek, WEEKDAYS } from "@/lib/date"
import type { Part, Plan } from "@/lib/timeline"
import { cn } from "@/lib/utils"

const DAYS = [0, 1, 2, 3, 4, 5, 6]

/** S-15 캘린더. 팀 전체와 파트의 계획만 보여 준다. 개인 업무와 요청은 타임라인에서 본다 */
export function MonthView({
  plans,
  parts,
  date,
  today,
  toolbar,
  onOpenWeek,
}: {
  plans: Plan[]
  parts: Part[]
  /** 보여 줄 달의 아무 날 */
  date: string
  today: string
  /** 달 이동과 필터. 달력과 같은 상자에 담는다 (12/28 준현) */
  toolbar: ReactNode
  onOpenWeek: (date: string) => void
}) {
  const month = date.slice(0, 7)
  const first = startOfWeek(startOfMonth(date))
  const weekCount = Math.ceil(diffDays(first, startOfMonth(date, 1)) / 7)
  // 팀 전체 계획은 -1이라 맨 위에 온다
  const partIndex = (plan: Plan) => parts.findIndex((part) => part.id === plan.partId)
  const sorted = [...plans].sort(
    (a, b) => partIndex(a) - partIndex(b) || a.start.localeCompare(b.start)
  )

  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-lg bg-bg-muted">
      <div className="px-5 py-3">{toolbar}</div>
      <div
        aria-hidden="true"
        className="grid h-8.5 shrink-0 grid-cols-7 items-center border-t border-border-default"
      >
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
            className="relative min-h-15 shrink-0 grow border-t border-border-default pt-8.5 pb-1"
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
                      "flex cursor-pointer items-start border-border-default pt-1.5 pl-1 hover:bg-bg-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus",
                      day > 0 && "border-l",
                      day > 4 && "bg-bg-elevated hover:bg-bg-control"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-label-md",
                        isToday && "bg-bg-brand text-text-on-brand",
                        !iso.startsWith(month) && "text-text-tertiary"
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

// Figma "PlanBar" (team · part)
function PlanBar({ plan, part, from, to }: { plan: Plan; part?: Part; from: number; to: number }) {
  const color = part && partColor[part.color]
  return (
    <li
      style={{ marginLeft: `calc(${(from / 7) * 100}% + 4px)`, marginRight: `calc(${((6 - to) / 7) * 100}% + 4px)` }}
      className={cn(
        "flex h-6 items-center rounded-sm px-2 text-label-sm",
        color?.fill ?? "bg-bg-emphasis",
        color?.text
      )}
    >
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
