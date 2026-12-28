import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

// Figma "PropertyRow"
export function PropertyRow({
  label,
  note,
  isEditable,
  children,
}: {
  label: string
  /** 값 아래에 붙는 설명 */
  note?: ReactNode
  /** 누르면 고칠 수 있는 줄만 마우스를 올렸을 때 밝아진다 */
  isEditable?: boolean
  children: ReactNode
}) {
  return (
    <div className={cn("-mx-2 flex gap-3 rounded-md px-2 py-1 text-body-md", isEditable && "hover:bg-bg-hover")}>
      <span className="w-20 shrink-0 self-start text-text-secondary">{label}</span>
      {isEditable ? (
        children
      ) : (
        <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5 wrap-anywhere whitespace-pre-line">
          {children}
          {note && <span className="text-label-sm text-text-tertiary">{note}</span>}
        </div>
      )}
    </div>
  )
}
