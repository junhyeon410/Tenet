import { cn } from "@/lib/utils"

// Figma "CounterLabel". primary(주황)는 내가 처리해야 하는 것에만 쓴다
export function CounterLabel({
  count,
  variant = "neutral",
  className,
}: {
  count: number
  variant?: "neutral" | "primary"
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 text-label-sm-strong",
        variant === "primary"
          ? "bg-bg-brand text-text-on-brand"
          : "bg-bg-emphasis text-text-primary",
        className
      )}
    >
      {count}
    </span>
  )
}
