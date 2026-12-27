import { Checkbox } from "@/components/ui/checkbox"
import { DateField } from "@/components/ui/date-input"
import { describeFromToday } from "@/lib/date"
import type { TeamRequest } from "@/lib/request"

export type DueChoice = { due: string; isUrgent: boolean; isUndecided: boolean }

export const isDueReady = ({ due, isUndecided }: DueChoice) => isUndecided || due !== ""

export const toRequestDue = ({ due, isUrgent, isUndecided }: DueChoice): Pick<TeamRequest, "due" | "isUrgent"> => ({
  due: isUndecided ? undefined : due,
  isUrgent: isUrgent || undefined,
})

/** 요청 마감일. 긴급은 오늘로 채우고, 미정은 받는 사람이 정한다. 둘을 같이 고를 수는 없다 */
export function RequestDueField({
  id,
  value,
  initialDue,
  reason,
  today,
  onChange,
}: {
  id: string
  value: DueChoice
  /** 긴급을 끄면 돌아갈 날짜 */
  initialDue: string
  /** 처음 날짜를 그렇게 채운 이유 */
  reason?: string
  today: string
  onChange: (value: DueChoice) => void
}) {
  const { due, isUrgent, isUndecided } = value
  const hint = isUndecided || !due ? null : due === initialDue && reason ? reason : describeFromToday(due, today)
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex items-center gap-4 text-label-md">
        <label htmlFor={id} className="flex-1 text-text-secondary">
          마감일
        </label>
        <Toggle
          label="긴급"
          isChecked={isUrgent}
          onChange={(next) => onChange({ due: next ? today : initialDue, isUrgent: next, isUndecided: false })}
        />
        <Toggle
          label="미정"
          isChecked={isUndecided}
          onChange={(next) => onChange({ due: isUrgent ? initialDue : due, isUrgent: false, isUndecided: next })}
        />
      </div>
      <DateField
        id={id}
        value={isUndecided ? "" : due}
        min={today}
        isDisabled={isUndecided}
        placeholder={isUndecided ? "받는 사람이 정함" : "날짜 선택"}
        onChange={(next) => onChange({ ...value, due: next })}
      />
      {hint && <p className="text-label-sm text-text-tertiary">{hint}</p>}
    </div>
  )
}

function Toggle({ label, isChecked, onChange }: { label: string; isChecked: boolean; onChange: (next: boolean) => void }) {
  return (
    // 보이는 크기보다 위아래로 넓게 눌린다
    <label className="relative flex cursor-pointer items-center gap-2 rounded-sm before:absolute before:-inset-x-1 before:-inset-y-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-border-focus">
      <Checkbox checked={isChecked} onChange={(event) => onChange(event.target.checked)} />
      {label}
    </label>
  )
}
