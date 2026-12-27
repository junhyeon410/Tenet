import type { ReactNode } from "react"
import { Icon } from "@/components/icon"
import { fieldClassName } from "@/components/ui/field"
import { formatWithWeekday } from "@/lib/date"
import { cn } from "@/lib/utils"

type DateInputProps = {
  id?: string
  label?: string
  value: string
  min?: string
  /** 비워 둘 수 있는 날짜에만. 비었을 때 보이는 글자 */
  placeholder?: string
  isDisabled?: boolean
  onChange: (value: string) => void
}

// 보이는 글자는 우리 모양으로 그리고, 그 위에 투명한 브라우저 날짜 입력을 덮는다. 누르면 브라우저 달력이 열린다
export function DateInput({ id, label, value, min, placeholder, isDisabled, onChange, className, children }: DateInputProps & { className?: string; children?: ReactNode }) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-border-focus",
        className
      )}
    >
      <span aria-hidden="true" className="contents">
        {children ?? formatWithWeekday(value)}
      </span>
      <input
        id={id}
        type="date"
        aria-label={label}
        value={value}
        min={min}
        disabled={isDisabled}
        onChange={({ target }) => {
          if (target.value ? !min || target.value >= min : placeholder) onChange(target.value)
        }}
        onClick={(event) => event.currentTarget.showPicker()}
        className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
      />
    </span>
  )
}

// Figma "DateField"
export function DateField(props: DateInputProps) {
  return (
    <DateInput {...props} 
      className={cn(
        fieldClassName,
        "h-8 gap-2 has-focus-visible:outline-offset-1",
        props.isDisabled && "border-transparent bg-bg-disabled text-text-disabled hover:bg-bg-disabled"
      )}
    >
      <Icon name="calendar" className={props.isDisabled ? "text-icon-disabled" : "text-icon-secondary"} />
      <span className={cn("flex-1 truncate", !props.value && !props.isDisabled && "text-text-tertiary")}>
        {props.value ? formatWithWeekday(props.value) : props.placeholder}
      </span>
      <Icon name="chevron-down" className={props.isDisabled ? "text-icon-disabled" : "text-icon-secondary"} />
    </DateInput>
  )
}
