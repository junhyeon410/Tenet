import type { KeyboardEvent } from "react"
import { cn } from "@/lib/utils"

/** 글자처럼 보이지만 누르면 바로 고칠 수 있는 칸. 다른 곳을 누르면 저장, Esc는 되돌리기 */
export function InlineText({
  label,
  value,
  placeholder,
  isMultiline,
  onSave,
  className,
}: {
  label: string
  value: string
  placeholder?: string
  /** 아니면 Enter로 저장한다 */
  isMultiline?: boolean
  onSave: (value: string) => void
  className?: string
}) {
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // 한글을 조합하는 중에 누른 Enter는 글자를 확정하는 키라 넘긴다
    if (event.nativeEvent.isComposing) return
    if (event.key === "Escape") {
      event.stopPropagation()
      event.currentTarget.value = value
      event.currentTarget.blur()
    }
    if (event.key === "Enter" && !isMultiline) {
      event.preventDefault()
      event.currentTarget.blur()
    }
  }
  return (
    <textarea
      key={value}
      aria-label={label}
      rows={1}
      defaultValue={value}
      placeholder={placeholder}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        const next = event.currentTarget.value.trim()
        if (next !== value) onSave(next)
        event.currentTarget.value = next || value
      }}
      className={cn(
        "block field-sizing-content resize-none rounded-sm text-text-primary placeholder:text-text-tertiary focus-visible:outline-2 focus-visible:outline-border-focus",
        className
      )}
    />
  )
}
