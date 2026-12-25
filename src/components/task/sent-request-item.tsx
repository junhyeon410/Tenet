import { formatShort } from "@/lib/date"
import { receiverLabel, type RequestStatus, type TeamRequest } from "@/lib/request"
import type { Part } from "@/lib/timeline"
import { cn } from "@/lib/utils"

// 노랑은 누군가의 답을 기다리는 상태(요청됨·조정 중·전달됨), 파랑은 받는 쪽이 하고 있는 상태
const WAITING = "bg-bg-warning-subtle text-text-warning"
const WORKING = "bg-bg-info-subtle text-text-info"
const STATUS: Record<RequestStatus | "adjusting", { label: string; className: string }> = {
  requested: { label: "요청됨", className: WAITING },
  adjusting: { label: "조정 중", className: WAITING },
  accepted: { label: "수락", className: WORKING },
  inProgress: { label: "진행 중", className: WORKING },
  revising: { label: "수정 요청", className: WORKING },
  delivered: { label: "전달됨", className: WAITING },
  confirmed: { label: "확인 완료", className: "bg-bg-success-subtle text-text-success" },
  declined: { label: "거절됨", className: "bg-bg-emphasis text-text-primary" },
}

// Figma "SentRequestItem". 누르면 요청 상세로 바뀐다
export function SentRequestItem({
  request,
  parts,
  onOpen,
  autoFocus,
}: {
  request: TeamRequest
  parts: Part[]
  onOpen: () => void
  autoFocus?: boolean
}) {
  const status = STATUS[request.proposal ? "adjusting" : request.status]
  return (
    <button
      type="button"
      onClick={onOpen}
      autoFocus={autoFocus}
      className="flex min-h-16 w-full cursor-pointer items-center gap-3 rounded-md border border-border-default bg-bg-control px-4 py-3 text-left hover:bg-bg-control-hover focus-visible:outline-2 focus-visible:outline-border-focus active:bg-bg-control-pressed"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-label-md text-text-primary">{request.title}</span>
        <span className="truncate text-label-sm text-text-tertiary">
          {receiverLabel(parts, request)} · {formatShort(request.due)} 마감
        </span>
      </span>
      <span className={cn("shrink-0 rounded-full px-1.5 py-0.5 text-label-sm-strong", status.className)}>
        {status.label}
      </span>
    </button>
  )
}
