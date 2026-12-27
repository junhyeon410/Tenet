import { blockPosition } from "@/components/timeline/block-frame"
import type { Placement } from "@/lib/timeline"

/** 월에서 세운 계획이 주에 내려온 막대. 스프린트와 파트 계획이 같이 쓰고, 파트 색을 넣지 않는다 (12/28 준현) */
export function TimelinePlanBar({ placement, children }: { placement: Placement; children: React.ReactNode }) {
  return (
    <p
      style={blockPosition(placement)}
      className="absolute inset-y-0 flex items-center rounded-sm bg-bg-control px-2 text-label-sm"
    >
      <span className="truncate">{children}</span>
    </p>
  )
}
