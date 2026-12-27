import { useState } from "react"
import { TIME_BLOCK_ID, TIME_DRAFT_ID, TimeGrid } from "@/components/day/time-grid"
import { ITEM_ID } from "@/components/day/today-item"
import { TodayList } from "@/components/day/today-list"
import { TodoPopover, type TodoDraft } from "@/components/day/todo-popover"
import { formatLong } from "@/lib/date"
import { STEP, type TimeRange, type Todo } from "@/lib/day"
import type { Part } from "@/lib/timeline"

const byId = (id: string) => document.getElementById(id)

/** 타임라인 · 일. 왼쪽은 내 오늘 할 일, 오른쪽은 모든 파트의 시간표 */
export function DayView({
  parts,
  todos,
  meId,
  date,
  today,
  now,
  onChange,
}: {
  parts: Part[]
  todos: Todo[]
  meId: string
  date: string
  today: string
  /** 지금 시각. 자정부터 센 분 */
  now: number
  onChange: (change: (todos: Todo[]) => Todo[]) => void
}) {
  // 창을 어디에서 열었는지. 목록에서 열면 목록 옆에 붙는다
  const [editing, setEditing] = useState<{ draft: TodoDraft; from: "grid" | "list" } | null>(null)
  const [draggingId, setDraggingId] = useState<string | null>(null)

  const shown = todos.filter((todo) => todo.date === date)
  const mine = shown.filter((todo) => todo.memberId === meId)
  const isToday = date === today

  const update = (id: string, patch: Partial<Todo>) =>
    onChange((prev) => prev.map((todo) => (todo.id === id ? { ...todo, ...patch } : todo)))
  const add = (todo: Pick<Todo, "id" | "title" | "time" | "memo">) =>
    onChange((prev) => [...prev, { ...todo, memberId: meId, date }])

  /** 시간을 처음 정할 때 채워 두는 값: 오늘이면 다음 30분부터, 아니면 오전 10시부터 한 시간 */
  const suggestTime = (): TimeRange => {
    const start = isToday ? Math.min(Math.ceil(now / STEP) * STEP, 23 * 60) : 600
    return { start, end: start + 60 }
  }
  const edit = ({ id, title, time, memo = "", isMeeting }: Todo, from: "grid" | "list") =>
    setEditing({ draft: { id, title, time: time ?? suggestTime(), memo, isMeeting }, from })
  const save = ({ id, isNew, title, time, memo }: TodoDraft) => {
    const next = { title: title.trim(), time, memo: memo.trim() }
    if (isNew) add({ id, ...next })
    else update(id, next)
    setEditing(null)
  }

  return (
    <div className="flex min-h-0 flex-1 gap-4">
      <TodayList
        title={isToday ? "오늘 할 일" : `${formatLong(date)} 할 일`}
        todos={mine}
        draggingId={draggingId}
        onAdd={(title) => add({ id: crypto.randomUUID(), title })}
        onToggle={(todo) => update(todo.id, { isDone: !todo.isDone })}
        onEdit={(todo) => edit(todo, "list")}
        onDragStart={setDraggingId}
        onDragEnd={() => setDraggingId(null)}
      />
      <TimeGrid
        parts={parts}
        todos={shown.flatMap((todo) => (todo.time ? [{ ...todo, time: todo.time }] : []))}
        now={isToday ? now : undefined}
        draft={editing?.draft ?? null}
        dragged={mine.find((todo) => todo.id === draggingId)}
        onDraw={(time) =>
          setEditing({ draft: { id: crypto.randomUUID(), isNew: true, title: "", time, memo: "" }, from: "grid" })
        }
        onDropTodo={(todo, time) => {
          update(todo.id, { time })
          setDraggingId(null)
        }}
        onEdit={(todo) => edit(todo, "grid")}
      />
      {editing && (
        <TodoPopover
          draft={editing.draft}
          anchor={() => byId(editing.from === "list" ? ITEM_ID + editing.draft.id : TIME_DRAFT_ID)}
          finalFocus={() =>
            editing.from === "list"
              ? (byId(ITEM_ID + editing.draft.id)?.querySelector("button") ?? null)
              : byId(TIME_BLOCK_ID + editing.draft.id)
          }
          onChange={(draft) => setEditing({ ...editing, draft })}
          onSave={() => save(editing.draft)}
          onDelete={() => {
            onChange((prev) => prev.filter((todo) => todo.id !== editing.draft.id))
            setEditing(null)
          }}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  )
}
