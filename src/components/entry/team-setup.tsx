"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { EntryCard, EntryHeading } from "@/components/entry/entry-card"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import { ChipToggle } from "@/components/ui/chip"
import { CopyButton } from "@/components/ui/copy-button"
import { DateField } from "@/components/ui/date-input"
import { FormControl, TextInput } from "@/components/ui/field"
import { MOCK_INVITE_CODE } from "@/lib/mock/invite"
import { cn } from "@/lib/utils"

const COMMON_PARTS = ["기획", "디자인", "iOS", "안드로이드", "서버", "웹", "마케팅"]
const STEPS = [1, 2, 3] as const

/** S-03 팀 만들기. ⚠️ 아직 저장하지 않는다. 끝나면 예시 팀의 타임라인으로 간다 */
export function TeamSetup() {
  const router = useRouter()
  const [step, setStep] = useState<(typeof STEPS)[number]>(1)
  const [name, setName] = useState("")
  const [start, setStart] = useState("")
  const [end, setEnd] = useState("")
  const [options, setOptions] = useState(COMMON_PARTS)
  const [parts, setParts] = useState(COMMON_PARTS.slice(0, 5))
  const [myParts, setMyParts] = useState<string[]>([])
  const [hasCopyFailed, setHasCopyFailed] = useState(false)

  // 단계가 바뀌면 화면 낭독기와 키보드가 새 단계의 처음부터 시작한다
  const card = useRef<HTMLFormElement>(null)
  const lastStep = useRef(step)
  useEffect(() => {
    if (lastStep.current !== step) card.current?.focus()
    lastStep.current = step
  }, [step])

  const togglePart = (part: string) => {
    setParts((prev) => options.filter((option) => (option === part ? !prev.includes(part) : prev.includes(option))))
    setMyParts((prev) => prev.filter((mine) => mine !== part))
  }
  const addPart = (part: string) => {
    if (!options.includes(part)) setOptions((prev) => [...prev, part])
    if (!parts.includes(part)) setParts((prev) => [...prev, part])
  }
  const toggleMyPart = (part: string) =>
    setMyParts((prev) => (prev.includes(part) ? prev.filter((mine) => mine !== part) : [...prev, part]))
  const changeStart = (next: string) => {
    setStart(next)
    if (end && next > end) setEnd(next)
  }

  const canGoNext = step === 1 ? name.trim() !== "" : step === 2 ? myParts.length > 0 : true
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!canGoNext) return
    if (step === 3) router.push("/install")
    else setStep(step === 1 ? 2 : 3)
  }
  const invitation = () =>
    `${name.trim()}에 초대해요.\nPC에서 링크를 열고 내 파트를 골라 주세요.\n${window.location.origin}/join/${MOCK_INVITE_CODE}`

  return (
    <EntryCard>
      <form ref={card} tabIndex={-1} onSubmit={submit} className="flex flex-col gap-6 outline-none">
        <div className="flex items-center gap-2">
          <div aria-hidden="true" className="flex gap-1">
            {STEPS.map((item) => (
              <span key={item} className={cn("h-1 w-10 rounded-full", item <= step ? "bg-text-primary" : "bg-bg-emphasis")} />
            ))}
          </div>
          <p className="text-label-sm text-text-tertiary">
            <span className="sr-only">단계 </span>
            {step} / {STEPS.length}
          </p>
        </div>
        {step === 1 && (
          <>
            <EntryHeading title="프로젝트 정보" description="팀원에게 이 이름으로 보여요" />
            <FormControl label="프로젝트 이름" htmlFor="project-name">
              <TextInput
                id="project-name"
                value={name}
                maxLength={40}
                placeholder="SOPT 앱잼 · 팀 Tenet"
                onChange={(event) => setName(event.target.value)}
              />
            </FormControl>
            <div className="flex gap-3">
              <FormControl label="시작일 (선택)" htmlFor="project-start">
                <DateField id="project-start" value={start} placeholder="날짜 선택" onChange={changeStart} />
              </FormControl>
              <FormControl label="종료일 (선택)" htmlFor="project-end">
                <DateField id="project-end" value={end} min={start} placeholder="날짜 선택" onChange={setEnd} />
              </FormControl>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <EntryHeading title="파트" description="파트마다 타임라인 카드가 하나씩 생겨요" />
            <PartGroup label="우리 팀 파트">
              {options.map((part) => (
                <ChipToggle key={part} isSelected={parts.includes(part)} onClick={() => togglePart(part)}>
                  {part}
                </ChipToggle>
              ))}
              <AddPart onAdd={addPart} />
            </PartGroup>
            {parts.length > 0 && (
              <PartGroup label="내 파트">
                {parts.map((part) => (
                  <ChipToggle key={part} isSelected={myParts.includes(part)} onClick={() => toggleMyPart(part)}>
                    {part}
                  </ChipToggle>
                ))}
              </PartGroup>
            )}
          </>
        )}
        {step === 3 && (
          <>
            <EntryHeading title="팀원 초대" description="링크를 받은 사람은 자기 파트를 골라 들어와요" />
            <div className="flex flex-col gap-2">
              <h2 className="text-label-md text-text-secondary">초대 문구</h2>
              <div className="flex flex-col gap-3 rounded-lg border border-border-default bg-bg-canvas p-4">
                <p className="text-body-md whitespace-pre-line wrap-anywhere select-text">{invitation()}</p>
                <CopyButton
                  label="초대 문구 복사"
                  text={invitation}
                  size="large"
                  onFail={() => setHasCopyFailed(true)}
                />
              </div>
              {hasCopyFailed && <CopyFailed />}
            </div>
          </>
        )}
        <div className="flex justify-end gap-2">
          {step > 1 && (
            <Button size="large" onClick={() => setStep(step === 3 ? 2 : 1)}>
              이전
            </Button>
          )}
          <Button type="submit" variant="primary" size="large" disabled={!canGoNext}>
            {step === 3 ? "시작하기" : "다음"}
          </Button>
        </div>
      </form>
    </EntryCard>
  )
}

function PartGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={`${label}, 하나 이상 선택`} className="flex flex-col gap-2">
      <p className="flex items-center gap-2 text-label-md text-text-secondary">
        {label}
        <span className="text-label-sm text-text-tertiary">하나 이상 선택</span>
      </p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

/** [직접 추가]를 누르면 그 자리에 입력칸이 열린다. Enter로 넣고 Esc로 닫는다 */
function AddPart({ onAdd }: { onAdd: (part: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null)

  const finish = (part: string) => {
    if (part.trim()) onAdd(part.trim())
    setDraft(null)
  }
  if (draft === null)
    return (
      <Button variant="invisible" onClick={() => setDraft("")}>
        <Icon name="plus" />
        직접 추가
      </Button>
    )
  return (
    <TextInput
      autoFocus
      aria-label="추가할 파트 이름"
      placeholder="파트 이름"
      className="w-30"
      maxLength={12}
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={() => finish(draft)}
      onKeyDown={(event) => {
        // 한글을 조합하는 중의 Enter는 글자를 확정하는 것이라 넘긴다
        if (event.nativeEvent.isComposing) return
        if (event.key === "Enter") {
          event.preventDefault()
          finish(draft)
        }
        if (event.key === "Escape") setDraft(null)
      }}
    />
  )
}

export function CopyFailed() {
  return (
    <p role="alert" className="flex items-center gap-2 text-label-sm text-text-danger">
      <Icon name="alert" />
      복사하지 못했어요. 글자를 직접 선택해 복사해 주세요
    </p>
  )
}
