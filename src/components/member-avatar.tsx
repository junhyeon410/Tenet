"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { AvatarColor, Member, Part } from "@/lib/timeline"
import { cn } from "@/lib/utils"

const MembersContext = createContext<Member[]>([])

/** 이름만 아는 곳에서도 그 사람의 아바타를 그릴 수 있게 팀원을 알려 준다 */
export function MembersProvider({ parts, children }: { parts: Part[]; children: ReactNode }) {
  return <MembersContext value={parts.flatMap((part) => part.members)}>{children}</MembersContext>
}

const COLOR: Record<AvatarColor, string> = {
  1: "bg-avatar-1",
  2: "bg-avatar-2",
  3: "bg-avatar-3",
  4: "bg-avatar-4",
  5: "bg-avatar-5",
  6: "bg-avatar-6",
  7: "bg-avatar-7",
  8: "bg-avatar-8",
  9: "bg-avatar-9",
}
const SIZE = { 24: "size-6 text-label-sm", 32: "size-8 text-label-md", 40: "size-10 text-title-md" }

// Figma "MemberAvatar". 옆에 이름이 같이 나오므로 읽어 주지 않는다.
// 지금은 모두 알파벳이다. 구글 로그인을 연결하면 계정에 사진이 있는 사람은 사진을 보여 준다 (12/28 준현)
export function MemberAvatar({ name, size = 24, className }: { name: string; size?: 24 | 32 | 40; className?: string }) {
  const member = useContext(MembersContext).find((candidate) => candidate.name === name)
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full",
        member ? [COLOR[member.avatarColor], "text-text-on-brand"] : "bg-bg-emphasis text-text-primary",
        SIZE[size],
        className
      )}
    >
      {member?.initial ?? name.slice(0, 1)}
    </span>
  )
}
