import { diffDays, formatShort } from "@/lib/date"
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

/** 기획 파트 민지 */
export function personLabel(parts: Part[], id: string) {
  const found = findMember(parts, id)
  return found ? `${found.part.name} 파트 ${found.member.name}` : "나간 팀원"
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

/** 지금 답해야 하는 사람. 파트로 보내서 담당자가 아직 없으면 undefined, 끝난 요청은 해준 사람 */
export function waitingFor({ status, proposal, fromId, toMemberId }: TeamRequest) {
  if (proposal) return proposal.byId === fromId ? toMemberId : fromId
  return status === "delivered" ? fromId : toMemberId
}

export const isOverdue = ({ status, due }: TeamRequest, today: string) =>
  due !== undefined && due < today && status !== "confirmed" && status !== "declined"

/** 내가 답해야 넘어가는 요청. 보드 메뉴의 숫자가 된다. 수락하고 하는 중인 일은 세지 않는다 */
export function needsMyAnswer(request: TeamRequest, me: { member: Member; part: Part } | null) {
  const { status, proposal, toPartId } = request
  if (!me || (!proposal && status !== "requested" && status !== "delivered")) return false
  const personId = waitingFor(request)
  return personId ? personId === me.member.id : toPartId === me.part.id
}

/** 보드의 열 안 순서. 요청됨에서는 긴급이 먼저, 나머지는 마감이 빠른 순서, 미정은 맨 뒤 */
export const compareCards = (a: TeamRequest, b: TeamRequest) =>
  (a.status === "requested" ? Number(b.isUrgent ?? false) - Number(a.isUrgent ?? false) : 0) ||
  (a.due ?? "9999").localeCompare(b.due ?? "9999")

/** 보드의 요청 열. 거절된 요청은 보드에 없다 */
export type BoardStage = "requested" | "accepted" | "delivered" | "confirmed"

export const BOARD_STAGES: { id: BoardStage; title: string }[] = [
  { id: "requested", title: "요청됨" },
  { id: "accepted", title: "수락됨" },
  { id: "delivered", title: "전달됨" },
  { id: "confirmed", title: "완료됨" },
]

export function stageOf({ status }: TeamRequest): BoardStage | null {
  if (status === "declined") return null
  return status === "revising" ? "accepted" : status
}

/** 상대가 제안한 날짜를 받아들인다. 수락 전이었으면 날짜를 맞춘 것이 곧 수락이다 */
export const acceptProposal = (request: TeamRequest, due: string, today: string): Partial<TeamRequest> => ({
  due,
  proposal: undefined,
  ...(request.status === "requested" && { status: "accepted", acceptedOn: today }),
})

/** 카드를 다른 열에 놓았을 때 할 일. 바로 바뀌거나(patch), 내용을 써야 해서 창을 연다(dialog) */
export type BoardMove = { label: string } & (
  | { patch: Partial<TeamRequest>; /** 옮긴 뒤 알림에 쓰는 글 */ done: string }
  | { dialog: "deliver" | "revise" | "due" }
)

/**
 * 내가 이 카드를 놓을 수 있는 열. 요청 상세의 버튼과 같은 일만 할 수 있고,
 * 남의 차례이거나 끝난 요청이면 비어 있어서 끌 수 없다
 */
export function boardMoves(
  request: TeamRequest,
  me: { member: Member; part: Part } | null,
  today: string
): Partial<Record<BoardStage, BoardMove>> {
  const { status, proposal } = request
  const role = roleOf(request, me)
  if (!me || role === "other") return {}
  if (status === "requested") {
    if (!proposal && role === "receiver" && !request.due) return { accepted: { label: "마감일 정하기", dialog: "due" } }
    if (!proposal)
      return role === "receiver"
        ? {
            accepted: {
              label: "수락",
              patch: { status: "accepted", acceptedOn: today, toMemberId: me.member.id },
              done: "요청을 수락했어요",
            },
          }
        : {}
    if (proposal.byId === me.member.id) return {}
    return {
      accepted: {
        label: `${formatShort(proposal.due)}로 수락`,
        patch: acceptProposal(request, proposal.due, today),
        done: `${formatShort(proposal.due)}로 수락했어요`,
      },
    }
  }
  // 상대가 제안한 날짜에 먼저 답해야 한다
  if (proposal && proposal.byId !== me.member.id) return {}
  if (stageOf(request) === "accepted" && role === "receiver")
    return { delivered: { label: "전달하기", dialog: "deliver" } }
  if (status === "delivered" && role === "sender")
    return {
      accepted: { label: "수정 요청", dialog: "revise" },
      confirmed: {
        label: "확인 완료",
        patch: { status: "confirmed", confirmedAt: "방금" },
        done: "요청을 확인 완료했어요",
      },
    }
  return {}
}

/** 카드를 옮길 수 없는 이유. boardMoves가 비어 있을 때만 쓴다 */
export function blockedReason(request: TeamRequest, me: { member: Member; part: Part } | null, parts: Part[]) {
  const { status, proposal, fromId, toPartId } = request
  if (status === "confirmed") return "끝난 요청은 옮길 수 없어요"

  const toPart = parts.find((part) => part.id === toPartId)
  if (roleOf(request, me) === "other") {
    const fromPart = findMember(parts, fromId)?.part
    if (!fromPart || fromPart.id === toPartId) return `${toPart?.name} 파트의 요청이에요`
    return `${fromPart.name} 파트와 ${toPart?.name} 파트의 요청이에요`
  }

  const personId = waitingFor(request)
  if (personId && personId === me?.member.id) return "제안받은 날짜에 먼저 답해 주세요"
  const person = findMember(parts, personId)
  const who = person ? `${person.member.name} 님` : `${toPart?.name} 파트`
  const what = proposal || status === "requested" ? "답을" : status === "delivered" ? "확인을" : "전달을"
  return `${who}의 ${what} 기다리는 중이에요`
}
