import { useRef, useState, type PointerEvent } from "react"
import { BLOCK_ID, blockPosition } from "@/components/timeline/block-frame"
import { TimelineAbsence } from "@/components/timeline/timeline-absence"
import { TimelineMember } from "@/components/timeline/timeline-member"
import { TimelineRequestBlock } from "@/components/timeline/timeline-request-block"
import { TimelineTaskBlock } from "@/components/timeline/timeline-task-block"
import { addDays, formatLong, formatRange } from "@/lib/date"
import { dayAt, layoutLanes, type Member, type Part, type Placement, type TimelineItem } from "@/lib/timeline"

/** 빈 칸을 끌어서 만들고 있는 것. 내 줄이면 업무, 다른 사람 줄이면 요청이 된다 */
export type WeekDraft = { memberId: string; start: string; end: string; title: string }

/** 옆에 뜨는 작은 창이 이 칸을 찾아 붙는다 */
export const DRAFT_ID = "timeline-draft"

type Row = TimelineItem | (Omit<TimelineItem, "type"> & { type: "draft" })

/** 주에서 사람 한 명의 줄. 빈 칸을 끌면 그 기간으로 만들기가 시작된다 */
export function MemberRow({
  member,
  part,
  weekStart,
  draft,
  selectedId,
  onDraw,
  onSelect,
}: {
  member: Member
  part: Part
  weekStart: string
  draft: WeekDraft | null
  selectedId: string | null
  onDraw: (period: { start: string; end: string }) => void
  onSelect: (id: string) => void
}) {
  const track = useRef<HTMLDivElement>(null)
  // 끌고 있는 동안의 첫 날과 지금 날 (0~6)
  const [drawing, setDrawing] = useState<{ from: number; to: number } | null>(null)

  const dayUnder = (event: PointerEvent) => {
    const { left, width } = track.current!.getBoundingClientRect()
    return dayAt(((event.clientX - left) / width) * 100)
  }
  const periodOf = ({ from, to }: { from: number; to: number }) => ({
    start: addDays(weekStart, Math.min(from, to)),
    end: addDays(weekStart, Math.max(from, to)),
  })

  const drawn = drawing ? { ...periodOf(drawing), title: "" } : draft
  const rows: Row[] = drawn ? [...member.items, { id: DRAFT_ID, type: "draft", ...drawn }] : member.items

  return (
    <div
      role="group"
      aria-label={member.name}
      className="relative flex min-h-11 before:absolute before:inset-x-0 before:top-0 before:border-t before:border-border-subtle"
    >
      <div className="flex h-11 w-42 shrink-0 items-center pl-3">
        <TimelineMember name={member.name} isMe={member.isMe} />
      </div>
      <div
        ref={track}
        onPointerDown={(event) => {
          if (event.button !== 0 || (event.target as Element).closest("[data-block]")) return
          event.currentTarget.setPointerCapture(event.pointerId)
          const day = dayUnder(event)
          setDrawing({ from: day, to: day })
        }}
        onPointerMove={(event) => drawing && setDrawing({ ...drawing, to: dayUnder(event) })}
        onPointerUp={() => {
          if (!drawing) return
          setDrawing(null)
          onDraw(periodOf(drawing))
        }}
        onPointerCancel={() => setDrawing(null)}
        className="flex min-w-0 flex-1 cursor-cell flex-col gap-1 py-2 select-none"
      >
        {layoutLanes(rows, weekStart).map((lane, index) => (
          <div key={index} className="relative h-7">
            {lane.map((item) =>
              item.type === "draft" ? (
                <DraftBlock key={item.id} item={item} part={part} isRequest={!member.isMe} />
              ) : (
                <Block
                  key={item.id}
                  item={{ ...item, type: item.type }}
                  part={part}
                  owner={member.name}
                  isSelected={selectedId === item.id}
                  onSelect={() => onSelect(item.id)}
                />
              )
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/** 제목을 쓰기 전에는 기간을 점선 칸에, 쓰면 만들어질 모양 그대로 보여 준다 */
function DraftBlock({
  item,
  part,
  isRequest,
}: {
  item: { title: string; start: string; end: string } & Placement
  part: Part
  isRequest: boolean
}) {
  const props = { id: DRAFT_ID, title: item.title, description: "만드는 중", placement: item, onSelect: () => {} }
  if (item.title)
    return isRequest ? <TimelineRequestBlock {...props} /> : <TimelineTaskBlock {...props} color={part.color} />
  return (
    <span
      id={DRAFT_ID}
      style={blockPosition(item)}
      className="absolute inset-y-0 z-1 flex items-center rounded-sm border border-dashed border-border-field bg-bg-canvas px-2 text-label-sm text-text-secondary"
    >
      <span className="truncate">{formatRange(item.start, item.end)}</span>
    </span>
  )
}

function Block({
  item,
  part,
  owner,
  isSelected,
  onSelect,
}: {
  item: TimelineItem & Placement
  part: Part
  owner: string
  isSelected: boolean
  onSelect: () => void
}) {
  if (item.type === "absence") return <TimelineAbsence reason={item.title} placement={item} />
  const props = {
    id: BLOCK_ID + item.id,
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
