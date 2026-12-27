"use client"

import { useEffect, useState } from "react"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"

type ButtonProps = Pick<React.ComponentProps<typeof Button>, "variant" | "size" | "className">

/** 누르면 복사하고 2초 동안 "복사했어요"로 바뀐다. 복사가 막힌 브라우저에서는 onFail로 알린다 */
export function CopyButton({
  label,
  text,
  onFail,
  ...props
}: ButtonProps & { label: string; text: () => string; onFail: () => void }) {
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return
    const timer = setTimeout(() => setIsCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [isCopied])

  return (
    <Button
      {...props}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text())
          setIsCopied(true)
        } catch {
          onFail()
        }
      }}
    >
      {isCopied && <Icon name="check" />}
      <span aria-live="polite">{isCopied ? "복사했어요" : label}</span>
    </Button>
  )
}
