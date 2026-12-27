import type { ReactNode } from "react"
import type { Placement, TaskStatus } from "@/lib/timeline"
import { cn } from "@/lib/utils"

// 블록과 날짜 선 사이 3px (Figma). 다른 주로 이어지는 쪽은 카드 끝까지 붙인다
const GAP = 3

export function blockPosition({ left, right, startsBefore, endsAfter }: Placement) {
  return {
    left: startsBefore ? 0 : `calc(${left}% + ${GAP}px)`,
    right: endsAfter ? 0 : `calc(${right}% + ${GAP}px)`,
  }
}

export type BlockProps = {
  title: string
  /** 화면을 읽어 주는 프로그램용 설명 (종류, 담당자, 기간, 상태) */
  description: string
  status?: TaskStatus
  isSelected?: boolean
  placement: Placement
  onSelect: () => void
}

/** 업무 블록의 틀: 자리, 왼쪽 막대, 완료 표시, 포커스 */
export function BlockFrame({
  title,
  description,
  status,
  isSelected,
  placement,
  onSelect,
  barClassName,
  className,
  children,
}: BlockProps & { barClassName: string; className: string; children: ReactNode }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={`${title}, ${description}`}
      aria-pressed={isSelected}
      onClick={onSelect}
      style={blockPosition(placement)}
      className={cn(
        "group absolute inset-y-0 flex cursor-pointer items-center gap-2 overflow-hidden rounded-sm pr-1 text-left text-label-md focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-border-focus",
        placement.startsBefore && "rounded-l-none",
        placement.endsAfter && "rounded-r-none",
        className
      )}
    >
      <span className={cn("h-full w-[3px] shrink-0", placement.startsBefore && "invisible", barClassName)} />
      {status === "done" && <span className="absolute inset-0 bg-bg-canvas opacity-50" />}
      {children}
    </button>
  )
}
