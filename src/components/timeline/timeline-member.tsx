import { MemberAvatar } from "@/components/member-avatar"

// Figma "TimelineMember"
export function TimelineMember({ name, isMe }: { name: string; isMe?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <MemberAvatar name={name} />
      <span className="truncate text-label-md">
        {name}
        {isMe && " (나)"}
      </span>
    </div>
  )
}
