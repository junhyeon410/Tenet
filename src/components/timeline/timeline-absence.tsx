import { useId } from "react"
import { blockPosition } from "@/components/timeline/block-frame"
import type { Placement } from "@/lib/timeline"

// Figma "TimelineAbsence". 누를 수 없고, 빗금과 글자로 업무와 구분한다
export function TimelineAbsence({ reason, placement }: { reason: string; placement: Placement }) {
  const id = useId()
  return (
    <div
      data-block
      style={blockPosition(placement)}
      className="absolute inset-y-0 cursor-default overflow-hidden rounded-sm bg-bg-muted p-1"
    >
      <svg aria-hidden="true" className="absolute inset-0 size-full text-border-default">
        <pattern id={id} width={12} height={12} patternUnits="userSpaceOnUse">
          <path d="M-1 13 13-1M-1 1 1-1M11 13l2-2" stroke="currentColor" fill="none" />
        </pattern>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
      <span className="relative inline-block max-w-full truncate rounded-sm bg-bg-muted px-1 py-0.5 text-label-sm text-text-secondary">
        부재 · {reason}
      </span>
    </div>
  )
}
