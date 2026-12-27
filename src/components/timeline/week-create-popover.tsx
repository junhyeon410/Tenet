import { useId, useState } from "react"
import { BLOCK_ID } from "@/components/timeline/block-frame"
import { DRAFT_ID, type WeekDraft } from "@/components/timeline/member-row"
import { DateField } from "@/components/ui/date-input"
import { FormControl, Textarea, TextInput } from "@/components/ui/field"
import { FormPopover } from "@/components/ui/form-popover"
import { changePeriod, type TimelineItem } from "@/lib/timeline"

const findDraft = () => document.getElementById(DRAFT_ID)

/** 내 줄을 끌었을 때: 업무 만들기 */
export function TaskPopover({
  draft,
  onChange,
  onCreate,
  onClose,
}: {
  draft: WeekDraft
  /** 창에서 고치는 내용이 칸에도 바로 보인다 */
  onChange: (draft: WeekDraft) => void
  onCreate: (task: Omit<TimelineItem, "type">) => void
  onClose: () => void
}) {
  const id = useId()
  const [taskId] = useState(() => crypto.randomUUID())
  const [memo, setMemo] = useState("")
  const change = (next: Parameters<typeof changePeriod>[1]) => onChange({ ...draft, ...changePeriod(draft, next) })

  return (
    <FormPopover
      title="새 업무"
      anchor={findDraft}
      side="bottom"
      submitLabel="만들기"
      canSubmit={draft.title.trim() !== ""}
      finalFocus={() => document.getElementById(BLOCK_ID + taskId)}
      onSubmit={() =>
        onCreate({ id: taskId, title: draft.title.trim(), start: draft.start, end: draft.end, memo: memo.trim() })
      }
      onClose={onClose}
    >
      <FormControl label="제목" htmlFor={`${id}-title`}>
        <TextInput
          id={`${id}-title`}
          autoComplete="off"
          value={draft.title}
          onChange={(event) => onChange({ ...draft, title: event.target.value })}
        />
      </FormControl>
      <div className="flex gap-3">
        <FormControl label="시작일" htmlFor={`${id}-start`}>
          <DateField id={`${id}-start`} value={draft.start} onChange={(start) => change({ start })} />
        </FormControl>
        <FormControl label="마감일" htmlFor={`${id}-end`}>
          <DateField id={`${id}-end`} value={draft.end} onChange={(end) => change({ end })} />
        </FormControl>
      </div>
      <FormControl label="메모 (선택)" htmlFor={`${id}-memo`}>
        <Textarea
          id={`${id}-memo`}
          placeholder="참고할 내용"
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
        />
      </FormControl>
    </FormPopover>
  )
}
