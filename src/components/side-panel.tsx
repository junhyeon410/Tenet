import type { ReactNode } from "react"
import { IconButton } from "@/components/ui/icon-button"

// Figma "SidePanel". 화면 끝에서 8px 떠 있다. 본문은 옆에서 좁아지고, 본문 오른쪽 여백과 8px 겹친다
export function SidePanel({
  title,
  actions,
  footer,
  onClose,
  children,
}: {
  title: string
  /** 닫기 왼쪽에 놓는 버튼 */
  actions?: ReactNode
  footer?: ReactNode
  onClose: () => void
  children: ReactNode
}) {
  return (
    <aside
      aria-label={title}
      className="relative my-2 mr-2 -ml-2 flex w-100 shrink-0 flex-col overflow-hidden rounded-xl border border-border-default bg-bg-elevated shadow-floating"
    >
      <header className="flex h-14 shrink-0 items-center gap-1 pr-3 pl-6">
        <h2 className="flex-1 text-label-md text-text-secondary">{title}</h2>
        {actions}
        <IconButton icon="close" label="닫기" onClick={onClose} />
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto border-t px-6 pt-4 pb-6">{children}</div>
      {footer && <footer className="flex shrink-0 justify-end gap-2 border-t px-6 py-3">{footer}</footer>}
    </aside>
  )
}
