import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import type { TaskStatus } from "@/lib/timeline"

const OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "planned", label: "예정" },
  { value: "inProgress", label: "진행 중" },
  { value: "done", label: "완료" },
]

// Figma "TaskStatusControl". 셋 중 하나를 고른다 (키보드 ← →)
export function TaskStatusControl({ value, onChange }: { value: TaskStatus; onChange: (value: TaskStatus) => void }) {
  return (
    <RadioGroup
      aria-label="상태"
      value={value}
      onValueChange={(next) => onChange(next as TaskStatus)}
      className="flex h-8 shrink-0 gap-0.5 rounded-md bg-bg-control p-0.5"
    >
      {OPTIONS.map((option) => (
        <Radio.Root
          key={option.value}
          value={option.value}
          aria-label={option.label}
          className="flex flex-1 cursor-pointer items-center justify-center rounded-sm text-label-md text-text-tertiary select-none hover:bg-bg-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-border-focus data-checked:bg-bg-segment-selected data-checked:text-title-sm data-checked:text-text-primary"
        >
          {option.label}
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}
