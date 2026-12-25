import { MemberAvatar } from "@/components/member-avatar"

// Figma "TimelineMember"
export function TimelineMember({ name, photo, isMe }: { name: string; photo?: string; isMe?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <MemberAvatar name={name} photo={photo} />
      <span className="truncate text-label-md">
        {name}
        {isMe && " (나)"}
      </span>
    </div>
  )
}
