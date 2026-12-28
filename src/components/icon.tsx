import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

// Tenet 아이콘 (Figma L (5) Asset). 16px 칸에 선으로 그린다. 색은 글자 색처럼 text-icon-*로 바꾼다.
// 쓰는 것만 옮겨 두고, 새 화면에서 필요할 때 더한다.
const paths = {
  more: (
    <>
      <circle cx={4} cy={8} r={0.333} />
      <circle cx={8} cy={8} r={0.333} />
      <circle cx={12} cy={8} r={0.333} />
    </>
  ),
  close: <path d="M4 4l8 8M12 4l-8 8" />,
  alert: (
    <path d="M13.333 8A5.333 5.333 0 1 1 2.667 8a5.333 5.333 0 0 1 10.666 0ZM8 5.333v3M8 10.5h.007" />
  ),
  success: <path d="M13.333 8A5.333 5.333 0 1 1 2.667 8a5.333 5.333 0 0 1 10.666 0ZM5.833 8l1.5 1.5 2.834-2.833" />,
  trash: (
    <path d="M2.667 4.333h10.666M6.333 4.333v-1a1 1 0 0 1 1-1h1.333a1 1 0 0 1 1 1v1M4 4.333l.533 8.067a1.333 1.333 0 0 0 1.334 1.267h4.266a1.333 1.333 0 0 0 1.334-1.267L12 4.333" />
  ),
  // 12px 칸 아이콘(StatusIcon)을 16px 칸으로 옮긴 것
  "in-progress": (
    <>
      <circle cx={8} cy={8} r={4.333} strokeWidth={2} />
      <path d="M8 2.667a5.333 5.333 0 0 1 0 10.666z" fill="currentColor" stroke="none" />
    </>
  ),
  plus: <path d="M8 3.333v9.334M3.333 8h9.334" strokeWidth={1.25} />,
  link: (
    <path d="m6.333 9.667 3.334-3.334M7.333 4.667l1.2-1.2a2.828 2.828 0 0 1 4 4l-1.2 1.2M8.667 11.333l-1.2 1.2a2.828 2.828 0 1 1-4-4l1.2-1.2" />
  ),
  edit: (
    <path d="M9.333 4 12 6.667M3.333 12.667l.4-2.4 7-7a1.414 1.414 0 0 1 2 2l-7 7-2.4.4Z" />
  ),
  external: <path d="M4.667 11.333l6.666-6.666M5.667 4.667h5.666v5.666" />,
  paste: (
    <path d="M6.333 2h3.334c.368 0 .666.298.666.667v1a.667.667 0 0 1-.666.666H6.333a.667.667 0 0 1-.666-.666v-1c0-.369.298-.667.666-.667ZM10.333 3H11c.736 0 1.333.597 1.333 1.333v8c0 .737-.597 1.334-1.333 1.334H5a1.333 1.333 0 0 1-1.333-1.334v-8C3.667 3.597 4.264 3 5 3h.667M8 6.667v4M6.333 9 8 10.667 9.667 9" />
  ),
  calendar: (
    <>
      <path d="M4.333 3.333h7.334c.92 0 1.666.746 1.666 1.667v6.667c0 .92-.746 1.666-1.666 1.666H4.333c-.92 0-1.666-.746-1.666-1.666V5c0-.92.746-1.667 1.666-1.667ZM2.667 6.333h10.666M5.333 2.333v2M10.667 2.333v2" />
      <rect x={8.45} y={8.117} width={2.933} height={2.933} rx={0.64} fill="currentColor" stroke="none" />
    </>
  ),
  clock: (
    <>
      <path d="M13.333 8A5.333 5.333 0 1 1 2.667 8a5.333 5.333 0 0 1 10.666 0ZM8 5v3l2 1.333" />
      <circle cx={8} cy={8} r={1.173} fill="currentColor" stroke="none" />
    </>
  ),
  ask: (
    <>
      <path d="M4.333 3h7.334c.92 0 1.666.746 1.666 1.667v4.666c0 .92-.746 1.667-1.666 1.667h-3l-2 2v-2H4.333c-.92 0-1.666-.746-1.666-1.667V4.667C2.667 3.747 3.413 3 4.333 3Z" />
      <path d="M6.833 5.667A1.167 1.167 0 1 1 8 6.833v.334" />
      <circle cx={8} cy={8.833} r={0.96} fill="currentColor" stroke="none" />
    </>
  ),
  todo: (
    <>
      <path d="m3 4.667 1 1L5.667 4M7.667 4.833H13M3 8l1 1 1.667-1.667M7.667 8.167H13M7.667 11.5h3" />
      <rect x={2.783} y={9.95} width={2.933} height={2.933} rx={0.64} fill="currentColor" stroke="none" />
    </>
  ),
  settings: (
    <>
      <path d="M2.667 4.667h2.166M7.167 4.667h6.166M2.667 8h10.666M2.667 11.333h3.5M8.5 11.333h4.833" />
      <circle cx={6} cy={4.667} r={1.167} />
      <circle cx={10} cy={8} r={1.267} fill="currentColor" stroke="none" />
      <circle cx={7.333} cy={11.333} r={1.167} />
    </>
  ),
  bell: (
    <>
      <path d="M4 10.667V7.333a4 4 0 1 1 8 0v3.334l1 1H3l1-1Z" />
      <circle cx={8} cy={13.5} r={1.333} fill="currentColor" stroke="none" />
    </>
  ),
  check: <path d="M3.667 8.333 6.333 11l6-6" />,
  info: (
    <>
      <circle cx={8} cy={8} r={5.333} />
      <path d="M8 7.667v3M8 5.5h.007" />
    </>
  ),
  filter: <path d="M2.667 4.667h10.666M4.667 8h6.666M6.667 11.333h2.666" />,
  "chevron-left": <path d="M9.333 4.667 6 8l3.333 3.333" />,
  "chevron-right": <path d="M6.667 4.667 10 8l-3.333 3.333" />,
  "chevron-down": <path d="M4.667 6.667 8 10l3.333-3.333" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={0.833}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
    >
      {paths[name]}
    </svg>
  )
}
