/** 일에서 쓰는 할 일 하나. 시각은 자정부터 센 분이다 (오전 10:00 = 600) */
export type Todo = {
  id: string
  memberId: string
  date: string
  title: string
  /** 없으면 아직 시간을 안 정한 일. 시간을 정해야 팀에 보인다 */
  time?: TimeRange
  memo?: string
  /** 시간 대신 보이는 설명 */
  note?: string
  /** 여럿이 하는 회의는 파트 색을 쓰지 않는다 */
  isMeeting?: boolean
  isDone?: boolean
}

export type TimeRange = { start: number; end: number }

export const DAY_MINUTES = 24 * 60
/** 끌 때 맞춰지는 간격 */
export const STEP = 30

const half = (minutes: number) => (minutes < DAY_MINUTES / 2 ? "오전" : "오후")
const clock = (minutes: number) =>
  `${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2, "0")}`

/** 오전 10:00. 하루의 끝은 "자정" */
export const formatTime = (minutes: number) =>
  minutes === DAY_MINUTES ? "자정" : `${half(minutes)} ${clock(minutes)}`

/** 오후 2:00 ~ 4:00. 오전에서 오후로 넘어가면 뒤에도 쓴다 */
export const formatTimeRange = ({ start, end }: TimeRange) =>
  `${formatTime(start)} ~ ${end < DAY_MINUTES && half(start) === half(end) ? clock(end) : formatTime(end)}`

/** 오전 9시 */
export const formatHour = (hour: number) => `${half(hour * 60)} ${hour % 12 || 12}시`

/** 시작을 옮기면 길이를 지키고, 끝이 시작보다 빨라지면 가장 짧은 길이로 맞춘다 */
export function changeTime({ start, end }: TimeRange, change: { start: number } | { end: number }): TimeRange {
  if ("end" in change) return { start: Math.min(start, change.end - STEP), end: change.end }
  return { start: change.start, end: Math.min(change.start + end - start, DAY_MINUTES) }
}

/** 시간을 정한 일을 시간 순서로 먼저, 안 정한 일은 넣은 순서대로 뒤에 */
export const sortTodos = (todos: Todo[]) =>
  [...todos].sort((a, b) => (a.time?.start ?? DAY_MINUTES) - (b.time?.start ?? DAY_MINUTES))

/** 시간이 겹치는 일은 칸을 나눠 나란히 둔다. index번째 칸, count는 나눈 칸 수 */
export function layoutTimes<Item extends { time: TimeRange }>(items: Item[]) {
  const placed: (Item & { index: number; count: number })[] = []
  let group: typeof placed = []
  let groupEnd = 0
  const close = () => {
    const count = Math.max(...group.map(({ index }) => index)) + 1
    placed.push(...group.map((item) => ({ ...item, count })))
    group = []
  }
  for (const item of [...items].sort((a, b) => a.time.start - b.time.start)) {
    if (group.length > 0 && item.time.start >= groupEnd) close()
    let index = 0
    while (group.some((other) => other.index === index && other.time.end > item.time.start)) index++
    groupEnd = group.length === 0 ? item.time.end : Math.max(groupEnd, item.time.end)
    group.push({ ...item, index, count: 1 })
  }
  if (group.length > 0) close()
  return placed
}
