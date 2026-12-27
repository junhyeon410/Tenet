import type { ComponentProps } from "react"
import { Icon } from "@/components/icon"

/** Figma "Checkbox". 포커스 표시는 감싸는 쪽이 그린다 */
export function Checkbox(props: Omit<ComponentProps<"input">, "type" | "className">) {
  return (
    <span className="relative inline-flex size-4 shrink-0">
      <input
        type="checkbox"
        className="peer absolute inset-0 cursor-pointer appearance-none rounded-sm border border-border-field bg-bg-canvas outline-none checked:border-transparent checked:bg-bg-brand"
        {...props}
      />
      <Icon name="check" className="pointer-events-none relative text-text-on-brand opacity-0 peer-checked:opacity-100" />
    </span>
  )
}
