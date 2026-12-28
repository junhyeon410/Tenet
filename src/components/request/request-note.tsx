import { DeliveryCard } from "@/components/request/delivery-card"
import { RevisionCard } from "@/components/request/revision-card"
import { formatWithWeekday } from "@/lib/date"
import type { TeamRequest } from "@/lib/request"

/** 지금 상태에서 먼저 읽어야 할 것: 수정 요청, 날짜 제안, 전달받은 것, 거절 이유 */
export function RequestNote({
  request,
  nameOf,
}: {
  request: TeamRequest
  nameOf: (memberId: string | undefined) => string
}) {
  const { status, proposal, delivery, revision, decline } = request
  const isDelivered = status === "delivered" || status === "confirmed"

  return (
    <>
      {status === "revising" && revision && <RevisionCard revision={revision} />}
      {proposal && (
        <NoteBox caption={`${proposal.at} 날짜 조정 제안`}>
          <p className="text-label-md">
            {request.due ? formatWithWeekday(request.due) : "미정"} → {formatWithWeekday(proposal.due)}
          </p>
          {proposal.reason && <p className="text-label-sm text-text-secondary">{proposal.reason}</p>}
        </NoteBox>
      )}
      {status === "declined" && decline && (
        // 파트로 보낸 요청은 제목 아래에 파트만 있어서, 거절한 사람을 여기에 적는다
        <NoteBox caption={request.toMemberId ? `${decline.at} 거절` : `${decline.at} ${nameOf(decline.byId)} 님이 거절`}>
          <p className="text-label-md">{decline.reason}</p>
        </NoteBox>
      )}
      {isDelivered && delivery && <DeliveryCard delivery={delivery} caption={`${delivery.at} 전달`} />}
    </>
  )
}

// Figma "RequestNote"
export function NoteBox({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <div className="flex shrink-0 flex-col gap-1 rounded-md bg-bg-control p-3 wrap-anywhere whitespace-pre-line">
      <p className="text-label-sm text-text-tertiary">{caption}</p>
      {children}
    </div>
  )
}
