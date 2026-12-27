import { diffDays } from "@/lib/date"

export type PartColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export type TaskStatus = "planned" | "inProgress" | "done"

export type TimelineItem = {
  id: string
  /** 업무 / 부재 */
  type: "task" | "absence"
  title: string
  start: string
  end: string
  /** 없으면 예정 */
  status?: TaskStatus
  memo?: string
}

export type Member = { id: string; name: string; isMe?: boolean; items: TimelineItem[] }
export type Part = { id: string; name: string; color: PartColor; members: Member[] }
/** 월에서 세우는 계획. 스프린트와 마일스톤은 팀 전체, part는 파트 하나의 것이고 partId가 있다 */
export type Plan = {
  id: string
  kind: "sprint" | "milestone" | "part"
  partId?: string
  title: string
  start: string
  end: string
}

/** 타임라인을 보는 폭. 월은 팀과 파트의 계획, 주는 사람마다 할 일 */
export type Period = "week" | "month"

export const PERIODS: { id: Period; label: string }[] = [
  { id: "week", label: "주" },
  { id: "month", label: "월" },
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

/** 겹치는 일은 아래 줄로 내린다 */
export function layoutLanes<Item extends { start: string; end: string }>(
  items: Item[],
  weekStart: string
): (Item & Placement)[][] {
  const lanes: (Item & Placement)[][] = []
  const sorted = [...items].sort((a, b) => a.start.localeCompare(b.start))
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
