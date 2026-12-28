import { useEffect, useRef, useState } from "react"
import { PropertyRow } from "@/components/property-row"
import { ActionButton, RequestActionCard } from "@/components/request/request-action-card"
import { AdjustDialog, DeliverDialog, DueDialog, ReasonDialog } from "@/components/request/request-dialogs"
import { Composer } from "@/components/request/composer"
import { NoteBox, RequestNote } from "@/components/request/request-note"
import { RequestThread } from "@/components/request/request-thread"
import { StatusChip } from "@/components/request/status-chip"
import { SidePanel } from "@/components/side-panel"
import { ActionMenu } from "@/components/ui/action-menu"
import { Banner } from "@/components/ui/banner"
import { DateField } from "@/components/ui/date-input"
import { IconButton } from "@/components/ui/icon-button"
import { UrgentChip } from "@/components/ui/urgent-chip"
import { describeFromToday, diffDays, formatLong, formatWithWeekday } from "@/lib/date"
import { NOT_READY } from "@/lib/not-ready"
import {
  acceptProposal,
  describeDueFromTask,
  findMember,
  isOverdue,
  personLabel,
  receiverLabel,
  roleOf,
  type TeamRequest,
} from "@/lib/request"
import { findItem, type Part } from "@/lib/timeline"

const PANEL_TITLE = { sender: "보낸 요청", receiver: "받은 요청", other: "요청" }
const NOW = "방금"

export type DialogName = "adjust" | "decline" | "deliver" | "revise" | "due"

