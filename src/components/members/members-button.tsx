import type { ComponentProps } from "react"
import { MemberAvatar } from "@/components/member-avatar"
import type { Member } from "@/lib/timeline"
import { cn } from "@/lib/utils"

const SHOWN = 3

// Figma "MembersButton". 보이는 높이는 32, 누르는 영역은 44다
export function MembersButton({
  members,
  isOpen,
  ...props
}: Omit<ComponentProps<"button">, "children" | "className"> & { members: Member[]; isOpen: boolean }) {
  return (
    <button
      type="button"
      aria-label={`팀원 ${members.length}명`}
      aria-expanded={isOpen}
      className={cn(
        "relative flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-2 after:absolute after:inset-x-0 after:-inset-y-1.5 hover:bg-bg-hover active:bg-bg-pressed focus-visible:outline-2 focus-visible:outline-border-focus",
        isOpen && "bg-bg-selected"
      )}
      {...props}
    >
      <span className="flex -space-x-1.5">
        {members.slice(0, SHOWN).map((member) => (
          <MemberAvatar key={member.id} name={member.name} className="ring-2 ring-bg-canvas" />
        ))}
      </span>
      <span className="text-label-md text-text-secondary">{members.length}</span>
    </button>
  )
}
