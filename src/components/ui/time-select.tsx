import { Select } from "@base-ui/react/select"
import { Icon } from "@/components/icon"
import { selectItemClassName, selectPopupClassName } from "@/components/member-select"
import { fieldClassName, fieldFocusClassName } from "@/components/ui/field"
import { formatTime, STEP } from "@/lib/day"
import { cn } from "@/lib/utils"

/** 30분 간격으로 시각을 고른다. from부터 to까지 */
export function TimeSelect({
  id,
  label,
  value,
  from,
  to,
  onChange,
}: {
  id: string
  label: string
  value: number
  from: number
  to: number
  onChange: (minutes: number) => void
}) {
  const options = Array.from({ length: (to - from) / STEP + 1 }, (_, index) => from + index * STEP)
  return (
    <Select.Root value={value} onValueChange={(next) => next !== null && onChange(next)} modal={false}>
      <Select.Trigger
        id={id}
        aria-label={`${label}, ${formatTime(value)}`}
        className={cn(fieldClassName, fieldFocusClassName, "flex h-8 items-center gap-2")}
      >
        <span className="flex-1 truncate text-left">{formatTime(value)}</span>
        <Icon name="chevron-down" className="text-icon-secondary" />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} align="start" sideOffset={4} className="z-20">
          <Select.Popup className={cn(selectPopupClassName, "max-h-72 w-(--anchor-width)")}>
            {options.map((minutes) => (
              <Select.Item key={minutes} value={minutes} className={selectItemClassName}>
                <Select.ItemText>{formatTime(minutes)}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
