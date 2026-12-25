import { diffDays } from "@/lib/date"

export type PartColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export type TimelineItem = {
  id: string
  /** 업무 / 수락한 요청 / 부재 */
  type: "task" | "request" | "absence"
  title: string
  start: string
  end: string
  isDone?: boolean
}

export type Member = { id: string; name: string; photo?: string; isMe?: boolean; items: TimelineItem[] }
export type Part = { id: string; name: string; color: PartColor; members: Member[] }
export type Sprint = { name: string; start: string; end: string }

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

export type PlacedItem = TimelineItem & Placement

/** 겹치는 일은 아래 줄로 내린다. 업무를 먼저, 요청을 그 아래에 둔다 */
export function layoutLanes(items: TimelineItem[], weekStart: string): PlacedItem[][] {
  const lanes: PlacedItem[][] = []
  const sorted = [...items].sort(
    (a, b) =>
      Number(a.type === "request") - Number(b.type === "request") || a.start.localeCompare(b.start)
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
