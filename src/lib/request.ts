import { diffDays } from "@/lib/date"
import type { Member, Part, TimelineItem } from "@/lib/timeline"

export type RequestStatus =
  | "requested"
  | "accepted"
  /** 전달한 것을 고쳐 달라고 한 상태. 진행 단계로는 수락으로 돌아간다 */
  | "revising"
  | "delivered"
  | "confirmed"
  | "declined"

export type Message = { id: string; authorId: string; at: string; body: string }
/** 전달한 것. 링크나 파일이 하나 이상 있다 */
export type Delivery = { at: string; link?: string; files?: string[]; memo?: string }
/** 날짜 조정 제안. 답을 받으면 지운다 */
export type Proposal = { byId: string; at: string; due: string; reason?: string }

/** 파트 사이 요청 하나. at은 "어제 오후 3:12"처럼 화면에 보이는 글자다 */
export type TeamRequest = {
  id: string
  title: string
  /** 이 요청이 필요한 업무. [추가]나 타임라인에서 바로 보냈으면 없다 */
  taskId?: string
  fromId: string
  toPartId: string
  /** 없으면 파트로 보내서 담당자가 아직 없다 */
  toMemberId?: string
  /** 없으면 미정. 수락하는 사람이 정해야 해서, 수락한 요청에는 항상 있다 */
  due?: string
  isUrgent?: boolean
  memo?: string
  status: RequestStatus
  sentAt: string
  /** 수락한 날. 타임라인 블록이 여기서 시작한다 */
  acceptedOn?: string
  confirmedAt?: string
  proposal?: Proposal
  delivery?: Delivery
  revision?: { at: string; reason: string }
  decline?: { byId: string; at: string; reason: string }
  messages: Message[]
}

/** 요청을 보는 사람의 자리. other는 이 요청과 상관없는 팀원 */
export type RequestRole = "sender" | "receiver" | "other"

export function findMember(parts: Part[], id: string | undefined) {
  for (const part of parts) {
    const member = part.members.find((candidate) => candidate.id === id)
    if (member) return { member, part }
  }
  return null
}

export function roleOf(request: TeamRequest, me: { member: Member; part: Part } | null): RequestRole {
  if (!me) return "other"
  if (request.fromId === me.member.id) return "sender"
  const isForMe = request.toMemberId ? request.toMemberId === me.member.id : request.toPartId === me.part.id
  return isForMe ? "receiver" : "other"
}

/** 민지 (기획). 나는 "나 (디자인)" */
export function personLabel(parts: Part[], id: string) {
  const found = findMember(parts, id)
  return found ? `${found.member.isMe ? "나" : found.member.name} (${found.part.name})` : "나간 팀원"
}

/** 받는 쪽. 담당자가 없으면 "디자인 파트" */
export function receiverLabel(parts: Part[], request: TeamRequest) {
  if (request.toMemberId) return personLabel(parts, request.toMemberId)
  return `${parts.find((part) => part.id === request.toPartId)?.name} 파트`
}

/** 수락한 요청만 받는 사람 줄에 블록으로 올린다. 수락 전이거나 거절된 요청은 타임라인에 없다 */
export function addRequestBlocks(parts: Part[], requests: TeamRequest[]): Part[] {
  const blocksOf = (memberId: string) =>
    requests.flatMap<TimelineItem>(({ id, title, status, acceptedOn, due, toMemberId }) =>
      toMemberId === memberId && acceptedOn && due
        ? [
            {
              id,
              type: "request",
              title,
              start: acceptedOn < due ? acceptedOn : due,
              end: due,
              status: status === "confirmed" ? "done" : undefined,
            },
          ]
        : []
    )
  return parts.map((part) => ({
    ...part,
    members: part.members.map((member) => ({ ...member, items: [...member.items, ...blocksOf(member.id)] })),
  }))
}

/** 오늘 마감, 2일 뒤 마감, 마감 1일 지남 */
export function describeDue(due: string, today: string) {
  const days = diffDays(today, due)
  if (days < 0) return `마감 ${-days}일 지남`
  return `${days === 0 ? "오늘" : days === 1 ? "내일" : `${days}일 뒤`} 마감`
}

/** 새 마감일이 관련 업무를 시작하는 날과 얼마나 떨어져 있는지 */
export function describeDueFromTask(due: string, taskStart: string) {
  const days = diffDays(due, taskStart)
  if (days === 0) return "관련 업무 시작일"
  if (days < 0) return `관련 업무 시작 ${-days}일 뒤`
  return `관련 업무 시작 ${days === 1 ? "하루" : days === 2 ? "이틀" : `${days}일`} 전`
}

/** 웹 주소로 쓸 수 있으면 완성된 주소를, 아니면 null을 준다. 앞의 https://는 빼고 써도 된다 */
export function toWebLink(text: string) {
  const value = text.trim()
  if (/\s/.test(value)) return null
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`)
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url.href : null
  } catch {
    return null
  }
}

export const linkHost = (link: string) => new URL(link).hostname.replace(/^www\./, "")

/** 상대가 제안한 날짜를 받아들인다. 수락 전이었으면 날짜를 맞춘 것이 곧 수락이다 */
export const acceptProposal = (request: TeamRequest, due: string, today: string): Partial<TeamRequest> => ({
  due,
  proposal: undefined,
  ...(request.status === "requested" && { status: "accepted", acceptedOn: today }),
})
