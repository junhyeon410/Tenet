import { useEffect } from "react"
import { MemberAvatar } from "@/components/member-avatar"
import { SidePanel } from "@/components/side-panel"
import { Button } from "@/components/ui/button"
import { describeRole, type Part } from "@/lib/timeline"

const buttonId = (memberId: string) => `request-to-${memberId}`

/** 팀원. 어느 화면에서든 위쪽 버튼으로 열고, 사람에게 바로 요청할 수 있다 (12/28 준현) */
export function MembersPanel({
  parts,
  focusedId,
  onRequest,
  onClose,
}: {
  parts: Part[]
  /** 요청 만들기에서 돌아왔을 때 포커스를 둘 사람 */
  focusedId?: string
  onRequest: (memberId: string) => void
  onClose: () => void
}) {
  useEffect(() => {
    if (focusedId) document.getElementById(buttonId(focusedId))?.focus()
  }, [focusedId])

  const count = parts.reduce((sum, part) => sum + part.members.length, 0)
  return (
    <SidePanel title={`팀원 ${count}명`} onClose={onClose}>
      <ul className="-mx-2 -mt-2 flex flex-col gap-1">
        {parts.flatMap((part) =>
          part.members.map((member) => (
            // Figma "MemberRow". [요청하기]는 마우스를 올리거나 키보드로 옮겨 가면 보인다
            <li
              key={member.id}
              className="group flex h-15 items-center gap-3 rounded-md px-2 focus-within:bg-bg-hover hover:bg-bg-hover"
            >
              <MemberAvatar name={member.name} size={40} />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="truncate text-label-md">
                  {member.name}
                  {member.isMe && " (나)"}
                </p>
                <p className="truncate text-label-sm text-text-tertiary">{describeRole(part, member)}</p>
              </div>
              {!member.isMe && (
                <Button
                  id={buttonId(member.id)}
                  aria-label={`${member.name} 님에게 요청하기`}
                  onClick={() => onRequest(member.id)}
                  className="relative opacity-0 group-hover:opacity-100 after:absolute after:inset-x-0 after:-inset-y-1.5 focus-visible:opacity-100"
                >
                  요청하기
                </Button>
              )}
            </li>
          ))
        )}
      </ul>
    </SidePanel>
  )
}
