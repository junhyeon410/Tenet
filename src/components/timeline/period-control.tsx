import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { PERIODS, type Period } from "@/lib/timeline"

// Figma "PeriodControl". 본문 아래 가운데에 떠 있다 (키보드 ← →)
export function PeriodControl({ value, onChange }: { value: Period; onChange: (value: Period) => void }) {
  return (
    <RadioGroup
      aria-label="보는 기간"
      value={value}
      onValueChange={(next) => onChange(next as Period)}
      className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-1 rounded-xl border border-border-default bg-bg-elevated p-1 shadow-floating"
    >
      {PERIODS.map(({ id, label }) => (
        <Radio.Root
          key={id}
          value={id}
          aria-label={label}
          className="flex h-11 w-16 cursor-pointer items-center justify-center rounded-lg text-label-lg text-text-secondary select-none hover:bg-bg-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-border-focus data-checked:bg-bg-segment-selected data-checked:text-text-primary"
        >
          {label}
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}
