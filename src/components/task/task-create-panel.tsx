import { useId, useState, type FormEvent } from "react"
import { MemberSelect } from "@/components/member-select"
import { SidePanel } from "@/components/side-panel"
import { Button } from "@/components/ui/button"
import { DateField } from "@/components/ui/date-input"
import { FormControl, Textarea, TextInput } from "@/components/ui/field"
import { addDays } from "@/lib/date"
import { changePeriod, type Part, type TimelineItem } from "@/lib/timeline"

export type NewTask = Pick<TimelineItem, "title" | "start" | "end" | "memo"> & { memberId: string }

/** P-01 업무 / create. 제목만 쓰면 만들 수 있게 나머지는 채워 둔다 */
export function TaskCreatePanel({
  parts,
  defaultMemberId,
  today,
  onCreate,
  onClose,
}: {
  parts: Part[]
  defaultMemberId: string
  today: string
  onCreate: (task: NewTask) => void
  onClose: () => void
}) {
  const id = useId()
  const [title, setTitle] = useState("")
  const [memberId, setMemberId] = useState(defaultMemberId)
  const [memo, setMemo] = useState("")
  const [period, setPeriod] = useState({ start: today, end: addDays(today, 2) })
  const [isPeriodChanged, setIsPeriodChanged] = useState(false)

  const change = (next: Parameters<typeof changePeriod>[1]) => {
    setPeriod((prev) => changePeriod(prev, next))
    setIsPeriodChanged(true)
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (title.trim()) onCreate({ title: title.trim(), memberId, memo: memo.trim(), ...period })
  }

  return (
    <SidePanel
      title="새 업무"
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>취소</Button>
          <Button type="submit" form={`${id}-form`} variant="primary" disabled={!title.trim()}>
            만들기
          </Button>
        </>
      }
    >
      <form id={`${id}-form`} onSubmit={submit} className="flex flex-col gap-5">
        <FormControl label="제목" htmlFor={`${id}-title`}>
          <TextInput
            id={`${id}-title`}
            autoFocus
            required
            autoComplete="off"
            placeholder="무엇을 하나요"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </FormControl>
        <FormControl label="담당자" htmlFor={`${id}-member`}>
          <MemberSelect id={`${id}-member`} label="담당자" parts={parts} value={memberId} onChange={setMemberId} />
        </FormControl>
        <div className="flex flex-col gap-1.5">
          <div className="flex gap-3">
            <FormControl label="시작" htmlFor={`${id}-start`}>
              <DateField id={`${id}-start`} value={period.start} onChange={(start) => change({ start })} />
            </FormControl>
            <FormControl label="마감" htmlFor={`${id}-end`}>
              <DateField id={`${id}-end`} value={period.end} onChange={(end) => change({ end })} />
            </FormControl>
          </div>
          {!isPeriodChanged && <p className="text-label-sm text-text-tertiary">오늘부터 3일로 채웠어요</p>}
        </div>
        <FormControl label="메모 (선택)" htmlFor={`${id}-memo`}>
          <Textarea
            id={`${id}-memo`}
            placeholder="참고할 내용"
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
          />
        </FormControl>
      </form>
    </SidePanel>
  )
}
