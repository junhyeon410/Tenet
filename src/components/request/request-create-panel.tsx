import { useId, useState, type FormEvent } from "react"
import { MemberSelect } from "@/components/member-select"
import { PartChipSelect } from "@/components/request/part-chip-select"
import { isDueReady, RequestDueField, toRequestDue, type DueChoice } from "@/components/request/request-due-field"
import { SidePanel } from "@/components/side-panel"
import { Banner } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { FormControl, Textarea, TextInput } from "@/components/ui/field"
import { formatWithWeekday } from "@/lib/date"
import type { TeamRequest } from "@/lib/request"
import { defaultRequestDue, type Member, type Part, type TimelineItem } from "@/lib/timeline"

export type NewRequest = Pick<TeamRequest, "title" | "toPartId" | "toMemberId" | "due" | "isUrgent" | "memo">

/** P-03 요청 만들기. 업무 상세의 [요청하기]나 [추가]로 연다. [추가]로 열면 관련 업무가 없다 */
export function RequestCreatePanel({
  source,
  to,
  part: ownPart,
  parts,
  today,
  onSend,
  onBack,
  onCancel,
  onClose,
}: {
  /** 이 요청이 필요한 업무와 그 담당자 */
  source?: { item: TimelineItem; member: Member }
  /** 받는 사람을 정해 두고 열 때. 팀원 패널의 [요청하기] */
  to?: { part: Part; member: Member }
  /** 보내는 쪽 파트 */
  part: Part
  parts: Part[]
  today: string
  /** 보내지 못하면 reject한다. 그동안 쓴 내용은 그대로 둔다 */
  onSend: (request: NewRequest) => Promise<void>
  /** 팀원 패널에서 넘어왔을 때만 */
  onBack?: () => void
  onCancel: () => void
  onClose: () => void
}) {
  const id = useId()
  const suggested = source ? defaultRequestDue(source.item, today) : { due: "", reason: undefined }
  const [partId, setPartId] = useState(to?.part.id ?? "")
  const [memberId, setMemberId] = useState(to?.member.id ?? "")
  const [title, setTitle] = useState("")
  const [due, setDue] = useState<DueChoice>({ due: suggested.due, isUrgent: false, isUndecided: false })
  const [memo, setMemo] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle")

  const part = parts.find((candidate) => candidate.id === partId)
  const assignee = part?.members.find((candidate) => candidate.id === memberId)
  const canSend = part !== undefined && title.trim() !== "" && isDueReady(due) && status !== "sending"

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!part || !canSend) return
    setStatus("sending")
    try {
      await onSend({
        title: title.trim(),
        toPartId: part.id,
        toMemberId: assignee?.id,
        ...toRequestDue(due),
        memo: memo.trim(),
      })
    } catch {
      setStatus("failed")
    }
  }

  return (
    <SidePanel
      title="새 요청"
      onBack={onBack}
      backLabel="팀원으로 돌아가기"
      onClose={onClose}
      footer={
        <>
          <Button onClick={onCancel}>취소</Button>
          <Button type="submit" form={`${id}-form`} variant="primary" disabled={!canSend}>
            {status === "failed" ? "다시 시도" : "요청 보내기"}
          </Button>
        </>
      }
    >
      {source && (
        <div className="flex flex-col gap-1 border-b pb-5">
          <h3 className="text-title-lg">{source.item.title}</h3>
          <p className="text-label-sm text-text-tertiary">
            {formatWithWeekday(source.item.start)} ~ {formatWithWeekday(source.item.end)} · {source.member.name}
          </p>
        </div>
      )}

      <form id={`${id}-form`} onSubmit={submit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span id={`${id}-part`} className="text-label-md text-text-secondary">
            받는 파트
          </span>
          <PartChipSelect
            labelledBy={`${id}-part`}
            // 같은 파트 사람에게 보내는 요청은 그 사람을 정해 두고 열었을 때만
            parts={parts.filter((candidate) => candidate.id !== ownPart.id || candidate.id === to?.part.id)}
            autoFocus={!to}
            value={partId}
            onChange={(next) => {
              setPartId(next)
              setMemberId("")
            }}
          />
          {part && (
            <MemberSelect
              label="담당자 (선택)"
              parts={[part]}
              value={memberId}
              onChange={setMemberId}
              placeholder="담당자 (선택) · 비우면 파트에서 지정"
              emptyOption="파트에서 지정"
            />
          )}
        </div>
        <FormControl label="요청안" htmlFor={`${id}-title`}>
          <TextInput
            id={`${id}-title`}
            required
            autoFocus={to !== undefined}
            autoComplete="off"
            placeholder="필요한 것을 한 줄로 입력"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </FormControl>
        <RequestDueField
          id={`${id}-due`}
          value={due}
          initialDue={suggested.due}
          reason={suggested.reason}
          today={today}
          onChange={setDue}
        />
        <FormControl label="요청 내용 (선택)" htmlFor={`${id}-memo`}>
          <Textarea
            id={`${id}-memo`}
            placeholder="필요한 이유, 참고할 내용"
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
          />
        </FormControl>
      </form>

      {status === "failed" ? (
        <Banner title="요청을 보내지 못했어요" description="쓴 내용은 그대로 있어요." />
      ) : (
        part && (
          <p className="text-label-sm text-text-tertiary">
            {assignee ? `${assignee.name} 님이` : `${part.name} 파트가`} {due.isUndecided && "마감일을 정하고 "}수락하면 타임라인에 표시돼요
          </p>
        )
      )}
    </SidePanel>
  )
}
