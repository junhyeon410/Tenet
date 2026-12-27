import type { MouseEvent } from "react"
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
  countLabel,
  href,
  isSelected = false,
  onSelect,
}: {
  icon: IconName
  label: string
  count?: number
  /** 숫자가 무엇인지. 화면을 읽어 주는 프로그램용 */
  countLabel?: string
  href?: string
  isSelected?: boolean
  /** 있으면 화면을 새로 불러오지 않고 이것만 한다. 새 탭으로 여는 것은 그대로 된다 */
  onSelect?: () => void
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
      {count ? (
        <>
          {countLabel && <span className="sr-only">{countLabel}</span>}
          <CounterLabel count={count} />
        </>
      ) : null}
    </>
  )
  if (!href)
    return (
      <span {...NOT_READY} role="link" className={cn(className, "cursor-not-allowed")}>
        {content}
      </span>
    )
  const select = (event: MouseEvent) => {
    if (!onSelect || event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    onSelect()
  }
  return (
    <Link href={href} onClick={select} aria-current={isSelected ? "page" : undefined} className={className}>
      {content}
    </Link>
  )
}
