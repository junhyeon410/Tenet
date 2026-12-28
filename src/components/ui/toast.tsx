import { useEffect, useState } from "react"
import { Icon } from "@/components/icon"
import { IconButton } from "@/components/ui/icon-button"
import { cn } from "@/lib/utils"

/** 보여주는 시간. 누를 버튼이 있으면 더 길게 둔다. 마우스를 올리거나 포커스가 있으면 사라지지 않는다 */
const DURATION = 4000
const DURATION_WITH_ACTION = 6000
const ICON = { default: "success", info: "info", danger: "alert" } as const

export type ToastContent = {
  /** default는 한 일, info는 안내, danger는 실패 */
  tone?: "default" | "info" | "danger"
  message: string
  action?: { label: string; onSelect: () => void }
}

// Figma "Toast". 본문 아래 가운데에 잠깐 떴다 사라진다. 실패를 알리는 것은 닫을 때까지 남는다
export function Toast({ tone = "default", message, action, className, onClose }: ToastContent & { className?: string; onClose: () => void }) {
  const [isHeld, setIsHeld] = useState(false)
  const isDanger = tone === "danger"
  const duration = action ? DURATION_WITH_ACTION : DURATION

  useEffect(() => {
    if (isHeld || isDanger) return
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
    // onClose는 그릴 때마다 새로 만들어져서, 넣으면 시간이 처음부터 다시 간다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHeld, isDanger, duration])

  return (
    <div
      role={isDanger ? "alert" : "status"}
      onMouseEnter={() => setIsHeld(true)}
      onMouseLeave={() => setIsHeld(false)}
      onFocus={() => setIsHeld(true)}
      onBlur={() => setIsHeld(false)}
      className={cn(
        "absolute bottom-6 left-1/2 z-20 flex h-12 -translate-x-1/2 items-center gap-3 rounded-md bg-bg-emphasis pr-2 pl-4 whitespace-nowrap shadow-floating",
        className
      )}
    >
      <Icon name={ICON[tone]} className={cn(isDanger && "text-icon-danger")} />
      <p className="text-body-md">{message}</p>
      {action && (
        <button
          type="button"
          onClick={action.onSelect}
          className="h-full cursor-pointer text-label-md text-text-brand underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus"
        >
          {action.label}
        </button>
      )}
      <IconButton icon="close" label="알림 닫기" size="small" onClick={onClose} />
    </div>
  )
}
