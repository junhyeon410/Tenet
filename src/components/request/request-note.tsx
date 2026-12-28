import { formatWithWeekday } from "@/lib/date"
import { linkHost, type TeamRequest } from "@/lib/request"

/** 지금 상태에서 먼저 읽어야 할 것: 날짜 제안, 전달받은 것, 수정 요청, 거절 이유 */
export function RequestNote({
  request,
  nameOf,
  isReceiver,
}: {
  request: TeamRequest
  nameOf: (memberId: string | undefined) => string
  isReceiver: boolean
}) {
  const { status, proposal, delivery, revision, decline } = request

  if (proposal)
    return (
      <NoteBox caption={`날짜 조정 제안 · ${nameOf(proposal.byId)}, ${proposal.at}`}>
        <p className="text-label-md">
          {request.due ? formatWithWeekday(request.due) : "미정"} → {formatWithWeekday(proposal.due)}
        </p>
        {proposal.reason && <NoteText>{proposal.reason}</NoteText>}
      </NoteBox>
    )
  if (status === "declined" && decline)
    return (
      <NoteBox caption={`거절 이유 · ${nameOf(decline.byId)}, ${decline.at}`}>
        <p className="text-label-md">{decline.reason}</p>
      </NoteBox>
    )
  if (status === "revising" && revision)
    return (
      <NoteBox caption={`수정 요청 · ${nameOf(request.fromId)}, ${revision.at}`}>
        <p className="text-label-md">{revision.reason}</p>
        {delivery && <NoteText>지난 전달: {deliveryTitle(delivery)}</NoteText>}
      </NoteBox>
    )
  if ((status === "delivered" || status === "confirmed") && delivery)
    return (
      <NoteBox
        caption={`${isReceiver ? "전달한 것" : "전달받은 것"} · ${nameOf(request.toMemberId)}, ${delivery.at}`}
      >
        <p className="text-label-md">{deliveryTitle(delivery)}</p>
        {delivery.link && (
          <a
            href={delivery.link}
            target="_blank"
            rel="noreferrer"
            className="self-start rounded-sm text-label-sm text-text-secondary underline-offset-2 hover:text-text-primary hover:underline focus-visible:outline-2 focus-visible:outline-border-focus"
          >
            {linkHost(delivery.link)} 링크 열기
          </a>
        )}
        {delivery.files && delivery.files.length > 0 && <NoteText>파일: {delivery.files.join(", ")}</NoteText>}
      </NoteBox>
    )
  return null
}

const deliveryTitle = ({ memo, files, link }: NonNullable<TeamRequest["delivery"]>) =>
  memo || files?.[0] || (link ? linkHost(link) : "")

const NoteText = ({ children }: { children: React.ReactNode }) => (
  <p className="text-label-sm text-text-secondary">{children}</p>
)

// Figma "RequestNote"
export function NoteBox({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <div className="flex shrink-0 flex-col gap-1 rounded-md bg-bg-control p-3 wrap-anywhere whitespace-pre-line">
      <p className="text-label-sm text-text-tertiary">{caption}</p>
      {children}
    </div>
  )
}
