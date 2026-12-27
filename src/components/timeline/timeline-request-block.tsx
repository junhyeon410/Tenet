import { BlockFrame, type BlockProps } from "@/components/timeline/block-frame"
import { cn } from "@/lib/utils"

// Figma "TimelineRequestBlock". 받은 요청은 테두리와 [요청] 칩으로 업무와 구분한다
export function TimelineRequestBlock(props: BlockProps) {
  const { title, status, isSelected } = props
  const isDone = status === "done"
  return (
    <BlockFrame {...props} barClassName="bg-border-field" className="bg-bg-elevated">
      <span
        className={cn(
          "absolute inset-0 rounded-[inherit] border group-hover:bg-bg-hover",
          isSelected ? "border-text-primary" : isDone ? "border-border-default" : "border-border-field"
        )}
      />
      <span
        className={cn(
          "relative shrink-0 rounded-full bg-bg-emphasis px-1.5 py-0.5 text-label-sm",
          isDone ? "text-text-secondary" : "text-text-primary"
        )}
      >
        요청
      </span>
      <span className={cn("relative truncate", isDone ? "text-text-tertiary" : "text-text-primary")}>
        {title}
      </span>
    </BlockFrame>
  )
}
