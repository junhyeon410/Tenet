import type { Metadata } from "next"
import { EntryLayout } from "@/components/entry/entry-card"
import { TeamSetup } from "@/components/entry/team-setup"

export const metadata: Metadata = { title: "팀 만들기 · Tenet" }

// S-03 팀 만들기: 정보 → 파트 → 초대
export default function StartPage() {
  return (
    <EntryLayout>
      <TeamSetup />
    </EntryLayout>
  )
}
