import { useId, useState, type FormEvent, type ReactNode } from "react"
import { Icon } from "@/components/icon"
import { Banner } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { DateField } from "@/components/ui/date-input"
import { Dialog } from "@/components/ui/dialog"
import { FormControl, Textarea, TextInput } from "@/components/ui/field"
import { IconButton } from "@/components/ui/icon-button"
import { describeFromToday, formatWithWeekday } from "@/lib/date"
import { describeDueFromTask, toWebLink, type TeamRequest } from "@/lib/request"

type DialogProps<Value> = {
  /** "앱 아이콘 최종 파일 · 도윤 (iOS)" */
  description: string
  finalFocus: () => HTMLElement | null
  /** 실패하면 false. 창과 쓴 내용은 그대로 둔다 */
  onSubmit: (value: Value) => Promise<boolean>
  onClose: () => void
}

/** 요청에 답하는 창들이 같이 쓰는 틀: 보내기, 실패 안내, 다시 시도 */
function RequestDialog({
  title,
  description,
  submitLabel,
  isDanger,
  canSubmit,
  finalFocus,
  onSubmit,
  onClose,
  children,
}: Omit<DialogProps<never>, "onSubmit"> & {
  title: string
  submitLabel: string
  isDanger?: boolean
  canSubmit: boolean
  onSubmit: () => Promise<boolean>
  children: (id: string) => ReactNode
}) {
  const id = useId()
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle")
  const isEnabled = canSubmit && status !== "sending"

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!isEnabled) return
    setStatus("sending")
    if (await onSubmit()) onClose()
    else setStatus("failed")
  }

  return (
    <Dialog
      title={title}
      description={description}
      finalFocus={finalFocus}
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>취소</Button>
          <Button type="submit" form={`${id}-form`} variant={isDanger ? "danger" : "primary"} disabled={!isEnabled}>
            {status === "failed" ? "다시 시도" : submitLabel}
          </Button>
        </>
      }
    >
      <form id={`${id}-form`} noValidate onSubmit={submit} className="flex flex-col gap-6">
        {children(id)}
      </form>
      {status === "failed" && <Banner title="보내지 못했어요" description="쓴 내용은 그대로 있어요." />}
    </Dialog>
  )
}

/** M-03 날짜 조정 제안 */
export function AdjustDialog({
  request,
  taskStart,
  today,
  onSubmit,
  ...props
}: DialogProps<{ due: string; reason?: string }> & { request: TeamRequest; taskStart?: string; today: string }) {
  // 제안을 받고 다시 제안할 때는 받은 날짜에서 시작한다
  const initialDue = request.proposal?.due ?? request.due ?? ""
  const [due, setDue] = useState(initialDue)
  const [reason, setReason] = useState("")

  return (
    <RequestDialog
      {...props}
      title="날짜 조정 제안"
      submitLabel="제안 보내기"
      canSubmit={due !== initialDue}
      onSubmit={() => onSubmit({ due, reason: reason.trim() || undefined })}
    >
      {(id) => (
        <>
          <div className="flex flex-col gap-2">
            <p className="text-label-md text-text-secondary">현재 마감일</p>
            <p className="text-body-md">{request.due ? formatWithWeekday(request.due) : "미정"}</p>
          </div>
          <FormControl label="새 마감일" htmlFor={`${id}-due`}>
            <DateField id={`${id}-due`} value={due} min={today} onChange={setDue} />
            {taskStart && (
              <p className="text-label-sm text-text-tertiary">{describeDueFromTask(due, taskStart)}</p>
            )}
          </FormControl>
          <FormControl label="이유 (선택)" htmlFor={`${id}-reason`}>
            <Textarea
              id={`${id}-reason`}
              placeholder="날짜를 바꾸는 이유"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
            />
          </FormControl>
        </>
      )}
    </RequestDialog>
  )
}

/** 마감일이 미정인 요청을 수락하기 전에 날짜를 정한다. 보드에서 [수락]에 놓았을 때 뜬다 */
export function DueDialog({
  taskStart,
  today,
  onSubmit,
  ...props
}: DialogProps<string> & { taskStart?: string; today: string }) {
  const [due, setDue] = useState("")
  return (
    <RequestDialog {...props} title="마감일 정하기" submitLabel="수락" canSubmit={due !== ""} onSubmit={() => onSubmit(due)}>
      {(id) => (
        <FormControl label="마감일" htmlFor={`${id}-due`}>
          <DateField id={`${id}-due`} value={due} min={today} placeholder="날짜 선택" onChange={setDue} />
          {due && (
            <p className="text-label-sm text-text-tertiary">
              {taskStart ? describeDueFromTask(due, taskStart) : describeFromToday(due, today)}
            </p>
          )}
        </FormControl>
      )}
    </RequestDialog>
  )
}

