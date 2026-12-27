import { partColor } from "@/components/timeline/part-color"
import { DAY_MINUTES, formatTimeRange, type TimeRange } from "@/lib/day"
import type { PartColor } from "@/lib/timeline"
import { cn } from "@/lib/utils"

/** 시간표에서 차지하는 자리. 선과 겹치지 않게 위아래 2px, 좌우 3px 띄운다 */
export const timePosition = ({ start, end }: TimeRange, index = 0, count = 1) => ({
  top: `calc(${(start / DAY_MINUTES) * 100}% + 2px)`,
  height: `calc(${((end - start) / DAY_MINUTES) * 100}% - 4px)`,
  left: `calc(${(index / count) * 100}% + 3px)`,
  width: `calc(${100 / count}% - 6px)`,
})

// Figma "TimeBlock". 내 것만 누를 수 있다
export function TimeBlock({
  id,
  title,
  time,
  owner,
  color,
  isMeeting,
  isDone,
  index,
  count,
  isDimmed,
  onSelect,
}: {
  id: string
  title: string
  time: TimeRange
  owner: string
  color: PartColor
  isMeeting?: boolean
  isDone?: boolean
  index?: number
  count?: number
  /** 다른 일을 끌고 있는 동안 */
  isDimmed?: boolean
  onSelect?: () => void
}) {
  const { fill, bar, text } = partColor[color]
  const props = {
    id,
    "data-block": true,
    title: `${title} · ${formatTimeRange(time)}`,
    "aria-label": [title, owner, formatTimeRange(time), isDone && "완료"].filter(Boolean).join(", "),
    style: timePosition(time, index, count),
    className: cn(
      "group absolute flex items-start overflow-hidden rounded-sm text-left text-label-sm focus-visible:z-2 focus-visible:outline-2 focus-visible:outline-border-focus",
      isMeeting ? "bg-bg-elevated" : fill,
      onSelect ? "cursor-pointer" : "cursor-default",
      isDimmed && "opacity-40"
    ),
  }
  const content = (
    <>
      <span className={cn("h-full w-[3px] shrink-0", isMeeting ? "bg-border-field" : bar)} />
      {isDone && <span className="absolute inset-0 bg-bg-canvas opacity-50" />}
      {onSelect && <span className="absolute inset-0 group-hover:bg-bg-pressed" />}
      <span
        className={cn(
          // 30분짜리는 한 줄만 들어간다
          "relative min-w-0 px-1.5 break-keep wrap-anywhere",
          time.end - time.start > 30 ? "py-1.5" : "truncate py-1",
          isDone ? "text-text-tertiary" : isMeeting ? "text-text-primary" : text,
          !isDone && onSelect && "group-hover:text-text-primary"
        )}
      >
        {title}
      </span>
    </>
  )
  return onSelect ? (
    <button type="button" onClick={onSelect} {...props}>
      {content}
    </button>
  ) : (
    <div role="img" {...props}>
      {content}
    </div>
  )
}
