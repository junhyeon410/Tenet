import { useId } from "react"
import { Button } from "@/components/ui/button"
import { FormControl, Textarea, TextInput } from "@/components/ui/field"
import { FormPopover } from "@/components/ui/form-popover"
import { TimeSelect } from "@/components/ui/time-select"
import { changeTime, DAY_MINUTES, STEP, type TimeRange } from "@/lib/day"

/** 창에서 쓰고 있는 할 일 */
export type TodoDraft = { id: string; isNew?: boolean; title: string; time: TimeRange; memo: string; isMeeting?: boolean }

/** 시간표의 칸이나 목록 옆에 뜨는 창: 할 일을 만들거나, 시간을 정하거나, 고친다 */
export function TodoPopover({
  draft,
  anchor,
  finalFocus,
  onChange,
  onSave,
  onDelete,
  onClose,
}: {
  draft: TodoDraft
  anchor: () => HTMLElement | null
  finalFocus: () => HTMLElement | null
  onChange: (draft: TodoDraft) => void
  onSave: () => void
  onDelete: () => void
  onClose: () => void
}) {
  const id = useId()
  const { title, time, memo, isNew } = draft
  return (
    <FormPopover
      title={isNew ? "새 할 일" : "할 일"}
      anchor={anchor}
      side="right"
      submitLabel={isNew ? "만들기" : "저장"}
      canSubmit={title.trim() !== ""}
      extraAction={
        !isNew && (
          <Button variant="danger" className="mr-auto" onClick={onDelete}>
            삭제
          </Button>
        )
      }
      finalFocus={finalFocus}
      onSubmit={onSave}
      onClose={onClose}
    >
      <FormControl label="제목" htmlFor={`${id}-title`}>
        <TextInput
          id={`${id}-title`}
          autoComplete="off"
          value={title}
          onChange={(event) => onChange({ ...draft, title: event.target.value })}
        />
      </FormControl>
      <div className="flex gap-3">
        <FormControl label="시작" htmlFor={`${id}-start`}>
          <TimeSelect
            id={`${id}-start`}
            label="시작"
            value={time.start}
            from={0}
            to={DAY_MINUTES - STEP}
            onChange={(start) => onChange({ ...draft, time: changeTime(time, { start }) })}
          />
        </FormControl>
        <FormControl label="종료" htmlFor={`${id}-end`}>
          <TimeSelect
            id={`${id}-end`}
            label="종료"
            value={time.end}
            from={STEP}
            to={DAY_MINUTES}
            onChange={(end) => onChange({ ...draft, time: changeTime(time, { end }) })}
          />
        </FormControl>
      </div>
      <FormControl label="메모 (선택)" htmlFor={`${id}-memo`}>
        <Textarea
          id={`${id}-memo`}
          placeholder="참고할 내용"
          value={memo}
          onChange={(event) => onChange({ ...draft, memo: event.target.value })}
        />
      </FormControl>
    </FormPopover>
  )
}
