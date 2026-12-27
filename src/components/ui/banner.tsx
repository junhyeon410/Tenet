import type { ReactNode } from "react"
import { Icon, type IconName } from "@/components/icon"
import { IconButton } from "@/components/ui/icon-button"
import { cn } from "@/lib/utils"

/** Figma "Banner". danger는 나타나는 순간 화면 낭독기가 바로 읽는다 */
export function Banner({
  tone = "danger",
  icon = "alert",
  title,
  description,
  action,
  onDismiss,
}: {
  tone?: "info" | "danger"
  icon?: IconName
  title: string
  description: string
  action?: ReactNode
  onDismiss?: () => void
}) {
  const isDanger = tone === "danger"
  return (
    <div
      role={isDanger ? "alert" : undefined}
      className={cn(
        "flex shrink-0 items-center gap-3 rounded-md border py-3 pr-2 pl-4",
        isDanger ? "border-border-subtle bg-bg-danger-subtle" : "border-border-default bg-bg-muted"
      )}
    >
      <Icon name={icon} className={isDanger ? "text-text-danger" : "text-icon-secondary"} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-label-md text-text-primary">{title}</p>
        <p className="text-body-md text-text-secondary">{description}</p>
      </div>
      {action}
      {onDismiss && <IconButton icon="close" label="안내 닫기" size="small" onClick={onDismiss} />}
    </div>
  )
}
