import { useRef, useState, type ReactNode } from "react"
import { timePosition } from "@/components/day/time-block"
import { DAY_MINUTES, formatTimeRange, STEP, type TimeRange, type Todo } from "@/lib/day"
import { cn } from "@/lib/utils"

/** 칸을 끌지 않고 누르기만 했거나 목록에서 끌어 왔을 때의 길이 */
const DEFAULT_LENGTH = 60

/** 시간표의 내 칸. 빈 곳을 끌면 그 시간으로 만들고, 목록에서 끌어다 놓으면 그 시간으로 정한다 */
export function MyColumn({
  className,
  owner,
  dragged,
  onDraw,
  onDropTodo,
  children,
}: {
  className: string
  owner: string
  dragged: Todo | undefined
  onDraw: (time: TimeRange) => void
  onDropTodo: (todo: Todo, time: TimeRange) => void
  children: ReactNode
}) {
  const column = useRef<HTMLDivElement>(null)
  // 끌기 시작한 칸과 지금 칸 (30분 단위로 몇 번째인지)
  const [drawing, setDrawing] = useState<{ from: number; to: number; hasMoved: boolean } | null>(null)
  const [dropTime, setDropTime] = useState<TimeRange | null>(null)

  const slotAt = (clientY: number) => {
    const { top, height } = column.current!.getBoundingClientRect()
    const count = DAY_MINUTES / STEP
    return Math.min(Math.max(Math.floor(((clientY - top) / height) * count), 0), count - 1)
  }
  const drawnTime = ({ from, to, hasMoved }: NonNullable<typeof drawing>): TimeRange =>
    hasMoved
      ? { start: Math.min(from, to) * STEP, end: (Math.max(from, to) + 1) * STEP }
      : { start: from * STEP, end: Math.min(from * STEP + DEFAULT_LENGTH, DAY_MINUTES) }
  const dropAt = (clientY: number, { time }: Todo): TimeRange => {
    const length = time ? time.end - time.start : DEFAULT_LENGTH
    const start = Math.min(slotAt(clientY) * STEP, DAY_MINUTES - length)
    return { start, end: start + length }
  }

  const preview = drawing ? drawnTime(drawing) : dragged && dropTime
  return (
    <div
      ref={column}
      role="group"
      aria-label={`${owner} (나)`}
      onPointerDown={(event) => {
        if (event.button !== 0 || (event.target as Element).closest("[data-block]")) return
        event.currentTarget.setPointerCapture(event.pointerId)
        const slot = slotAt(event.clientY)
        setDrawing({ from: slot, to: slot, hasMoved: false })
      }}
      onPointerMove={(event) => {
        if (!drawing) return
        const to = slotAt(event.clientY)
        setDrawing({ ...drawing, to, hasMoved: drawing.hasMoved || to !== drawing.from })
      }}
      onPointerUp={() => {
        if (!drawing) return
        setDrawing(null)
        onDraw(drawnTime(drawing))
      }}
      onPointerCancel={() => setDrawing(null)}
      onDragOver={(event) => {
        if (!dragged) return
        event.preventDefault()
        event.dataTransfer.dropEffect = "move"
        const next = dropAt(event.clientY, dragged)
        if (next.start !== dropTime?.start) setDropTime(next)
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDropTime(null)
      }}
      onDrop={(event) => {
        if (!dragged) return
        event.preventDefault()
        setDropTime(null)
        onDropTodo(dragged, dropAt(event.clientY, dragged))
      }}
      className={cn(className, "cursor-cell select-none")}
    >
      {children}
      {preview && <DashedSlot time={preview} />}
    </div>
  )
}

/** 아직 만들지 않은 자리 */
export function DashedSlot({
  id,
  time,
  index,
  count,
}: {
  id?: string
  time: TimeRange
  index?: number
  count?: number
}) {
  return (
    <div
      id={id}
      style={timePosition(time, index, count)}
      className="pointer-events-none absolute z-1 overflow-hidden rounded-sm border border-dashed border-border-field bg-bg-muted px-1.5 py-1 text-label-sm break-keep text-text-secondary"
    >
      {formatTimeRange(time)}
    </div>
  )
}
