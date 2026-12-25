import { useId } from "react"
import { TimelineAbsence } from "@/components/timeline/timeline-absence"
import { TimelineDate } from "@/components/timeline/timeline-date"
import { TimelineIconButton } from "@/components/timeline/timeline-icon-button"
import { TimelineMember } from "@/components/timeline/timeline-member"
import { TimelinePartHeader } from "@/components/timeline/timeline-part-header"
import { TimelineRequestBlock } from "@/components/timeline/timeline-request-block"
import { TimelineTaskBlock } from "@/components/timeline/timeline-task-block"
import { addDays, diffDays, formatLong } from "@/lib/date"
import { dayOffset, layoutLanes, type Part, type PlacedItem } from "@/lib/timeline"
import { cn } from "@/lib/utils"

const DAYS = [0, 1, 2, 3, 4, 5, 6]

/** 파트 하나의 카드: 날짜 줄, 파트 이름 줄, 사람마다 한 줄 */
export function PartCard({
  part,
  weekStart,
  today,
  isOpen,
  selectedId,
  onToggle,
  onMove,
  onSelect,
}: {
  part: Part
  weekStart: string
  today: string
  isOpen: boolean
  selectedId: string | null
  onToggle: () => void
  onMove: (weeks: number) => void
  onSelect: (id: string) => void
}) {
  const bodyId = useId()
  const header = (
    <TimelinePartHeader
      name={part.name}
      color={part.color}
      isOpen={isOpen}
      controls={bodyId}
      onToggle={onToggle}
    />
  )
  const todayIndex = diffDays(weekStart, today)
  const hasToday = todayIndex >= 0 && todayIndex <= 6

  return (
    <section aria-label={`${part.name} 파트`} className="relative shrink-0 overflow-hidden rounded-lg bg-bg-canvas">
      {isOpen && (
        <div className="flex h-7 items-center">
          <div className="flex w-42 shrink-0 items-center pr-1.5 pl-3">
            <span className="flex-1 text-label-sm text-text-tertiary">전체 {part.members.length}명</span>
            <div className="flex gap-0.5">
              <TimelineIconButton icon="chevron-left" label={`${part.name} 이전 주`} onClick={() => onMove(-1)} />
              <TimelineIconButton icon="chevron-right" label={`${part.name} 다음 주`} onClick={() => onMove(1)} />
            </div>
          </div>
          <div className="relative h-full flex-1" aria-live="polite">
            {DAYS.map((day) => (
              <span key={day} style={columnStyle(day)} className="@container absolute inset-y-0 flex items-center justify-center">
                <TimelineDate date={addDays(weekStart, day)} isToday={day === todayIndex} />
              </span>
            ))}
          </div>
        </div>
      )}

      <div className={cn("flex items-center pl-3", isOpen ? "h-7 border-t bg-bg-muted" : "h-11")}>{header}</div>

      <div id={bodyId} hidden={!isOpen} className="relative">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 left-42">
          {DAYS.map((day) => (
            <span
              key={day}
              style={columnStyle(day)}
              className={cn("absolute inset-y-0 border-l", day > 4 && "bg-bg-muted")}
            />
          ))}
        </div>
        {hasToday && (
          <div aria-hidden="true" className="absolute -top-8 right-0 bottom-0 left-42">
            <span
              style={{ left: `${(dayOffset(todayIndex) + dayOffset(todayIndex + 1)) / 2}%` }}
              className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-border-brand"
            />
          </div>
        )}
        {part.members.map((member) => {
          const lanes = layoutLanes(member.items, weekStart)
          return (
            <div key={member.id} role="group" aria-label={member.name} className="relative flex min-h-11 before:absolute before:inset-x-0 before:top-0 before:border-t before:border-border-subtle">
              <div className="flex h-11 w-42 shrink-0 items-center pl-3">
                <TimelineMember name={member.name} isMe={member.isMe} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1 py-2">
                {lanes.map((lane, index) => (
                  <div key={index} className="relative h-7">
                    {lane.map((item) => (
                      <Block
                        key={item.id}
                        item={item}
                        part={part}
                        owner={member.name}
                        isSelected={selectedId === item.id}
                        onSelect={() => onSelect(item.id)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <span className="pointer-events-none absolute inset-0 rounded-lg border border-border-default" />
    </section>
  )
}

const columnStyle = (day: number) => ({ left: `${dayOffset(day)}%`, right: `${100 - dayOffset(day + 1)}%` })

function Block({
  item,
  part,
  owner,
  isSelected,
  onSelect,
}: {
  item: PlacedItem
  part: Part
  owner: string
  isSelected: boolean
  onSelect: () => void
}) {
  if (item.type === "absence") return <TimelineAbsence reason={item.title} placement={item} />
  const props = {
    title: item.title,
    description: [
      item.type === "request" ? "받은 요청" : "업무",
      owner,
      `${formatLong(item.start)}부터 ${formatLong(item.end)}까지`,
      item.status === "inProgress" && "진행 중",
      item.status === "done" && "완료",
    ]
      .filter(Boolean)
      .join(", "),
    status: item.status,
    isSelected,
    placement: item,
    onSelect,
  }
  return item.type === "request" ? (
    <TimelineRequestBlock {...props} />
  ) : (
    <TimelineTaskBlock {...props} color={part.color} />
  )
}
