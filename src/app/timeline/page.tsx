import type { Metadata } from "next"
import { cookies } from "next/headers"
import { TimelineView } from "@/components/timeline/timeline-view"
import { MOCK_TODAY, mockClosedParts, mockMe, mockParts, mockPlans, mockTeam } from "@/lib/mock/timeline"
import { PERIOD_COOKIE, toPeriod } from "@/lib/timeline"

export const metadata: Metadata = { title: "타임라인 · Tenet" }

// S-10 타임라인(?period=week·month). 지금은 예시 데이터만 보여 준다.
export default async function TimelinePage() {
  const savedPeriod = toPeriod((await cookies()).get(PERIOD_COOKIE)?.value) ?? "week"

  return (
    <>
      <TimelineView
        team={mockTeam}
        me={mockMe}
        parts={mockParts}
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
