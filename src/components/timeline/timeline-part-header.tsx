import { partColor } from "@/components/timeline/part-color"
import { TimelineIconButton } from "@/components/timeline/timeline-icon-button"
import type { PartColor } from "@/lib/timeline"
import { cn } from "@/lib/utils"

// Figma "TimelinePartHeader"
export function TimelinePartHeader({
  name,
  color,
  isOpen,
  controls,
  onToggle,
}: {
  name: string
  color: PartColor
  isOpen: boolean
  controls: string
  onToggle: () => void
}) {
  return (
    <div className="flex items-center gap-1">
      <h2 className="flex items-center gap-2 text-title-sm">
        <span className={cn("size-2.5 rounded-[2px]", partColor[color].bar)} />
        {name}
      </h2>
      <TimelineIconButton
        icon={isOpen ? "chevron-down" : "chevron-right"}
        label={`${name} 파트 ${isOpen ? "접기" : "펼치기"}`}
        aria-expanded={isOpen}
        aria-controls={controls}
        onClick={(event) => {
          // 파트 줄 전체도 눌리므로 두 번 바뀌지 않게 한다
          event.stopPropagation()
          onToggle()
        }}
      />
    </div>
  )
}
