import { useRef, type ReactNode } from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { IconButton } from "@/components/ui/icon-button"

// Figma "Dialog". 열려 있는 동안 뒤 화면은 누를 수 없고, Esc나 바깥을 누르면 닫힌다
export function Dialog({
  title,
  description,
  footer,
  finalFocus,
  onClose,
  children,
}: {
  title: string
  description: string
  footer: ReactNode
  /** 닫은 뒤 포커스를 둘 곳 */
  finalFocus?: () => HTMLElement | null
  onClose: () => void
  children: ReactNode
}) {
  const body = useRef<HTMLDivElement>(null)
  return (
    <DialogPrimitive.Root open onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-20 bg-bg-overlay" />
        <DialogPrimitive.Popup
          // 열리면 [닫기]가 아니라 첫 입력칸부터 시작한다
          initialFocus={() => body.current?.querySelector<HTMLElement>("input, textarea") ?? true}
          finalFocus={finalFocus}
          className="fixed top-1/2 left-1/2 z-20 flex max-h-[calc(100vh-2rem)] w-120 -translate-1/2 flex-col rounded-xl border border-border-subtle bg-bg-elevated shadow-modal outline-none"
        >
          <header className="flex shrink-0 items-start gap-2 p-4 pl-6">
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <DialogPrimitive.Title className="text-title-lg">{title}</DialogPrimitive.Title>
              <DialogPrimitive.Description className="truncate text-body-md text-text-secondary">
                {description}
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close render={<IconButton icon="close" label="닫기" />} />
          </header>
          <div ref={body} className="flex min-h-0 flex-col gap-6 overflow-y-auto px-6 py-2">{children}</div>
          <footer className="flex shrink-0 justify-end gap-2 px-6 py-4">{footer}</footer>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
