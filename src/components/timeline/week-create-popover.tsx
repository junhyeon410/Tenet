import { useId, useState } from "react"
import { BLOCK_ID } from "@/components/timeline/block-frame"
import { DRAFT_ID, type WeekDraft } from "@/components/timeline/member-row"
import {
  isDueReady,
  RequestDueField,
  toRequestDue,
  type DueChoice,
} from "@/components/request/request-due-field"
import type { NewRequest } from "@/components/request/request-create-panel"
import { Banner } from "@/components/ui/banner"
import { DateField } from "@/components/ui/date-input"
import { FormControl, Textarea, TextInput } from "@/components/ui/field"
import { FormPopover } from "@/components/ui/form-popover"
import { changePeriod, type Member, type Part, type TimelineItem } from "@/lib/timeline"

const findDraft = () => document.getElementById(DRAFT_ID)

type Props = {
  draft: WeekDraft
  /** 창에서 고치는 내용이 칸에도 바로 보인다 */
  onChange: (draft: WeekDraft) => void
  onClose: () => void
}

/** 내 줄을 끌었을 때: 업무 만들기 */
export function TaskPopover({
  draft,
  onChange,
  onCreate,
  onClose,
}: Props & { onCreate: (task: Omit<TimelineItem, "type">) => void }) {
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

/** 다른 사람 줄을 끌었을 때: 그 사람에게 요청하기. 끝난 날이 마감일이 된다 (12/28 준현) */
export function RequestPopover({
  draft,
  member,
  part,
  today,
  onChange,
  onSend,
  onClose,
}: Props & {
  member: Member
  part: Part
  today: string
  /** 보내지 못하면 reject한다 */
  onSend: (request: NewRequest) => Promise<void>
}) {
  const id = useId()
  // 지난 날까지만 끌었으면 오늘로 맞춘다
  const [initialDue] = useState(draft.end < today ? today : draft.end)
  const [due, setDue] = useState<DueChoice>({ due: initialDue, isUrgent: false, isUndecided: false })
  const [memo, setMemo] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle")

  const send = async () => {
    setStatus("sending")
    try {
      await onSend({
        title: draft.title.trim(),
        toPartId: part.id,
        toMemberId: member.id,
        ...toRequestDue(due),
        memo: memo.trim(),
      })
    } catch {
      setStatus("failed")
    }
  }

  return (
    <FormPopover
      title={`${member.name} (${part.name})에게 요청`}
      isTitleVisible
      anchor={findDraft}
      side="bottom"
      submitLabel={status === "failed" ? "다시 시도" : "요청 보내기"}
      canSubmit={draft.title.trim() !== "" && isDueReady(due) && status !== "sending"}
      onSubmit={send}
      onClose={onClose}
    >
      <FormControl label="요청안" htmlFor={`${id}-title`}>
        <TextInput
          id={`${id}-title`}
          autoComplete="off"
          placeholder="필요한 것을 한 줄로 입력"
          value={draft.title}
          onChange={(event) => onChange({ ...draft, title: event.target.value })}
        />
      </FormControl>
      <RequestDueField id={`${id}-due`} value={due} initialDue={initialDue} today={today} onChange={setDue} />
      <FormControl label="요청 내용 (선택)" htmlFor={`${id}-memo`}>
        <Textarea
          id={`${id}-memo`}
          placeholder="필요한 이유, 참고할 내용"
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
        />
      </FormControl>
      {status === "failed" && <Banner title="요청을 보내지 못했어요" description="쓴 내용은 그대로 있어요." />}
    </FormPopover>
  )
}
