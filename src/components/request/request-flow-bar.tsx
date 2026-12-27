import type { RequestStatus } from "@/lib/request"
import { cn } from "@/lib/utils"

const STEPS = ["요청됨", "수락", "전달됨", "확인"]
const STEP_OF: Record<Exclude<RequestStatus, "declined">, number> = {
  requested: 0,
  accepted: 1,
  revising: 1,
  delivered: 2,
  confirmed: 3,
}

// Figma "RequestFlowBar". 지금 단계는 막대가 거기까지 차고 글자가 굵어진다
export function RequestFlowBar({ status }: { status: keyof typeof STEP_OF }) {
  const current = STEP_OF[status]
  return (
    <ol aria-label="진행 단계" className="flex gap-1">
      {STEPS.map((step, index) => (
        <li key={step} aria-current={index === current ? "step" : undefined} className="flex flex-1 flex-col gap-1.5">
          <span className={cn("h-1 rounded-full", index <= current ? "bg-text-primary" : "bg-border-default")} />
          <span
            className={index === current ? "text-label-sm-strong text-text-primary" : "text-label-sm text-text-tertiary"}
          >
            {step}
          </span>
        </li>
      ))}
    </ol>
  )
}
