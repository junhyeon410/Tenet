import type { Metadata } from "next"
import { AppShell } from "@/components/app-shell"
import { TimelineView } from "@/components/timeline/timeline-view"
import { mockNotificationExamples, mockNotifications, mockPushExamples } from "@/lib/mock/notifications"
import { mockRequestExamples, mockRequests } from "@/lib/mock/requests"
import { MOCK_TODAY, mockClosedParts, mockMe, mockParts, mockSprint, mockTeam } from "@/lib/mock/timeline"

export const metadata: Metadata = { title: "타임라인 · Tenet" }

// S-10 타임라인, S-11 보드(?view=board). 지금은 예시 데이터만 보여 준다.
// 주소 뒤에 ?example=이름, ?notifications=이름, ?push=이름을 붙이면 그 상태의 요청이나 알림을 열어 둔다 (/dev/requests에 목록이 있다)
export default async function TimelinePage({ searchParams }: PageProps<"/timeline">) {
  const { example, notifications, push, view } = await searchParams
  const name = typeof example === "string" && Object.hasOwn(mockRequestExamples, example) ? example : ""
  const opened = name ? mockRequestExamples[name].request : null

  const alerts =
    typeof notifications === "string" && Object.hasOwn(mockNotificationExamples, notifications)
      ? mockNotificationExamples[notifications]
      : null

  const consent = typeof push === "string" && Object.hasOwn(mockPushExamples, push) ? mockPushExamples[push] : null

  return (
    <AppShell team={mockTeam} me={mockMe} current="timeline">
      <TimelineView
        key={`${name}-${alerts?.label ?? ""}-${consent?.label ?? ""}`}
        parts={mockParts}
        requests={opened ? mockRequests.map((request) => (request.id === opened.id ? opened : request)) : mockRequests}
        notifications={alerts?.items ?? mockNotifications}
        openNotifications={alerts?.status ?? consent?.panel}
        pushExample={consent?.consent}
        openRequestId={opened?.id}
        initialView={view === "board" ? "board" : "timeline"}
        sprint={mockSprint}
        today={MOCK_TODAY}
        closedParts={mockClosedParts}
      />
      <p className="pointer-events-none fixed bottom-20 left-22 rounded-full bg-bg-emphasis px-3 py-1 text-label-sm text-text-secondary">
        예시 데이터
      </p>
    </AppShell>
  )
}
