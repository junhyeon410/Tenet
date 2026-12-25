import type { ReactNode } from "react"
import { IconButton } from "@/components/ui/icon-button"

// Figma "SidePanel". 화면 끝에서 8px 떠 있다. 본문은 옆에서 좁아지고, 본문 오른쪽 여백과 8px 겹친다.
// 창 폭이 1280보다 좁으면 본문이 찌그러져서, 본문을 밀지 않고 그 위에 겹친다 (12/26 준현)
export function SidePanel({
  title,
  actions,
  footer,
  bottom,
  onClose,
  children,
}: {
  title: string
  /** 닫기 왼쪽에 놓는 버튼 */
  actions?: ReactNode
  footer?: ReactNode
  /** 본문이 길어져도 아래에 고정되는 자리 */
  bottom?: ReactNode
  onClose: () => void
  children: ReactNode
}) {
  return (
    <aside
      aria-label={title}
      className="relative my-2 mr-2 -ml-2 flex w-100 max-xl:absolute max-xl:inset-y-0 max-xl:right-0 max-xl:z-10 shrink-0 flex-col overflow-hidden rounded-xl border border-border-default bg-bg-elevated shadow-floating"
    >
      <header className="flex h-14 shrink-0 items-center gap-1 pr-3 pl-6">
        <h2 className="flex-1 text-label-md text-text-secondary">{title}</h2>
        {actions}
        <IconButton icon="close" label="닫기" onClick={onClose} />
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto border-t px-6 pt-5 pb-6">{children}</div>
      {bottom}
      {footer && <footer className="flex shrink-0 justify-end gap-2 border-t px-6 py-3">{footer}</footer>}
    </aside>
  )
}
