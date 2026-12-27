import type { ReactElement } from "react"
import { Menu } from "@base-ui/react/menu"
import { Icon, type IconName } from "@/components/icon"
import { cn } from "@/lib/utils"

// Figma "ActionMenu". trigger를 누르면 아래에 할 일 목록이 뜬다
export function ActionMenu({
  trigger,
  items,
  className,
}: {
  trigger: ReactElement
  items: { label: string; icon?: IconName; isDanger?: boolean; onSelect: () => void }[]
  className?: string
}) {
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger render={trigger} />
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={4} className="z-20">
          <Menu.Popup className={cn("w-60 rounded-lg border border-border-subtle bg-bg-elevated p-1 shadow-floating outline-none", className)}>
            {items.map(({ label, icon, isDanger, onSelect }) => (
              <Menu.Item
                key={label}
                onClick={onSelect}
                className={cn(
                  "flex h-8 cursor-default items-center gap-2 rounded-md px-2 text-label-md outline-none select-none data-highlighted:bg-bg-hover",
                  isDanger ? "text-text-danger" : "text-text-primary"
                )}
              >
                {icon && <Icon name={icon} className={isDanger ? "text-icon-danger" : "text-icon-secondary"} />}
                {label}
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
