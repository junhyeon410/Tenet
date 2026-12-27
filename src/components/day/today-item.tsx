import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { formatTimeRange, type Todo } from "@/lib/day"
import { cn } from "@/lib/utils"

/** 목록에서 창을 열 때 창이 붙는 자리 */
export const ITEM_ID = "todo-"

// Figma "TodayItem". 내 칸으로 끌어다 놓거나, 누르면 시간을 정할 수 있다
export function TodayItem({
  todo,
  isDragging,
  onToggle,
  onEdit,
  onDragStart,
  onDragEnd,
}: {
  todo: Todo
  isDragging: boolean
  onToggle: () => void
  onEdit: () => void
  onDragStart: () => void
  onDragEnd: () => void
}) {
  const { id, title, time, note, isDone } = todo
  return (
    <li
      id={ITEM_ID + id}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = "move"
        event.dataTransfer.setData("text/plain", title)
        onDragStart()
      }}
      onDragEnd={onDragEnd}
      className={cn(
        "flex min-h-15 cursor-grab items-center gap-3 rounded-lg bg-bg-muted px-3 py-2",
        isDragging && "opacity-40"
      )}
    >
      {/* 보이는 네모보다 넓게 눌린다 */}
      <label className="relative flex shrink-0 rounded-sm before:absolute before:-inset-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-border-focus">
        <Checkbox aria-label={`${title} 완료`} checked={isDone ?? false} onChange={onToggle} />
      </label>
      <button
        type="button"
        onClick={onEdit}
        className="flex min-w-0 flex-1 cursor-pointer flex-col gap-1 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-border-focus"
      >
        <span className={cn("w-full truncate text-label-md", isDone && "text-text-tertiary line-through")}>{title}</span>
        <span className="w-full truncate text-label-sm text-text-tertiary">
          {time ? formatTimeRange(time) : (note ?? "직접 추가함")}
        </span>
      </button>
      {!time && !isDone && (
        <Button size="small" aria-label={`${title} 시간 정하기`} onClick={onEdit}>
          시간 정하기
        </Button>
      )}
    </li>
  )
}
