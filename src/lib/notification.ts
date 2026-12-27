import { addDays, formatWithWeekday } from "@/lib/date"

/** dueSoon은 사람이 아니라 Tenet이 보내는 마감 하루 전 알림 */
export type NotificationKind =
  | "requested"
  | "accepted"
  | "adjusted"
  | "declined"
  | "delivered"
  | "message"
  | "dueSoon"

export type AppNotification = {
  id: string
  kind: NotificationKind
  requestId: string
  /** 알림을 일으킨 사람. dueSoon에는 없다 */
  actorId?: string
  /** 파트로 온 요청이면 그 파트 이름 */
  toPart?: string
  /** 요청 이름 뒤에 붙는 설명 */
  note?: string
  date: string
  /** "오전 10:20"처럼 화면에 보이는 글자 */
  time: string
  isRead: boolean
}

/** 누가 무엇을 했는지 한 줄 */
export function describeNotification({ kind, toPart }: AppNotification, actor: string) {
  const who = `${actor} 님이`
  switch (kind) {
    case "requested":
      return toPart ? `${who} ${toPart} 파트에 요청했어요` : `${who} 요청했어요`
    case "accepted":
      return `${who} 수락했어요`
    case "adjusted":
      return `${who} 날짜 조정을 제안했어요`
    case "declined":
      return `${who} 거절했어요`
    case "delivered":
      return `${who} 전달했어요`
    case "message":
      return `${who} 메시지를 보냈어요`
    case "dueSoon":
      return "내일 마감이에요"
  }
}

/** 오늘, 어제, 12월 7일 (월)로 묶는다. 받은 순서는 그대로 둔다 */
export function groupByDay(notifications: AppNotification[], today: string) {
  const groups: { date: string; title: string; items: AppNotification[] }[] = []
  for (const item of notifications) {
    const last = groups.at(-1)
    if (last?.date === item.date) last.items.push(item)
    else {
      const title =
        item.date === today ? "오늘" : item.date === addDays(today, -1) ? "어제" : formatWithWeekday(item.date)
      groups.push({ date: item.date, title, items: [item] })
    }
  }
  return groups
}
