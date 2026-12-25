import type { ComponentProps } from "react"
import { Icon, type IconName } from "@/components/icon"

// Figma "TimelineIconButton" (24px)
export function TimelineIconButton({
  icon,
  label,
  ...props
}: Omit<ComponentProps<"button">, "children" | "className"> & { icon: IconName; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-6 shrink-0 items-center justify-center rounded-sm text-icon-secondary hover:bg-bg-hover focus-visible:outline-2 focus-visible:outline-border-focus active:bg-bg-pressed"
      {...props}
    >
      <Icon name={icon} />
    </button>
  )
}