/** 이유를 꼭 써야 하는 창. M-02 거절과 수정 요청이 같이 쓴다 */
export function ReasonDialog({
  label,
  placeholder,
  hint,
  onSubmit,
  ...props
}: DialogProps<string> & {
  title: string
  submitLabel: string
  isDanger?: boolean
  label: string
  placeholder: string
  hint: string
}) {
  const [reason, setReason] = useState("")
  return (
    <RequestDialog {...props} canSubmit={reason.trim() !== ""} onSubmit={() => onSubmit(reason.trim())}>
      {(id) => (
        <FormControl label={label} htmlFor={`${id}-reason`}>
          <Textarea
            id={`${id}-reason`}
            required
            placeholder={placeholder}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          />
          <p className="text-label-sm text-text-tertiary">{hint}</p>
        </FormControl>
      )}
    </RequestDialog>
  )
}

const MAX_FILE_MB = 20

/** M-04 전달하기. 링크나 파일이 하나는 있어야 한다. 파일은 아직 올리지 않고 이름만 남긴다(mock) */
export function DeliverDialog({
  onSubmit,
  ...props
}: DialogProps<{ link?: string; files?: string[]; memo?: string }> & { title: string }) {
  const [link, setLink] = useState("")
  const [files, setFiles] = useState<string[]>([])
  const [tooBig, setTooBig] = useState<string[]>([])
  const [memo, setMemo] = useState("")
  const [isLinkLeft, setIsLinkLeft] = useState(false)

  const url = toWebLink(link)
  const isLinkWrong = link.trim() !== "" && url === null

  const addFiles = (added: File[]) => {
    const isBig = (file: File) => file.size > MAX_FILE_MB * 1024 * 1024
    setTooBig(added.filter(isBig).map((file) => file.name))
    const names = added.filter((file) => !isBig(file)).map((file) => file.name)
    setFiles((prev) => [...new Set([...prev, ...names])])
  }

  return (
    <RequestDialog
      {...props}
      submitLabel="전달하기"
      canSubmit={!isLinkWrong && (url !== null || files.length > 0)}
      onSubmit={() =>
        onSubmit({
          link: url ?? undefined,
          files: files.length > 0 ? files : undefined,
          memo: memo.trim() || undefined,
        })
      }
    >
      {(id) => (
        <>
          <FormControl label="링크" htmlFor={`${id}-link`}>
            <TextInput
              id={`${id}-link`}
              type="url"
              autoComplete="off"
              placeholder="https://"
              value={link}
              aria-invalid={isLinkWrong && isLinkLeft}
              aria-describedby={isLinkWrong && isLinkLeft ? `${id}-link-error` : undefined}
              onChange={(event) => setLink(event.target.value)}
              onBlur={() => setIsLinkLeft(true)}
              className="aria-invalid:border-border-danger"
            />
            {isLinkWrong && isLinkLeft && <FieldError id={`${id}-link-error`}>링크 주소를 확인해 주세요</FieldError>}
          </FormControl>
          <div role="group" aria-labelledby={`${id}-files`} className="flex flex-col items-start gap-2">
            <p id={`${id}-files`} className="text-label-md text-text-secondary">
              파일
            </p>
            {files.length > 0 && (
              <ul className="flex w-full flex-col">
                {files.map((name) => (
                  <li key={name} className="flex items-center gap-2 text-body-md">
                    <span className="min-w-0 flex-1 truncate">{name}</span>
                    <IconButton
                      icon="close"
                      label={`${name} 빼기`}
                      onClick={() => setFiles((prev) => prev.filter((other) => other !== name))}
                    />
                  </li>
                ))}
              </ul>
            )}
            {/* 버튼 모양 위에 투명한 파일 입력을 덮는다 */}
            <span className="relative inline-flex h-8 items-center rounded-md border border-border-subtle bg-bg-control px-3 text-label-md hover:bg-bg-control-hover has-focus-visible:outline-2 has-focus-visible:outline-border-focus">
              <span aria-hidden="true">파일 선택</span>
              <input
                type="file"
                multiple
                aria-label="파일 선택"
                onChange={(event) => {
                  addFiles([...(event.target.files ?? [])])
                  event.target.value = ""
                }}
                className="absolute inset-0 size-full cursor-pointer opacity-0 file:cursor-pointer"
              />
            </span>
            {tooBig.length > 0 ? (
              <FieldError>
                {tooBig.join(", ")}: {MAX_FILE_MB}MB가 넘어요. 링크로 전달해 주세요
              </FieldError>
            ) : (
              <p className="text-label-sm text-text-tertiary">하나에 {MAX_FILE_MB}MB까지</p>
            )}
          </div>
          <FormControl label="메모 (선택)" htmlFor={`${id}-memo`}>
            <Textarea
              id={`${id}-memo`}
              placeholder="참고할 내용"
              value={memo}
              onChange={(event) => setMemo(event.target.value)}
            />
          </FormControl>
        </>
      )}
    </RequestDialog>
  )
}

function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="flex items-start gap-1 text-label-sm wrap-anywhere text-text-danger">
      <Icon name="alert" />
      <span>{children}</span>
    </p>
  )
}
