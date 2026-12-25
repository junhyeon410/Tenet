import { useRef, useState, type KeyboardEvent } from "react"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { NOT_READY } from "@/lib/not-ready"

// Figma "Composer". 길게 쓰면 다섯 줄까지 늘어나고 그 뒤로는 안에서 스크롤된다.
// Enter로 보내고 Shift+Enter로 줄을 바꾼다
export function Composer({ onSend }: { onSend: (body: string) => Promise<boolean> }) {
  const [text, setText] = useState("")
  const [isSending, setIsSending] = useState(false)
  const input = useRef<HTMLTextAreaElement>(null)
  const canSend = text.trim() !== "" && !isSending

  // 보내지 못하면 쓴 내용을 그대로 둔다
  const send = async () => {
    if (!canSend) return
    setIsSending(true)
    if (await onSend(text.trim())) setText("")
    setIsSending(false)
    input.current?.focus()
  }
  const onKeyDown = (event: KeyboardEvent) => {
    // 한글을 조합하는 중에 누른 Enter는 글자를 확정하는 키라 넘긴다
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
    event.preventDefault()
    send()
  }

  return (
    <div className="shrink-0 border-t px-6 py-3">
      <div className="flex flex-col gap-3 rounded-md border border-border-field bg-bg-muted pt-3 pr-2 pb-2 pl-3 has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-1 has-[textarea:focus-visible]:outline-border-focus">
        <textarea
          ref={input}
          aria-label="메시지"
          rows={1}
          placeholder="메시지 입력"
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={onKeyDown}
          className="field-sizing-content max-h-27.5 w-full resize-none text-body-md placeholder:text-text-tertiary outline-none"
        />
        <div className="flex items-center">
          <IconButton size="small" icon="plus" label="파일 첨부" {...NOT_READY} />
          <IconButton size="small" icon="paste" label="이미지 붙여넣기" {...NOT_READY} />
          <IconButton size="small" icon="link" label="링크 추가" {...NOT_READY} />
          <Button
            size="small"
            disabled={!canSend}
            onClick={send}
            className="ml-auto text-label-sm-strong"
          >
            보내기
          </Button>
        </div>
      </div>
    </div>
  )
}
