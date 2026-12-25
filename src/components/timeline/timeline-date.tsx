import { dayOfMonth, formatLong, weekdayIndex, WEEKDAYS } from "@/lib/date"
import { cn } from "@/lib/utils"

// Figma "TimelineDate". 날짜는 굵게, 요일은 괄호로 흐리게. 오늘은 주황 칩.
// 패널이 열려 칸이 아주 좁아지면(44px 미만) 옆 날짜와 겹치지 않게 요일을 숨긴다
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
        className={cn("hidden text-label-sm @min-[44px]:inline", isToday ? "text-text-on-brand" : "text-text-tertiary")}
      >
        ({weekday})
      </span>
    </span>
  )
}
