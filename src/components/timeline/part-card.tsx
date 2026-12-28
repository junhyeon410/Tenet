import { useId } from "react"
import { MemberRow, type WeekDraft } from "@/components/timeline/member-row"
import { TimelineDate } from "@/components/timeline/timeline-date"
import { TimelineIconButton } from "@/components/timeline/timeline-icon-button"
import { TimelinePartHeader } from "@/components/timeline/timeline-part-header"
import { TimelinePlanBar } from "@/components/timeline/timeline-plan-bar"
import { addDays, diffDays } from "@/lib/date"
import { dayOffset, layoutLanes, type Part, type Plan } from "@/lib/timeline"
import { cn } from "@/lib/utils"

const DAYS = [0, 1, 2, 3, 4, 5, 6]

/** 파트 하나의 카드: 날짜 줄, 파트 이름과 월에서 세운 계획, 사람마다 한 줄 */
export function PartCard({
  part,
  plans,
  weekStart,
  today,
  isOpen,
  draft,
  selectedId,
  onToggle,
  onMove,
  onDraw,
  onSelect,
}: {
  part: Part
  /** 이 파트가 월에서 세운 계획 */
  plans: Plan[]
  weekStart: string
  today: string
  isOpen: boolean
  draft: WeekDraft | null
  selectedId: string | null
  onToggle: () => void
  onMove: (weeks: number) => void
  onDraw: (memberId: string, period: { start: string; end: string }) => void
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

      {/* 줄 어디를 눌러도 접히고 펼쳐진다. 키보드와 화면 읽기 프로그램은 이름 옆 화살표 버튼을 쓴다 */}
      <div
        onClick={onToggle}
        className={cn(
          "flex cursor-pointer select-none",
          isOpen ? "min-h-7 border-t bg-bg-muted hover:bg-bg-elevated" : "h-11 items-center hover:bg-bg-hover"
        )}
      >
        <div className={cn("flex shrink-0 items-center pl-3", isOpen && "h-7 w-42")}>{header}</div>
        {isOpen && (
          // 오늘 선이 계획 글자를 가리지 않게 위에 둔다
          <div className="relative z-1 flex flex-1 flex-col gap-0.5 py-0.5">
            {layoutLanes(plans, weekStart).map((lane, index) => (
              <div key={index} className="relative h-6">
                {lane.map((plan) => (
                  <TimelinePlanBar key={plan.id} placement={plan}>
                    {plan.title}
                  </TimelinePlanBar>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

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
          <div aria-hidden="true" className="pointer-events-none absolute -top-8 right-0 bottom-0 left-42">
            <span
              style={{ left: `${(dayOffset(todayIndex) + dayOffset(todayIndex + 1)) / 2}%` }}
              className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-border-brand"
            />
          </div>
        )}
        {part.members.map((member) => (
          <MemberRow
            key={member.id}
            member={member}
            part={part}
            weekStart={weekStart}
            draft={draft?.memberId === member.id ? draft : null}
            selectedId={selectedId}
            onDraw={(period) => onDraw(member.id, period)}
            onSelect={onSelect}
          />
        ))}
      </div>
      <span className="pointer-events-none absolute inset-0 rounded-lg border border-border-default" />
    </section>
  )
}

const columnStyle = (day: number) => ({ left: `${dayOffset(day)}%`, right: `${100 - dayOffset(day + 1)}%` })
