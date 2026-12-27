import type { AppNotification } from "@/lib/notification"
import type { PushConsent } from "@/lib/push-consent"

// ⚠️ 전부 예시 데이터(mock). DB를 연결하면 이 파일을 지운다. 내용은 Figma 알림 시안과 같다. 최근 것이 위.
export const mockNotifications: AppNotification[] = [
  { id: "n1", kind: "delivered", requestId: "r2", actorId: "minji", date: "2026-12-09", time: "오전 10:20", isRead: false },
  {
    id: "n2",
    kind: "requested",
    requestId: "q2",
    actorId: "yerin",
    toPart: "디자인",
    note: "12월 11일 마감",
    date: "2026-12-09",
    time: "오전 9:28",
    isRead: false,
  },
  { id: "n3", kind: "dueSoon", requestId: "q1", note: "아직 수락 전", date: "2026-12-09", time: "오전 9:00", isRead: false },
  {
    id: "n4",
    kind: "message",
    requestId: "r2",
    actorId: "minji",
    note: "3번째 장은 두 줄로 줄여도 괜찮을까요?",
    date: "2026-12-08",
    time: "오후 5:40",
    isRead: true,
  },
  {
    id: "n5",
    kind: "requested",
    requestId: "q1",
    actorId: "doyun",
    note: "12월 10일 마감",
    date: "2026-12-08",
    time: "오후 3:10",
    isRead: true,
  },
  {
    id: "n6",
    kind: "accepted",
    requestId: "r2",
    actorId: "minji",
    note: "12월 9일 마감",
    date: "2026-12-07",
    time: "오전 11:02",
    isRead: true,
  },
]

/** 상태마다 화면을 바로 열어 보기 위한 예시. /dev/requests에서 고른다 */
export const mockNotificationExamples: Record<
  string,
  { label: string; status: "ready" | "loading" | "error"; items: AppNotification[] }
> = {
  list: { label: "알림 목록", status: "ready", items: mockNotifications },
  empty: { label: "알림이 없을 때", status: "ready", items: [] },
  error: { label: "불러오지 못했을 때", status: "error", items: mockNotifications },
  loading: { label: "불러오는 중", status: "loading", items: mockNotifications },
}

/** 알림 동의 상태. panel이 있으면 알림 패널을 같이 열어 둔다 */
export const mockPushExamples: Record<string, { label: string; consent: PushConsent; panel?: "ready" }> = {
  ask: { label: "처음 들어왔을 때 동의 창", consent: "ask" },
  waiting: { label: "브라우저 허용 창이 떠 있을 때", consent: "waiting" },
  off: { label: "[나중에]를 눌렀을 때", consent: "off", panel: "ready" },
  blocked: { label: "브라우저에서 차단했을 때", consent: "blocked", panel: "ready" },
}
