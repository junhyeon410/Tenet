import { useEffect, useRef } from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import type { Part } from "@/lib/timeline"

// Figma "Chip" (outline · selected, large). 파트 하나를 고른다 (키보드 ← →)
export function PartChipSelect({
  labelledBy,
  parts,
  value,
  autoFocus = true,
  onChange,
}: {
  labelledBy: string
  parts: Part[]
  value: string
  autoFocus?: boolean
  onChange: (partId: string) => void
}) {
  // 패널이 열리면 첫 번째 칩부터 시작한다. 칩 순서가 정해진 뒤에 옮겨야 ← →가 바로 먹는다
  const firstChip = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!autoFocus) return
    const frame = requestAnimationFrame(() => firstChip.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [autoFocus])

  return (
    <RadioGroup
      aria-labelledby={labelledBy}
      value={value}
      onValueChange={(next) => onChange(next as string)}
      className="flex flex-wrap gap-2"
    >
      {parts.map((part, index) => (
        <Radio.Root
          key={part.id}
          value={part.id}
          aria-label={part.name}
          ref={index === 0 ? firstChip : undefined}
          className="flex h-8 cursor-pointer items-center rounded-full border border-border-field px-3 text-label-md text-text-secondary select-none hover:bg-bg-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-focus data-checked:border-border-brand data-checked:bg-bg-selected data-checked:text-text-primary"
        >
          {part.name}
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}
