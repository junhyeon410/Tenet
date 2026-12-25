// 날짜는 "2026-12-09" 글자로만 다룬다. 시간대에 따라 하루가 밀리지 않게 UTC로 계산한다
const DAY = 86_400_000

const toTime = (iso: string) => Date.parse(`${iso}T00:00:00Z`)

export const addDays = (iso: string, days: number) =>
  new Date(toTime(iso) + days * DAY).toISOString().slice(0, 10)

export const diffDays = (from: string, to: string) => Math.round((toTime(to) - toTime(from)) / DAY)

/** 0 = 월요일 … 6 = 일요일 */
export const weekdayIndex = (iso: string) => (new Date(toTime(iso)).getUTCDay() + 6) % 7

export const startOfWeek = (iso: string) => addDays(iso, -weekdayIndex(iso))

export const dayOfMonth = (iso: string) => Number(iso.slice(8))

export const formatMonth = (iso: string) => `${iso.slice(0, 4)}년 ${Number(iso.slice(5, 7))}월`

/** 12/9 */
export const formatShort = (iso: string) => `${Number(iso.slice(5, 7))}/${dayOfMonth(iso)}`

/** 12월 9일 */
export const formatLong = (iso: string) => `${Number(iso.slice(5, 7))}월 ${dayOfMonth(iso)}일`

export const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"]

/** 12월 9일 (수) */
export const formatWithWeekday = (iso: string) => `${formatLong(iso)} (${WEEKDAYS[weekdayIndex(iso)]})`
