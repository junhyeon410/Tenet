import Link from "next/link"
import { CounterLabel } from "@/components/counter-label"
import { Icon, type IconName } from "@/components/icon"
import { NOT_READY } from "@/lib/not-ready"
import { cn } from "@/lib/utils"

// Figma "NavItem". href가 없으면 아직 화면이 없는 메뉴
export function NavItem({
  icon,
  label,
  count,
  href,
  isSelected = false,
}: {
  icon: IconName
  label: string
  count?: number
  href?: string
  isSelected?: boolean
}) {
  const className = cn(
    "flex h-10 items-center gap-2 rounded-md pr-2 pl-3 text-label-md focus-visible:outline-2 focus-visible:outline-border-focus",
    isSelected
      ? "bg-bg-selected text-text-primary"
      : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
  )
  const content = (
    <>
      <Icon name={icon} className={isSelected ? "text-icon-primary" : "text-icon-secondary"} />
      <span className="flex-1 truncate">{label}</span>
      {count ? <CounterLabel count={count} /> : null}
    </>
  )
  if (!href)
    return (
      <span {...NOT_READY} role="link" className={cn(className, "cursor-not-allowed")}>
        {content}
      </span>
    )
  return (
    <Link href={href} aria-current={isSelected ? "page" : undefined} className={className}>
      {content}
    </Link>
  )
}
