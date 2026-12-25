import { formatShort } from "@/lib/date"
import { NOT_READY } from "@/lib/not-ready"
import type { SentRequest } from "@/lib/timeline"
import { cn } from "@/lib/utils"

const STATUS: Record<SentRequest["status"], { label: string; className: string }> = {
  requested: { label: "요청됨", className: "bg-bg-warning-subtle text-text-warning" },
  adjusting: { label: "조정 중", className: "bg-bg-warning-subtle text-text-warning" },
  accepted: { label: "수락됨", className: "bg-bg-info-subtle text-text-info" },
  delivered: { label: "전달됨", className: "bg-bg-info-subtle text-text-info" },
}

// Figma "SentRequestItem". 누르면 요청 상세로 바뀌어야 하는데, 요청 상세 화면이 아직 없다
export function SentRequestItem({ request }: { request: SentRequest }) {
  const status = STATUS[request.status]
  return (
    <button
      type="button"
      {...NOT_READY}
      className="flex min-h-16 w-full cursor-not-allowed items-center gap-3 rounded-md border border-border-default bg-bg-control px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-border-focus"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-label-md text-text-primary">{request.title}</span>
        <span className="truncate text-label-sm text-text-tertiary">
          {request.to} · {formatShort(request.due)} 마감
        </span>
      </span>
      <span className={cn("shrink-0 rounded-full px-1.5 py-0.5 text-label-sm-strong", status.className)}>
        {status.label}
      </span>
    </button>
  )
}
