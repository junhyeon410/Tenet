import { dayOfMonth, formatLong, weekdayIndex, WEEKDAYS } from "@/lib/date"
import { cn } from "@/lib/utils"

// Figma "TimelineDate". 날짜는 굵게, 요일은 괄호로 흐리게. 오늘은 주황 칩
export function TimelineDate({ date, isToday = false }: { date: string; isToday?: boolean }) {
  const weekday = WEEKDAYS[weekdayIndex(date)]
  return (
    <span className={cn("inline-flex h-6 items-center gap-0.5 rounded-full px-2", isToday && "bg-bg-brand")}>
      <span className="sr-only">
        {formatLong(date)} {weekday}요일{isToday && ", 오늘"}
      </span>
      <span aria-hidden="true" className={cn("text-title-sm", isToday && "text-text-on-brand")}>
        {dayOfMonth(date)}
      </span>
      <span
        aria-hidden="true"
        className={cn("text-label-sm", isToday ? "text-text-on-brand" : "text-text-tertiary")}
      >
        ({weekday})
      </span>
    </span>
  )
}
