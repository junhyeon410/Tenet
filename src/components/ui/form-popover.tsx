import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { Popover } from "@base-ui/react/popover"
import { Button } from "@/components/ui/button"

// Figma "CreatePopover". 칸 바로 옆에 뜨는 작은 창. Enter로 저장하고, Esc나 바깥을 누르면 취소한다
export function FormPopover({
  title,
  isTitleVisible,
  anchor,
  side,
  submitLabel,
  canSubmit,
  extraAction,
  finalFocus,
  onSubmit,
  onClose,
  children,
}: {
  title: string
  /** 아니면 화면을 읽어 주는 프로그램에만 알려 준다 */
  isTitleVisible?: boolean
  /** 옆에 붙을 칸 */
  anchor: () => HTMLElement | null
  side: "bottom" | "right"
  submitLabel: string
  canSubmit: boolean
  /** 왼쪽 아래에 두는 버튼 */
  extraAction?: ReactNode
  /** 닫은 뒤 포커스를 둘 곳 */
  finalFocus?: () => HTMLElement | null
  onSubmit: () => void
  onClose: () => void
  children: ReactNode
}) {
  // Popover가 포커스를 돌려줄 때는 새로 만든 칸이 아직 화면에 없어서, 닫힌 다음에 직접 옮긴다
  const latestFinalFocus = useRef(finalFocus)
  useEffect(() => {
    latestFinalFocus.current = finalFocus
  })
  useEffect(() => () => latestFinalFocus.current?.()?.focus({ preventScroll: true }), [])

  // 처음 뜬 자리에 그대로 둔다. 제목을 쓰면 점선 칸이 블록으로 바뀌고 날짜를 고치면 칸이 움직이는데, 창까지 따라 움직이면 쓰기 어렵다
  const [fixedAnchor] = useState(() => {
    let rect: DOMRect | undefined
    return { getBoundingClientRect: () => (rect ??= anchor()?.getBoundingClientRect()) ?? new DOMRect() }
  })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (canSubmit) onSubmit()
  }
  return (
    <Popover.Root open modal onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Popover.Portal>
        <Popover.Positioner anchor={fixedAnchor} side={side} align="start" sideOffset={8} collisionPadding={8} className="z-20">
          <Popover.Popup
            finalFocus={!finalFocus}
            className="w-90 rounded-xl border border-border-default bg-bg-elevated p-4 shadow-floating outline-none"
          >
            <form noValidate onSubmit={submit} className="flex flex-col gap-4">
              <Popover.Title className={isTitleVisible ? "text-title-sm" : "sr-only"}>{title}</Popover.Title>
              {children}
              <div className="flex justify-end gap-2">
                {extraAction}
                <Popover.Close render={<Button>취소</Button>} />
                <Button type="submit" variant="primary" disabled={!canSubmit}>
                  {submitLabel}
                </Button>
              </div>
            </form>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
