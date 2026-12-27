import type { Metadata } from "next"
import { cookies } from "next/headers"
import { TimelineView } from "@/components/timeline/timeline-view"
import { mockRequestExamples, mockRequests } from "@/lib/mock/requests"
import { MOCK_TODAY, mockClosedParts, mockMe, mockParts, mockPlans, mockTeam } from "@/lib/mock/timeline"
import { PERIOD_COOKIE, toPeriod } from "@/lib/timeline"

export async function generateMetadata({ searchParams }: PageProps<"/timeline">): Promise<Metadata> {
  return { title: (await searchParams).view === "board" ? "보드 · Tenet" : "타임라인 · Tenet" }
}

// S-10 타임라인(?period=week·month), S-11 보드(?view=board). 지금은 예시 데이터만 보여 준다.
// 주소 뒤에 ?example=이름을 붙이면 그 상태의 요청을 열어 둔다 (/dev/requests에 목록이 있다)
export default async function TimelinePage({ searchParams }: PageProps<"/timeline">) {
  const { example } = await searchParams
  const name = typeof example === "string" && Object.hasOwn(mockRequestExamples, example) ? example : ""
  const opened = name ? mockRequestExamples[name].request : null

  const savedPeriod = toPeriod((await cookies()).get(PERIOD_COOKIE)?.value) ?? "week"

  return (
    <>
      <TimelineView
        team={mockTeam}
        me={mockMe}
        key={name}
        parts={mockParts}
        requests={opened ? mockRequests.map((request) => (request.id === opened.id ? opened : request)) : mockRequests}
        openRequestId={opened?.id}
        plans={mockPlans}
        savedPeriod={savedPeriod}
        today={MOCK_TODAY}
        closedParts={mockClosedParts}
      />
      <p className="pointer-events-none fixed bottom-20 left-22 rounded-full bg-bg-emphasis px-3 py-1 text-label-sm text-text-secondary">
        예시 데이터
      </p>
    </>
  )
}
