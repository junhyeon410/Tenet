import { useLayoutEffect, useRef, type ReactNode } from "react"
import { DashedSlot, MyColumn } from "@/components/day/my-column"
import { TimeBlock } from "@/components/day/time-block"
import type { TodoDraft } from "@/components/day/todo-popover"
import { MemberAvatar } from "@/components/member-avatar"
import { partColor } from "@/components/timeline/part-color"
import { DAY_MINUTES, formatHour, layoutTimes, type TimeRange, type Todo } from "@/lib/day"
import type { Part } from "@/lib/timeline"
import { cn } from "@/lib/utils"

const HOURS = Array.from({ length: 23 }, (_, index) => index + 1)
/** 처음 열 때 맨 위에 보이는 시각 */
const FIRST_HOUR = 9

export const TIME_BLOCK_ID = "time-"
/** 쓰고 있는 할 일. 옆에 뜨는 작은 창이 이 칸을 찾아 붙는다 */
export const TIME_DRAFT_ID = "time-draft"

/** 사람마다 한 칸. 76px보다 좁아지지 않고, 넘치면 가로로 스크롤한다 */
const columnClassName = "min-w-19 flex-1 basis-0"
/** 가로로 스크롤해도 내 칸은 시각 옆에 남는다 (12/28 준현) */
const myColumnClassName = "sticky left-13 z-3 bg-bg-muted"

/** 일 화면 오른쪽. 모든 파트가 오늘 언제 무엇을 하는지. 내 칸에서만 만들 수 있다 */
export function TimeGrid({
  parts,
  todos,
  now,
  draft,
  dragged,
  onDraw,
  onDropTodo,
  onEdit,
}: {
  parts: Part[]
  /** 시간을 정한 일만 */
  todos: (Todo & { time: TimeRange })[]
  /** 오늘을 보고 있을 때만. 자정부터 센 분 */
  now?: number
  draft: TodoDraft | null
  /** 목록에서 끌고 있는 일 */
  dragged: Todo | undefined
  onDraw: (time: TimeRange) => void
  onDropTodo: (todo: Todo, time: TimeRange) => void
  onEdit: (todo: Todo) => void
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const hours = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    // 9시 글자가 이름 줄에 가리지 않게 조금 위에서 시작한다
    scroller.current!.scrollTop = (FIRST_HOUR / 24) * hours.current!.offsetHeight - 12
  }, [])
  const members = parts.flatMap((part) =>
    part.members.map((member, index) => ({
      member,
      part,
      isFirst: index === 0,
      /** 파트가 바뀌는 곳은 선이 조금 밝다 */
      line: cn("border-l", index === 0 && "border-border-default"),
    }))
  )

  return (
    <div
      ref={scroller}
      role="group"
      aria-label="팀 시간표"
      // 키보드로도 스크롤할 수 있게 포커스를 받는다
      tabIndex={0}
      className="min-w-0 flex-1 overflow-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
    >
      <div className="min-w-max">
        <div className="sticky top-0 z-4 border-b border-border-default bg-bg-canvas">
          <div className="flex h-7">
            <TimeCell />
            {members.map(({ member, part, isFirst, line }) => (
              <div
                key={member.id}
                className={cn(columnClassName, "relative bg-bg-muted", isFirst && line, member.isMe && myColumnClassName)}
              >
                {isFirst && (
                  <h2 className="flex h-full items-center gap-1 pl-1.5 text-label-sm-strong">
                    <span className={cn("size-2.5 shrink-0 rounded-[2px]", partColor[part.color].bar)} />
                    <span className="truncate">{part.name}</span>
                  </h2>
                )}
              </div>
            ))}
          </div>
          <div className="flex h-10">
            <TimeCell />
            {members.map(({ member, line }) => (
              <div
                key={member.id}
                className={cn(
                  columnClassName,
                  "flex items-center gap-1.5 px-1.5",
                  line,
                  member.isMe && myColumnClassName
                )}
              >
                <MemberAvatar name={member.name} />
                <span className="truncate text-label-md">
                  {member.name}
                  {member.isMe && <span className="sr-only"> (나)</span>}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div ref={hours} className="flex h-360">
          <TimeCell>
            {HOURS.map((hour) => (
              <span
                key={hour}
                style={{ top: `${(hour / 24) * 100}%` }}
                className="absolute right-1.5 -translate-y-1/2 text-label-sm whitespace-nowrap text-text-tertiary"
              >
                {formatHour(hour)}
              </span>
            ))}
          </TimeCell>
          {members.map(({ member, part, line }) => {
            const className = cn(columnClassName, "relative", line)
            const own = todos.filter((todo) => todo.memberId === member.id && todo.id !== draft?.id)
            // 쓰고 있는 것도 겹치는 일과 나란히, 창에서 바꾸는 대로 보여 준다
            const rows =
              member.isMe && draft ? [...own, { ...draft, id: TIME_DRAFT_ID, memberId: member.id, date: "" }] : own
            const content = (
              <>
                {HOURS.map((hour) => (
                  <span
                    key={hour}
                    aria-hidden="true"
                    style={{ top: `${(hour / 24) * 100}%` }}
                    className="pointer-events-none absolute inset-x-0 border-t"
                  />
                ))}
                {now !== undefined && <NowLine now={now} hasDot={member.isMe} />}
                {layoutTimes(rows).map(
                  ({ index, count, ...todo }) =>
                    todo.id === TIME_DRAFT_ID && !todo.title ? (
                      <DashedSlot key={todo.id} id={todo.id} time={todo.time} index={index} count={count} />
                    ) : (
                      <TimeBlock
                        key={todo.id}
                        id={todo.id === TIME_DRAFT_ID ? todo.id : TIME_BLOCK_ID + todo.id}
                        title={todo.title}
                        time={todo.time}
                        owner={member.name}
                        color={part.color}
                        isMeeting={todo.isMeeting}
                        isDone={todo.isDone}
                        index={index}
                        count={count}
                        isDimmed={dragged !== undefined && !member.isMe}
                        onSelect={member.isMe ? () => onEdit(todo) : undefined}
                      />
                    )
                )}
              </>
            )
            return member.isMe ? (
              <MyColumn
                key={member.id}
                className={cn(className, myColumnClassName)}
                owner={member.name}
                dragged={dragged}
                onDraw={onDraw}
                onDropTodo={onDropTodo}
              >
                {content}
              </MyColumn>
            ) : (
              <div key={member.id} role="group" aria-label={member.name} className={className}>
                {content}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function TimeCell({ children }: { children?: ReactNode }) {
  return <div className="sticky left-0 z-3 w-13 shrink-0 bg-bg-canvas">{children}</div>
}

function NowLine({ now, hasDot }: { now: number; hasDot?: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{ top: `${(now / DAY_MINUTES) * 100}%` }}
      className="pointer-events-none absolute inset-x-0 h-0.5 -translate-y-1/2 bg-border-brand"
    >
      {hasDot && <span className="absolute top-1/2 left-0 size-2 -translate-1/2 rounded-full bg-border-brand" />}
    </span>
  )
}
