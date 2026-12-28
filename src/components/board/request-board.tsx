import { useRef, useState } from "react"
import { BoardRequestCard } from "@/components/board/board-request-card"
import { BOARD_STAGES, compareCards, stageOf, type BoardMove, type BoardStage, type TeamRequest } from "@/lib/request"
import type { Part } from "@/lib/timeline"
import { cn } from "@/lib/utils"

/**
 * S-11 보드의 요청 열. 카드는 모두 끌 수 있고, 지금 내가 처리할 수 있는 열에만 놓인다.
 * 같은 일을 카드를 눌러 요청 상세의 버튼으로도 할 수 있어서, 끌지 않아도 모두 할 수 있다
 */
export function RequestBoard({
  requests,
  hasAnyRequest,
  parts,
  today,
  selectedId,
  movesOf,
  onSelect,
  onMove,
  onMoveBlocked,
}: {
  requests: TeamRequest[]
  /** 필터와 상관없이 팀에 요청이 하나라도 있는지 */
  hasAnyRequest: boolean
  parts: Part[]
  today: string
  selectedId: string | null
  movesOf: (request: TeamRequest) => Partial<Record<BoardStage, BoardMove>>
  onSelect: (id: string) => void
  onMove: (request: TeamRequest, move: BoardMove) => void
  /** 내가 옮길 수 없는 카드를 다른 열에 놓으려고 했을 때 */
  onMoveBlocked: (request: TeamRequest) => void
}) {
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [overStage, setOverStage] = useState<BoardStage | null>(null)
  // 놓을 수 없는 열에서는 drop이 오지 않아서, 마지막으로 지나간 열을 기억해 둔다
  const lastStage = useRef<BoardStage | null>(null)

  const dragging = requests.find((request) => request.id === draggingId)
  const moves = dragging ? movesOf(dragging) : {}
  const endDrag = () => {
    setDraggingId(null)
    setOverStage(null)
  }

  if (!hasAnyRequest)
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-1">
        <p className="text-title-sm">주고받는 요청이 없어요</p>
        <p className="text-body-md text-text-tertiary">[추가]로 요청을 보내면 여기에 모여요</p>
      </div>
    )

  return (
    <div className="-mx-6 min-h-0 flex-1 overflow-auto px-6">
      <div className="grid min-h-full min-w-max grid-cols-[repeat(4,minmax(--spacing(65),1fr))] gap-3">
        {BOARD_STAGES.map(({ id, title }) => {
          const cards = requests
            .filter((request) => stageOf(request) === id)
            .sort(compareCards)
          const move = moves[id]
          const isOver = move !== undefined && overStage === id
          const isBlocked = dragging !== undefined && !move && stageOf(dragging) !== id
          return (
            <section
              key={id}
              aria-label={`${title} ${cards.length}건`}
              onDragOver={(event) => {
                lastStage.current = id
                if (!move) return
                event.preventDefault()
                event.dataTransfer.dropEffect = "move"
                setOverStage(id)
              }}
              onDragLeave={(event) => {
                // 열 안의 카드 위로 옮겨 간 것은 나간 것이 아니다
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOverStage(null)
              }}
              onDrop={(event) => {
                if (!move || !dragging) return
                event.preventDefault()
                lastStage.current = null
                endDrag()
                onMove(dragging, move)
              }}
              className={cn("flex min-w-0 flex-col pb-6", isBlocked && "opacity-40")}
            >
              {/* 스크롤해도 열 이름은 위에 남는다 */}
              <div className="sticky top-0 z-10 bg-bg-canvas pt-3">
                <h2
                  className={cn(
                    "flex h-9 items-center gap-1.5 rounded-lg px-3 text-title-sm",
                    isOver ? "bg-bg-emphasis" : "bg-bg-elevated"
                  )}
                >
                  {title}
                  <span className={cn("text-label-md", isOver ? "text-text-secondary" : "text-text-tertiary")}>
                    {cards.length}
                  </span>
                  {move && (
                    <span
                      className={cn(
                        "flex-1 truncate text-right text-label-sm",
                        isOver ? "text-text-primary" : "text-text-secondary"
                      )}
                    >
                      놓으면 {move.label}
                    </span>
                  )}
                </h2>
              </div>
              <div className="relative isolate flex flex-1 flex-col gap-2 pt-2">
                {/* 집으면 놓을 수 있는 열에 점선이 생기고, 그 위로 가져가면 안이 밝아진다 */}
                {move && (
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute -inset-x-1 top-1 -bottom-1 -z-10 rounded-xl border border-border-field",
                      isOver ? "bg-bg-selected" : "border-dashed"
                    )}
                  />
                )}
                {cards.map((request) => (
                  <BoardRequestCard
                    key={request.id}
                    request={request}
                    parts={parts}
                    today={today}
                    isSelected={request.id === selectedId}
                    isDragging={request.id === draggingId}
                    onSelect={() => onSelect(request.id)}
                    // 끌기 시작한 순간 화면을 바꾸면 크롬이 끌기를 취소할 때가 있어 한 박자 늦춘다
                    onDragStart={() => {
                      lastStage.current = null
                      setTimeout(() => setDraggingId(request.id))
                    }}
                    onDragEnd={() => {
                      endDrag()
                      const triedToMove = lastStage.current !== null && lastStage.current !== stageOf(request)
                      if (triedToMove && Object.keys(movesOf(request)).length === 0) onMoveBlocked(request)
                    }}
                  />
                ))}
                {cards.length === 0 && <p className="px-3 py-1 text-label-sm text-text-tertiary">없음</p>}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
