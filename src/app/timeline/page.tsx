import type { Metadata } from "next"
import { cookies } from "next/headers"
import { MembersProvider } from "@/components/member-avatar"
import { TimelineView } from "@/components/timeline/timeline-view"
import { mockNotificationExamples, mockNotifications, mockPushExamples } from "@/lib/mock/notifications"
import { mockRequestExamples, mockRequests } from "@/lib/mock/requests"
import { MOCK_NOW, MOCK_TODAY, mockClosedParts, mockMe, mockParts, mockPlans, mockTeam } from "@/lib/mock/timeline"
import { mockTodos } from "@/lib/mock/todos"
import { PERIOD_COOKIE, toPeriod } from "@/lib/timeline"

export async function generateMetadata({ searchParams }: PageProps<"/timeline">): Promise<Metadata> {
  const { view } = await searchParams
  const name = view === "board" ? "보드" : view === "calendar" ? "캘린더" : "타임라인"
  return { title: `${name} · Tenet` }
}

// S-10 타임라인(?period=day·week), S-11 보드(?view=board), S-15 캘린더(?view=calendar). 지금은 예시 데이터만 보여 준다.
// 주소 뒤에 ?example=이름, ?notifications=이름, ?push=이름을 붙이면 그 상태의 요청이나 알림을 열어 둔다 (/dev/requests에 목록이 있다)
export default async function TimelinePage({ searchParams }: PageProps<"/timeline">) {
  const { example, notifications, push } = await searchParams
  const name = typeof example === "string" && Object.hasOwn(mockRequestExamples, example) ? example : ""
  const opened = name ? mockRequestExamples[name].request : null

  const alerts =
    typeof notifications === "string" && Object.hasOwn(mockNotificationExamples, notifications)
      ? mockNotificationExamples[notifications]
      : null

  const consent = typeof push === "string" && Object.hasOwn(mockPushExamples, push) ? mockPushExamples[push] : null

  const savedPeriod = toPeriod((await cookies()).get(PERIOD_COOKIE)?.value) ?? "week"

  return (
    <MembersProvider parts={mockParts}>
      <TimelineView
        team={mockTeam}
        me={mockMe}
        key={`${name}-${alerts?.label ?? ""}-${consent?.label ?? ""}`}
        parts={mockParts}
        requests={opened ? mockRequests.map((request) => (request.id === opened.id ? opened : request)) : mockRequests}
        notifications={alerts?.items ?? mockNotifications}
        openNotifications={alerts?.status ?? consent?.panel}
        pushExample={consent?.consent}
        openRequestId={opened?.id}
        todos={mockTodos}
        plans={mockPlans}
        savedPeriod={savedPeriod}
        today={MOCK_TODAY}
        now={MOCK_NOW}
        closedParts={mockClosedParts}
      />
      <p className="pointer-events-none fixed bottom-20 left-22 rounded-full bg-bg-emphasis px-3 py-1 text-label-sm text-text-secondary">
        예시 데이터
      </p>
    </MembersProvider>
  )
}
