import { Select } from "@base-ui/react/select"
import { Icon } from "@/components/icon"
import { selectItemClassName, selectPopupClassName } from "@/components/member-select"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** 보드 위의 필터 하나. 고르면 버튼 글이 고른 것으로 바뀌고 테두리가 밝아진다. 전체의 값은 "" */
export function FilterSelect({
  label,
  allLabel,
  value,
  options,
  onChange,
}: {
  label: string
  allLabel: string
  value: string
  options: { id: string; label: string }[]
  onChange: (id: string) => void
}) {
  const current = options.find((option) => option.id === value)?.label ?? allLabel
  return (
    <Select.Root value={value} onValueChange={(next) => next !== null && onChange(next)} modal={false}>
      <Select.Trigger
        aria-label={`${label} 필터, ${current}`}
        className={cn(buttonVariants(), "cursor-pointer", value && "border-text-primary")}
      >
        {current}
        <Icon name="chevron-down" className="text-icon-secondary" />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} align="end" sideOffset={4} className="z-20">
          <Select.Popup className={selectPopupClassName}>
            {[{ id: "", label: allLabel }, ...options].map((option) => (
              <Select.Item key={option.id} value={option.id} className={selectItemClassName}>
                <Select.ItemText className="truncate">{option.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
