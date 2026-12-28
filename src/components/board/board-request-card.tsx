import { useRef } from "react"
import { MemberAvatar } from "@/components/member-avatar"
import { partColor } from "@/components/timeline/part-color"
import { UrgentChip } from "@/components/ui/urgent-chip"
import { diffDays, formatShort } from "@/lib/date"
import { findMember, isOverdue, waitingFor, type TeamRequest } from "@/lib/request"
import type { Part } from "@/lib/timeline"
import { cn } from "@/lib/utils"

const WAITING = {
  requested: "수락 여부를",
  accepted: "전달을",
  revising: "수정한 것을",
  delivered: "확인을",
}

function PartChip({ part }: { part: Part }) {
  const color = partColor[part.color]
  return <span className={cn("rounded-full px-2 py-0.5", color.fill, color.text)}>{part.name}</span>
}

/** Figma "BoardRequestCard". 이름은 지금 답해야 하는 사람이다. 누르면 요청 상세가 열린다 */
export function BoardRequestCard({
  request,
  parts,
  today,
  isSelected,
  isDragging,
  canDrag,
  onSelect,
  onDragStart,
  onDragBlocked,
  onDragEnd,
}: {
  request: TeamRequest
  parts: Part[]
  today: string
  isSelected: boolean
  isDragging: boolean
  canDrag: boolean
  onSelect: () => void
  onDragStart: () => void
  /** 옮길 수 없는 카드를 끌려고 했을 때 */
  onDragBlocked: () => void
  onDragEnd: () => void
}) {
  // 막힌 카드를 끌다 놓은 것이 누른 것으로 처리되어 상세가 열리지 않게 한다
  const wasBlocked = useRef(false)
  const { title, status, proposal, due } = request
  const from = findMember(parts, request.fromId)?.part
  const to = parts.find((part) => part.id === request.toPartId)
  const person = findMember(parts, waitingFor(request))?.member.name
  const isDone = status === "confirmed"
  const isLate = isOverdue(request, today)

  const note = proposal
    ? `${findMember(parts, proposal.byId)?.member.name ?? "나간 팀원"} 님이 ${formatShort(proposal.due)}로 조정 제안`
    : status === "revising"
      ? "수정 요청 받음"
      : null
  const dueText = [
    due ? formatShort(due) : "마감일 미정",
    due && isLate ? `${diffDays(due, today)}일 지남` : !isDone && due === today ? "오늘" : null,
  ]
    .filter(Boolean)
    .join(" · ")
  const waiting =
    status === "confirmed" || status === "declined"
      ? null
      : `${person ? `${person} 님` : `${to?.name} 파트`}의 ${proposal ? "답을" : WAITING[status]} 기다리는 중`

  return (
    // 버튼 태그는 브라우저에 따라 끌리지 않아서 div로 만들고 버튼처럼 움직이게 한다
    <div
      id={`card-${request.id}`}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={[request.isUrgent && "긴급", `${title}, ${from?.name}에서 ${to?.name} 파트로 보낸 요청`, note, waiting, due ? `마감 ${dueText}` : dueText]
        .filter(Boolean)
        .join(", ")}
      title={waiting ?? undefined}
      // 옮길 수 없는 카드도 끌기를 받아야 이유를 알려줄 수 있다
      draggable
      onPointerDown={() => {
        wasBlocked.current = false
      }}
      onClick={() => {
        if (!wasBlocked.current) onSelect()
      }}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return
        event.preventDefault()
        onSelect()
      }}
      onDragStart={(event) => {
        if (!canDrag) {
          event.preventDefault()
          wasBlocked.current = true
          onDragBlocked()
          return
        }
        event.dataTransfer.effectAllowed = "move"
        event.dataTransfer.setData("text/plain", title)
        onDragStart()
      }}
      onDragEnd={onDragEnd}
      className={cn(
        "shrink-0 rounded-lg border bg-bg-muted select-none hover:bg-bg-elevated focus-visible:outline-2 focus-visible:outline-border-focus",
        canDrag ? "cursor-grab" : "cursor-pointer",
        isSelected ? "border-text-primary" : "border-border-default",
        isDragging && "opacity-40"
      )}
    >
      <div className="flex flex-col gap-2 p-3">
        <div className={cn("flex items-center gap-1 text-label-sm text-text-tertiary", isDone && "opacity-60")}>
          {from && <PartChip part={from} />}→{to && <PartChip part={to} />}
          {request.isUrgent && (
            <span className="ml-auto">
              <UrgentChip />
            </span>
          )}
        </div>
        <div className="flex flex-col gap-0.5">
          <p className={cn("line-clamp-2 text-label-md wrap-anywhere", isDone && "text-text-secondary")}>{title}</p>
          {note && <p className="truncate text-label-sm text-text-tertiary">{note}</p>}
        </div>
      </div>
      <div className="flex h-10 items-center gap-1.5 border-t px-3 text-label-sm text-text-secondary">
        {person ? (
          <>
            <MemberAvatar name={person} />
            <span className="flex-1 truncate">{person}</span>
          </>
        ) : (
          <span className="flex-1 text-text-tertiary">담당자 미정</span>
        )}
        <span className={cn(isLate && "text-text-warning")}>{dueText}</span>
      </div>
    </div>
  )
}
