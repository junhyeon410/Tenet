import type { RequestStatus } from "@/lib/request"
import { cn } from "@/lib/utils"

// 노랑은 누군가의 답을 기다리는 단계(요청됨·전달됨), 파랑은 받는 쪽이 하고 있는 단계
const WAITING = "bg-bg-warning-subtle text-text-warning"
const WORKING = "bg-bg-info-subtle text-text-info"
const STATUS = {
  requested: { label: "요청됨", className: WAITING },
  adjusting: { label: "조정 중", className: WAITING },
  accepted: { label: "수락됨", className: WORKING },
  revising: { label: "수정 요청", className: WORKING },
  delivered: { label: "전달됨", className: WAITING },
  confirmed: { label: "완료됨", className: "bg-bg-success-subtle text-text-success" },
  declined: { label: "거절됨", className: "bg-bg-emphasis text-text-primary" },
} satisfies Record<RequestStatus | "adjusting", { label: string; className: string }>

/** Figma "StatusChip". 요청이 지금 어느 단계인지 */
export function StatusChip({ status }: { status: keyof typeof STATUS }) {
  const { label, className } = STATUS[status]
  return <span className={cn("shrink-0 rounded-full px-1.5 py-0.5 text-label-sm-strong", className)}>{label}</span>
}
