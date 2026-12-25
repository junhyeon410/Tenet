import type { ComponentProps } from "react"
import { Icon } from "@/components/icon"
import { cn } from "@/lib/utils"

/** Figma "Chip"을 눌러서 고르는 모양. 고른 것은 색뿐 아니라 체크로도 알린다 */
export function ChipToggle({
  isSelected,
  children,
  ...props
}: Omit<ComponentProps<"button">, "className"> & { isSelected: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      className={cn(
        // 보이는 높이는 32, 누를 수 있는 높이는 40
        "relative inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-3 text-label-md before:absolute before:-inset-1 focus-visible:outline-2 focus-visible:outline-border-focus",
        isSelected
          ? "border-border-field bg-bg-emphasis"
          : "border-border-default text-text-secondary hover:bg-bg-hover active:bg-bg-pressed"
      )}
      {...props}
    >
      {isSelected && <Icon name="check" />}
      {children}
    </button>
  )
}
