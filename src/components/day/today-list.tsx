import { useState } from "react"
import { TodayItem } from "@/components/day/today-item"
import { Icon } from "@/components/icon"
import { TextInput } from "@/components/ui/field"
import { sortTodos, type Todo } from "@/lib/day"

/** 일 화면 왼쪽. 내가 할 일. 시간을 정하지 않은 일은 나에게만 보인다 */
export function TodayList({
  title,
  todos,
  draggingId,
  onAdd,
  onToggle,
  onEdit,
  onDragStart,
  onDragEnd,
}: {
  title: string
  todos: Todo[]
  draggingId: string | null
  onAdd: (title: string) => void
  onToggle: (todo: Todo) => void
  onEdit: (todo: Todo) => void
  onDragStart: (id: string) => void
  onDragEnd: () => void
}) {
  return (
    <section aria-label={title} className="flex w-75 shrink-0 flex-col gap-2 overflow-y-auto pb-24">
      <h2 className="flex shrink-0 items-center gap-1.5 text-title-sm">
        {title}
        <span className="text-label-md text-text-tertiary">{todos.length}</span>
      </h2>
      <ul className="flex flex-col gap-2 empty:hidden">
        {sortTodos(todos).map((todo) => (
          <TodayItem
            key={todo.id}
            todo={todo}
            isDragging={todo.id === draggingId}
            onToggle={() => onToggle(todo)}
            onEdit={() => onEdit(todo)}
            // 끌기 시작한 순간 화면을 바꾸면 크롬이 끌기를 취소할 때가 있어 한 박자 늦춘다
            onDragStart={() => setTimeout(() => onDragStart(todo.id))}
            onDragEnd={onDragEnd}
          />
        ))}
      </ul>
      <AddItem onAdd={onAdd} />
    </section>
  )
}

/** [직접 추가]를 누르면 그 자리가 입력칸이 된다. Enter로 넣고 이어서 쓸 수 있다 */
function AddItem({ onAdd }: { onAdd: (title: string) => void }) {
  const [isAdding, setIsAdding] = useState(false)
  const [title, setTitle] = useState("")
  const add = () => {
    if (title.trim()) onAdd(title.trim())
    setTitle("")
  }

  if (!isAdding)
    return (
      <button
        type="button"
        onClick={() => setIsAdding(true)}
        className="flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border-default text-label-md text-text-secondary hover:bg-bg-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus active:bg-bg-pressed"
      >
        <Icon name="plus" />
        직접 추가
      </button>
    )
  return (
    <form
      className="shrink-0"
      onSubmit={(event) => {
        event.preventDefault()
        if (title.trim()) add()
        else setIsAdding(false)
      }}
    >
      <TextInput
        autoFocus
        aria-label="할 일"
        placeholder="할 일"
        autoComplete="off"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return
          event.preventDefault()
          setTitle("")
          setIsAdding(false)
        }}
        // 다른 곳을 눌러도 쓰던 것은 넣는다
        onBlur={() => {
          add()
          setIsAdding(false)
        }}
        className="h-11 rounded-lg focus-visible:-outline-offset-2"
      />
    </form>
  )
}
