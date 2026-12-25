import type { Metadata } from "next"
import { EntryLayout } from "@/components/entry/entry-card"
import { ExpiredInvite, JoinTeam, OpenOnPc } from "@/components/entry/join-team"
import { MOCK_INVITE_CODE, mockInviter } from "@/lib/mock/invite"
import { mockParts, mockTeam } from "@/lib/mock/timeline"

export const metadata: Metadata = { title: "초대 · Tenet" }

// S-02 초대 참여. 단톡방에서 바로 누르면 휴대폰으로 열리므로, 손가락으로 쓰는 좁은 화면에는 PC 안내를 보여 준다
export default async function JoinPage({ params }: PageProps<"/join/[code]">) {
  const { code } = await params
  if (code !== MOCK_INVITE_CODE)
    return (
      <EntryLayout>
        <ExpiredInvite />
      </EntryLayout>
    )
  return (
    <EntryLayout>
      <div className="contents pointer-coarse:max-lg:hidden">
        <JoinTeam teamName={mockTeam.name} inviter={mockInviter} parts={mockParts} />
      </div>
      <div className="hidden pointer-coarse:max-lg:contents">
        <OpenOnPc path={`/join/${code}`} />
      </div>
    </EntryLayout>
  )
}
