import { addDays, diffDays } from "@/lib/date"

export type PartColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export type TaskStatus = "planned" | "inProgress" | "done"

export type TimelineItem = {
  id: string
  /** 업무 / 수락한 요청 / 부재 */
  type: "task" | "request" | "absence"
  title: string
  start: string
  end: string
  /** 없으면 예정 */
  status?: TaskStatus
  memo?: string
}

export type AvatarColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
export type Member = {
  id: string
  name: string
  /** 구글 사진이 없을 때 보여 줄 알파벳 한 글자 */
  initial: string
  avatarColor: AvatarColor
  isMe?: boolean
  isLead?: boolean
  items: TimelineItem[]
}
export type Part = { id: string; name: string; color: PartColor; members: Member[] }
/** 캘린더에서 세우는 계획. 종류는 없고 대상만 다르다. partId가 없으면 팀 전체의 계획이다 (12/28 준현) */
export type Plan = {
  id: string
  partId?: string
  title: string
  start: string
  end: string
}

/** 캘린더 위에서 소개하는 팀. 기간은 나중에 정할 수 있다 */
export type Team = {
  name: string
  initial: string
  title: string
  intro?: string
  period?: { start: string; end: string }
}

/** 파트장이면 "디자인 파트장", 아니면 "디자인" */
export const describeRole = (part: Part, member: Member) => (member.isLead ? `${part.name} 파트장` : part.name)

/** 타임라인을 보는 폭. 주는 사람마다 할 일, 일은 오늘의 시간. 팀과 파트의 계획(월)은 캘린더 메뉴에서 본다 */
export type Period = "day" | "week"

export const PERIODS: { id: Period; label: string }[] = [
  { id: "day", label: "일" },
  { id: "week", label: "주" },
]

/** 마지막에 본 폭을 기억하는 쿠키 이름. 서버가 읽어서 처음부터 그 화면으로 그린다 */
export const PERIOD_COOKIE = "tenet-period"

export const toPeriod = (value: unknown) => PERIODS.find(({ id }) => id === value)?.id

export function rememberPeriod(period: Period) {
  document.cookie = `${PERIOD_COOKIE}=${period}; path=/; max-age=31536000; samesite=lax`
}

// 하루 칸 너비의 비율. 1440 화면에서 평일 148px, 주말 86px
const DAY_WEIGHTS = [148, 148, 148, 148, 148, 86, 86]
const TOTAL = DAY_WEIGHTS.reduce((sum, weight) => sum + weight, 0)

/** 한 주에서 day번째 날이 시작하는 위치(%). 7이면 오른쪽 끝 */
export const dayOffset = (day: number) =>
  (DAY_WEIGHTS.slice(0, day).reduce((sum, weight) => sum + weight, 0) / TOTAL) * 100

/** 한 주의 가로 위치(%)가 몇 번째 날인지. 밖으로 나가면 끝 날로 맞춘다 */
export function dayAt(percent: number) {
  const day = DAY_WEIGHTS.findIndex((_, index) => percent < dayOffset(index + 1))
  return day < 0 ? 6 : day
}

export type Placement = {
  left: number
  right: number
  startsBefore: boolean
  endsAfter: boolean
}

/** 기간이 그 주 안에서 차지하는 자리. 그 주에 없으면 null */
export function placeInWeek(item: { start: string; end: string }, weekStart: string): Placement | null {
  const from = diffDays(weekStart, item.start)
  const to = diffDays(weekStart, item.end)
  if (to < 0 || from > 6) return null
  return {
    left: dayOffset(Math.max(from, 0)),
    right: 100 - dayOffset(Math.min(to, 6) + 1),
    startsBefore: from < 0,
    endsAfter: to > 6,
  }
}

/** 겹치는 일은 아래 줄로 내린다. 업무를 먼저, 요청을 그 아래에, 지금 그리고 있는 칸을 맨 뒤에 둔다 */
export function layoutLanes<Item extends { type?: string; start: string; end: string }>(
  items: Item[],
  weekStart: string
): (Item & Placement)[][] {
  const order = { request: 1, draft: 2 } as Record<string, number>
  const rank = ({ type = "" }: Item) => order[type] ?? 0
  const lanes: (Item & Placement)[][] = []
  const sorted = [...items].sort(
    (a, b) => rank(a) - rank(b) || a.start.localeCompare(b.start)
  )
  for (const item of sorted) {
    const place = placeInWeek(item, weekStart)
    if (!place) continue
    const lane = lanes.find((placed) =>
      placed.every((other) => item.end < other.start || item.start > other.end)
    )
    if (lane) lane.push({ ...item, ...place })
    else lanes.push([{ ...item, ...place }])
  }
  return lanes
}

/** 업무와 그 담당자, 파트를 같이 찾는다 */
export function findItem(parts: Part[], id: string | null) {
  for (const part of parts)
    for (const member of part.members) {
      const item = member.items.find((candidate) => candidate.id === id)
      if (item) return { item, member, part }
    }
  return null
}

const mapMembers = (parts: Part[], change: (member: Member) => TimelineItem[]) =>
  parts.map((part) => ({
    ...part,
    members: part.members.map((member) => ({ ...member, items: change(member) })),
  }))

export const addItem = (parts: Part[], memberId: string, item: TimelineItem) =>
  mapMembers(parts, (member) => (member.id === memberId ? [...member.items, item] : member.items))

export const removeItem = (parts: Part[], id: string) =>
  mapMembers(parts, (member) => member.items.filter((item) => item.id !== id))

export const updateItem = (parts: Part[], id: string, patch: Partial<TimelineItem>) =>
  mapMembers(parts, (member) => member.items.map((item) => (item.id === id ? { ...item, ...patch } : item)))

/** 시작이 마감보다 늦어지면 길이를 지키며 마감을 같이 옮기고, 마감이 시작보다 빠르면 하루짜리로 맞춘다 */
export function changePeriod(
  { start, end }: { start: string; end: string },
  change: { start: string } | { end: string }
) {
  if ("end" in change) return { start: change.end < start ? change.end : start, end: change.end }
  return {
    start: change.start,
    end: change.start > end ? addDays(change.start, diffDays(start, end)) : end,
  }
}

/** 요청 마감일의 처음 값. 업무를 시작하기 하루 전이고, 그날이 지났으면 오늘이다 */
export function defaultRequestDue({ start }: TimelineItem, today: string) {
  const dayBefore = addDays(start, -1)
  if (dayBefore < today) return { due: today, reason: "오늘" }
  return { due: dayBefore, reason: `${dayBefore === today ? "오늘 · " : ""}업무 시작 하루 전` }
}

/** 마감이 지난 업무에만 붙는 설명 */
export const describeLate = ({ end, status }: TimelineItem, today: string) =>
  status !== "done" && end < today ? `${diffDays(end, today)}일 지남` : undefined
