import { BlockFrame, type BlockProps } from "@/components/timeline/block-frame"
import { Icon } from "@/components/icon"
import { partColor } from "@/components/timeline/part-color"
import type { PartColor } from "@/lib/timeline"
import { cn } from "@/lib/utils"

// Figma "TimelineTaskBlock". 진행 중인 업무에만 제목 앞에 반원 아이콘을 붙인다
export function TimelineTaskBlock({ color, ...props }: BlockProps & { color: PartColor }) {
  const { fill, bar, text, outline } = partColor[color]
  return (
    <BlockFrame {...props} barClassName={bar} className={fill}>
      <span className="absolute inset-0 group-hover:bg-bg-pressed" />
      <span
        className={cn(
          "relative flex min-w-0 items-center gap-1",
          props.status === "done" ? "text-text-tertiary" : [text, "group-hover:text-text-primary"]
        )}
      >
        {props.status === "inProgress" && <Icon name="in-progress" className="size-3" />}
        <span className="truncate">{props.title}</span>
      </span>
      {props.isSelected && <span className={cn("absolute inset-0 rounded-[inherit] border", outline)} />}
    </BlockFrame>
  )
}
