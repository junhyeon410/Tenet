"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { EntryCard, EntryHeading, EntryNotice } from "@/components/entry/entry-card"
import { LoginCard } from "@/components/entry/login-card"
import { CopyFailed } from "@/components/entry/team-setup"
import { partColor } from "@/components/timeline/part-color"
import { Button, buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { CopyButton } from "@/components/ui/copy-button"
import type { Part } from "@/lib/timeline"
import { cn } from "@/lib/utils"

/** S-02 초대받아 들어오기: 로그인하고 내 파트만 고른다. ⚠️ 아직 저장하지 않는다 */
export function JoinTeam({ teamName, inviter, parts }: { teamName: string; inviter: string; parts: Part[] }) {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [myParts, setMyParts] = useState<string[]>([])

  if (!isLoggedIn) return <LoginCard onLogin={() => setIsLoggedIn(true)} />

  const submit = (event: FormEvent) => {
    event.preventDefault()
    router.push("/install")
  }
  return (
    <EntryCard>
      <form onSubmit={submit} className="flex flex-col gap-6">
        <EntryHeading title={teamName} description={`${inviter} 님이 초대했어요`} />
        <fieldset className="flex flex-col">
          <legend className="mb-2 flex items-center gap-2 text-label-md text-text-secondary">
            내 파트
            <span className="text-label-sm text-text-tertiary">하나 이상 선택</span>
          </legend>
          <div className="flex flex-col gap-1">
            {parts.map(({ id, name, color, members }) => (
              <label
                key={id}
                className="flex h-11 cursor-pointer items-center gap-3 rounded-md border border-border-default bg-bg-control px-3 hover:bg-bg-control-hover has-checked:border-border-field has-focus-visible:outline-2 has-focus-visible:outline-border-focus"
              >
                <Checkbox
                  checked={myParts.includes(id)}
                  onChange={({ target }) =>
                    setMyParts((prev) => (target.checked ? [...prev, id] : prev.filter((mine) => mine !== id)))
                  }
                />
                <span aria-hidden="true" className={cn("size-2.5 rounded-[2px]", partColor[color].bar)} />
                <span className="flex-1 text-label-md">{name}</span>
                <span className="truncate text-label-sm text-text-tertiary">
                  {members.map((member) => member.name).join(", ")}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <Button type="submit" variant="primary" size="large" className="self-end" disabled={myParts.length === 0}>
          들어가기
        </Button>
      </form>
    </EntryCard>
  )
}

/** 관리자가 링크를 새로 만들어서 이전 링크를 못 쓸 때 */
export function ExpiredInvite() {
  return (
    <EntryCard isNarrow>
      <EntryNotice icon="info" title="쓸 수 없는 초대 링크" description="팀 관리자에게 새 링크를 받아 주세요" />
      <Link href="/login" className={buttonVariants({ size: "large" })}>
        처음 화면으로
      </Link>
    </EntryCard>
  )
}

/** 휴대폰에서 링크를 열었을 때. 1차는 PC만 된다 */
export function OpenOnPc({ path }: { path: string }) {
  const [link, setLink] = useState("")
  return (
    <EntryCard isNarrow className="p-6">
      <EntryHeading
        title="PC에서 열어 주세요"
        description="Tenet은 지금 PC에서만 쓸 수 있어요. 링크를 복사해 PC 카톡이나 메일로 옮겨 주세요."
      />
      {link && (
        <div className="flex flex-col gap-2">
          <p className="text-body-md wrap-anywhere select-all">{link}</p>
          <CopyFailed />
        </div>
      )}
      <CopyButton
        label="링크 복사"
        text={() => window.location.origin + path}
        variant="primary"
        size="xlarge"
        onFail={() => setLink(window.location.origin + path)}
      />
    </EntryCard>
  )
}
