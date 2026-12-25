import { BlockFrame, type BlockProps } from "@/components/timeline/block-frame"
import { partColor } from "@/components/timeline/part-color"
import type { PartColor } from "@/lib/timeline"
import { cn } from "@/lib/utils"

// Figma "TimelineTaskBlock"
export function TimelineTaskBlock({ color, ...props }: BlockProps & { color: PartColor }) {
  const { fill, bar, text, outline } = partColor[color]
  return (
    <BlockFrame {...props} barClassName={bar} className={fill}>
      <span className="absolute inset-0 group-hover:bg-bg-pressed" />
      <span
        className={cn(
          "relative truncate",
          props.isDone ? "text-text-tertiary" : [text, "group-hover:text-text-primary"]
        )}
      >
        {props.title}
      </span>
      {props.isSelected && <span className={cn("absolute inset-0 rounded-[inherit] border", outline)} />}
    </BlockFrame>
  )
}
