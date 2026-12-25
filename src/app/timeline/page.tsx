import type { Metadata } from "next"
import { AppShell } from "@/components/app-shell"
import { TimelineView } from "@/components/timeline/timeline-view"
import { MOCK_TODAY, mockClosedParts, mockMe, mockParts, mockSprint, mockTeam } from "@/lib/mock/timeline"

export const metadata: Metadata = { title: "타임라인 · Tenet" }

// S-10 타임라인. 지금은 예시 데이터만 보여 준다
export default function TimelinePage() {
  return (
    <AppShell team={mockTeam} me={mockMe} current="timeline">
      <TimelineView parts={mockParts} sprint={mockSprint} today={MOCK_TODAY} closedParts={mockClosedParts} />
      <p className="pointer-events-none fixed bottom-20 left-22 rounded-full bg-bg-emphasis px-3 py-1 text-label-sm text-text-secondary">
        예시 데이터
      </p>
    </AppShell>
  )
}
