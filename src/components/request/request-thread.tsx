import { useEffect, useRef } from "react"
import { MemberAvatar } from "@/components/member-avatar"
import type { Message } from "@/lib/request"

/** 요청에 달린 대화. 끝나거나 거절된 요청은 읽기만 한다 */
export function RequestThread({
  messages,
  nameOf,
  closedText,
}: {
  messages: Message[]
  nameOf: (memberId: string) => string
  /** 있으면 더 쓸 수 없다는 안내를 보여 준다 */
  closedText?: string
}) {
  // 새 메시지를 보내면 그 자리까지 내려간다. 처음 열 때는 맨 위에 둔다
  const last = useRef<HTMLLIElement>(null)
  const count = useRef(messages.length)
  useEffect(() => {
    if (messages.length > count.current) last.current?.scrollIntoView({ block: "nearest" })
    count.current = messages.length
  }, [messages.length])

  return (
    <section aria-label="대화" className="flex flex-col gap-2 border-t pt-6">
      <h3 className="text-title-sm">대화{messages.length > 0 && ` ${messages.length}`}</h3>
      {messages.length > 0 && (
        <ul className="flex flex-col gap-2">
          {messages.map((message, index) => (
            <Comment
              key={message.id}
              ref={index === messages.length - 1 ? last : undefined}
              name={nameOf(message.authorId)}
              message={message}
            />
          ))}
        </ul>
      )}
      {closedText ? (
        <p className="text-label-sm text-text-tertiary">{closedText}</p>
      ) : (
        messages.length === 0 && <p className="text-body-md text-text-tertiary">아직 대화가 없어요</p>
      )}
    </section>
  )
}

// Figma "Comment"
function Comment({
  ref,
  name,
  message,
}: {
  ref?: React.Ref<HTMLLIElement>
  name: string
  message: Message
}) {
  return (
    <li ref={ref} className="flex gap-3 py-3">
      <MemberAvatar name={name} size={32} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="flex items-center gap-1.5 text-label-md">
          {name}
          <span className="text-label-sm text-text-tertiary">{message.at}</span>
        </p>
        <p className="text-body-md wrap-anywhere whitespace-pre-line">{message.body}</p>
      </div>
    </li>
  )
}
