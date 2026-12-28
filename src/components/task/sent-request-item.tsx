import { StatusChip } from "@/components/request/status-chip"
import { formatShort } from "@/lib/date"
import { receiverLabel, type TeamRequest } from "@/lib/request"
import type { Part } from "@/lib/timeline"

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
  return (
    <button
      type="button"
      onClick={onOpen}
      autoFocus={autoFocus}
      className="flex min-h-16 w-full cursor-pointer items-center gap-3 rounded-md border border-border-default bg-bg-control px-4 py-3 text-left hover:bg-bg-control-hover focus-visible:outline-2 focus-visible:outline-border-focus active:bg-bg-control-pressed"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-label-md text-text-primary">{request.title}</span>
        <span className="truncate text-label-sm text-text-tertiary">{receiverLabel(parts, request)}</span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-0.5">
        <StatusChip status={request.proposal ? "adjusting" : request.status} />
        <span className="text-label-sm text-text-tertiary">
          {request.due ? <><span className="sr-only">마감 </span>{formatShort(request.due)}</> : "마감일 미정"}
        </span>
      </span>
    </button>
  )
}