/** P-02 요청 상세. 보낸 쪽과 받는 쪽이 같은 화면을 보고, 지금 할 일이 있는 쪽에만 버튼 카드가 보인다 */
export function RequestDetailPanel({
  request,
  parts,
  meId,
  today,
  initialDialog = null,
  onChange,
  onOpenTask,
  onBack,
  backLabel,
  onClose,
}: {
  request: TeamRequest
  parts: Part[]
  meId: string
  today: string
  /** 보드에서 카드를 놓아서 열었을 때 바로 띄울 창 */
  initialDialog?: DialogName | null
  /** 저장하지 못하면 reject한다 */
  onChange: (patch: Partial<TeamRequest>) => Promise<void>
  onOpenTask: (id: string) => void
  /** 업무나 알림에서 열었을 때만 */
  onBack?: () => void
  backLabel?: string
  onClose: () => void
}) {
  const [dialog, setDialog] = useState(initialDialog)
  // 마감일이 미정인 요청을 수락하려고 고른 날짜
  const [pickedDue, setPickedDue] = useState("")
  const [hasFailed, setHasFailed] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const dialogOpener = useRef<HTMLElement | null>(null)

  const { status, proposal } = request
  const role = roleOf(request, findMember(parts, meId))
  const task = request.taskId ? findItem(parts, request.taskId) : null
  const receiver = findMember(parts, request.toMemberId)
  const myPart = findMember(parts, meId)?.part
  const nameOf = (id: string | undefined) => findMember(parts, id)?.member.name ?? "나간 팀원"
  const isClosed = status === "confirmed" || status === "declined"

  // 누른 버튼이 사라지면 포커스가 갈 곳을 잃는다. 그때는 제목에 둬서 키보드로 이어갈 수 있게 한다
  useEffect(() => {
    if (document.activeElement === document.body) heading.current?.focus({ preventScroll: true })
  }, [status, proposal, request.toMemberId])

  const save = async (patch: Partial<TeamRequest>) => {
    try {
      await onChange(patch)
      setHasFailed(false)
      return true
    } catch {
      return false
    }
  }
  /** 창 없이 바로 처리하는 버튼. 실패하면 카드 위에 알린다 */
  const act = async (patch: Partial<TeamRequest>) => setHasFailed(!(await save(patch)))

  const openDialog = (name: DialogName) => {
    dialogOpener.current = document.activeElement as HTMLElement | null
    setDialog(name)
  }
  const openAdjust = () => openDialog("adjust")
  const counterpart = role === "sender" ? receiverLabel(parts, request) : personLabel(parts, request.fromId)
  const dialogProps = {
    description: `${request.title} · ${counterpart}`,
    // 취소하면 눌렀던 버튼으로, 그 버튼이 없어졌으면 제목으로 돌아간다
    finalFocus: () => (dialogOpener.current?.isConnected ? dialogOpener.current : heading.current),
    onClose: () => setDialog(null),
  }

  return (
    <SidePanel
      title={PANEL_TITLE[role]}
      onBack={onBack}
      backLabel={backLabel}
      onClose={onClose}
      actions={<IconButton icon="more" label="더보기" {...NOT_READY} />}
      bottom={
        !isClosed && (
          <>
            <div className="flex shrink-0 flex-col gap-3 px-6 pb-4 empty:hidden">
              {hasFailed && <Banner title="처리하지 못했어요" description="인터넷 연결을 확인하고 다시 눌러 주세요." />}
              {renderActions()}
            </div>
            <Composer
              onSend={async (body) => {
                const message = { id: crypto.randomUUID(), authorId: meId, at: NOW, body }
                const isSent = await save({ messages: [...request.messages, message] })
                setHasFailed(!isSent)
                return isSent
              }}
            />
          </>
        )
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col items-start gap-1">
            <StatusChip status={status} />
            <div className="flex items-center gap-2">
              <h3 ref={heading} tabIndex={-1} className="text-title-lg wrap-anywhere outline-none">
                {request.title}
              </h3>
              {request.isUrgent && <UrgentChip />}
            </div>
            <p className="text-label-sm text-text-tertiary">
              {role === "other"
                ? `${personLabel(parts, request.fromId)} → ${receiverLabel(parts, request)}`
                : counterpart}
            </p>
          </div>
          {waitingText() && <p className="text-label-sm text-text-tertiary">{waitingText()}</p>}

          <div className="flex flex-col gap-2 empty:hidden">
            {/* 수락할지 판단하는 근거라서 마감일보다 위에 둔다 */}
            {request.memo && (
              <NoteBox caption="요청 내용">
                <p className="text-body-md">{request.memo}</p>
              </NoteBox>
            )}
            <RequestNote request={request} nameOf={nameOf} />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <PropertyRow label="마감일" note={dueNote()}>
            {request.due ? formatWithWeekday(request.due) : "미정"}
          </PropertyRow>
          {request.taskId && (
            <PropertyRow label="관련 업무">
              {task ? (
                <button
                  type="button"
                  onClick={() => onOpenTask(task.item.id)}
                  className="cursor-pointer rounded-sm text-left underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-border-focus"
                >
                  {task.item.title}
                </button>
              ) : (
                <span className="text-text-tertiary">삭제된 업무</span>
              )}
            </PropertyRow>
          )}
          {!request.toMemberId && <PropertyRow label="담당자">미정</PropertyRow>}
        </div>
      </div>

      <RequestThread
        messages={request.messages}
        nameOf={nameOf}
        closedText={
          status === "confirmed"
            ? "끝난 요청이라 대화를 쓸 수 없어요"
            : status === "declined"
              ? "거절된 요청이라 대화를 쓸 수 없어요"
              : undefined
        }
      />

      {renderDialog()}
    </SidePanel>
  )

  /** 마감일 아래 설명. 확인 완료한 때나 마감이 지난 날수만 적는다 */
  function dueNote() {
    if (status === "confirmed") return request.confirmedAt && `${request.confirmedAt} 확인 완료`
    if (!request.due || !isOverdue(request, today)) return undefined
    return <span className="text-text-warning">{diffDays(request.due, today)}일 지남</span>
  }

  /** 내 차례가 아닐 때 누구를 기다리는지 */
  function waitingText() {
    if (proposal) {
      if (role === "other" || proposal.byId !== meId) return null
      return `${nameOf(role === "sender" ? request.toMemberId : request.fromId)} 님의 답을 기다리는 중`
    }
    if (role === "sender" && status === "requested") {
      const who = receiver ? `${receiver.member.name} 님` : receiverLabel(parts, request)
      return `${who}의 답을 기다리는 중`
    }
    if (role === "receiver" && status === "delivered") return `${nameOf(request.fromId)} 님의 확인을 기다리는 중`
    return null
  }

  function renderActions() {
    if (role === "other") return null

    // 상대가 날짜를 제안했으면 그 답이 먼저다
    if (proposal && proposal.byId !== meId)
      return (
        <RequestActionCard title="제안받은 날짜를 확인해 주세요">
          <ActionButton
            variant="primary"
            onClick={() => act(acceptProposal(request, proposal.due, today))}
          >
            {formatLong(proposal.due)}로 수락
          </ActionButton>
          <ActionButton onClick={openAdjust}>다시 제안</ActionButton>
        </RequestActionCard>
      )

    if (role === "sender")
      return status === "delivered" ? (
        <RequestActionCard title="전달받은 것을 확인해 주세요">
          <ActionButton variant="primary" onClick={() => act({ status: "confirmed", confirmedAt: NOW })}>
            확인 완료
          </ActionButton>
          <ActionButton onClick={() => openDialog("revise")}>수정 요청</ActionButton>
        </RequestActionCard>
      ) : null

    // 내가 제안한 날짜의 답을 기다리는 동안에도 일은 이어서 할 수 있다
    const adjustButton = !proposal && <ActionButton onClick={openAdjust}>날짜 조정</ActionButton>
    const due = request.due ?? pickedDue
    const accept = { status: "accepted", acceptedOn: today, due } as const
    // 미정이면 날짜를 고르기 전에는 수락할 수 없다
    const dueField = !request.due && (
      <div className="flex flex-col gap-2">
        <DateField label="마감일" value={pickedDue} min={today} placeholder="날짜 선택" onChange={setPickedDue} />
        {pickedDue && <p className="text-label-sm text-text-tertiary">{describePicked(pickedDue)}</p>}
      </div>
    )

    if (status === "requested") {
      if (proposal) return null
      if (request.toMemberId)
        return (
          <RequestActionCard
            title={request.due ? "수락 여부를 정해 주세요" : "마감일을 정하면 수락할 수 있어요"}
            field={dueField}
          >
            <ActionButton variant="primary" disabled={!due} onClick={() => act(accept)}>
              수락
            </ActionButton>
            {request.due && adjustButton}
            <ActionButton onClick={() => openDialog("decline")}>거절</ActionButton>
          </RequestActionCard>
        )
      const others = myPart?.members.filter((member) => member.id !== meId) ?? []
      return (
        <RequestActionCard
          title="담당할 사람을 정해 주세요"
          description={request.due ? "내가 맡으면 바로 수락돼요" : "마감일을 정하면 내가 맡을 수 있어요"}
          field={dueField}
        >
          <ActionButton variant="primary" disabled={!due} onClick={() => act({ ...accept, toMemberId: meId })}>
            내가 맡기
          </ActionButton>
          {others.length > 0 && (
            <ActionMenu
              trigger={<ActionButton>담당자 지정</ActionButton>}
              items={others.map((member) => ({
                label: member.name,
                onSelect: () => act({ toMemberId: member.id }),
              }))}
            />
          )}
          <ActionButton onClick={() => openDialog("decline")}>거절</ActionButton>
        </RequestActionCard>
      )
    }
    if (status === "accepted" || status === "revising")
      return (
        <RequestActionCard
          title={
            status === "revising"
              ? "수정한 것을 다시 전달해 주세요"
              : isOverdue(request, today)
                ? // 지난 날짜까지 달라고 할 수 없어서, 지금 할 수 있는 일을 적는다
                  proposal
                  ? "전달해 주세요"
                  : "전달하거나 날짜를 조정해 주세요"
                : `${formatWithWeekday(due)}까지 전달해 주세요`
          }
        >
          <ActionButton variant="primary" onClick={() => openDialog("deliver")}>
            {status === "revising" ? "다시 전달하기" : "전달하기"}
          </ActionButton>
          {adjustButton}
        </RequestActionCard>
      )
    return null
  }

  function describePicked(due: string) {
    return task ? describeDueFromTask(due, task.item.start) : describeFromToday(due, today)
  }

  function renderDialog() {
    switch (dialog) {
      case "due":
        return (
          <DueDialog
            {...dialogProps}
            taskStart={task?.item.start}
            today={today}
            onSubmit={(due) => save({ status: "accepted", acceptedOn: today, due, toMemberId: meId })}
          />
        )
      case "adjust":
        return (
          <AdjustDialog
            {...dialogProps}
            request={request}
            taskStart={task?.item.start}
            today={today}
            onSubmit={(value) => save({ proposal: { ...value, byId: meId, at: NOW } })}
          />
        )
      case "decline":
        return (
          <ReasonDialog
            {...dialogProps}
            title="요청 거절"
            submitLabel="거절하기"
            isDanger
            label="거절 이유"
            placeholder="어려운 이유, 대신 물어볼 사람"
            hint={`${nameOf(request.fromId)} 님에게 그대로 전달되고, 되돌릴 수 없어요`}
            onSubmit={(reason) => save({ status: "declined", decline: { byId: meId, at: NOW, reason } })}
          />
        )
      case "revise":
        return (
          <ReasonDialog
            {...dialogProps}
            title="수정 요청"
            submitLabel="수정 요청"
            label="수정할 내용"
            placeholder="바꿔야 할 부분"
            hint={`${nameOf(request.toMemberId)} 님에게 그대로 전달돼요`}
            onSubmit={(reason) => save({ status: "revising", revision: { at: NOW, reason } })}
          />
        )
      case "deliver":
        return (
          <DeliverDialog
            {...dialogProps}
            title={status === "revising" ? "다시 전달하기" : "전달하기"}
            onSubmit={(value) =>
              // 전달하면 답을 못 받은 날짜 제안은 필요 없어진다
              save({ status: "delivered", delivery: { ...value, at: NOW }, proposal: undefined })
            }
          />
        )
      default:
        return null
    }
  }
}
