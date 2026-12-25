"use client"

import { useState } from "react"
import { EntryCard } from "@/components/entry/entry-card"
import { GoogleButton } from "@/components/entry/google-button"
import { Banner } from "@/components/ui/banner"
import { mockSendRequest } from "@/lib/mock/send-request"

/** S-01 로그인. ⚠️ 아직 구글에 연결하지 않았다. 누르면 로그인한 것으로 친다 */
export function LoginCard({ hasFailed: initialFailed = false, onLogin }: { hasFailed?: boolean; onLogin: () => void }) {
  const [status, setStatus] = useState<"idle" | "pending" | "failed">(initialFailed ? "failed" : "idle")

  const login = async () => {
    setStatus("pending")
    try {
      await mockSendRequest()
      onLogin()
    } catch {
      setStatus("failed")
    }
  }

  return (
    <EntryCard isNarrow>
      <div className="flex flex-col gap-2">
        <h1 className="text-title-xl">Tenet</h1>
        <p className="text-body-md text-text-secondary">요청이 어디서 멈춰 있는지 보이는 팀 타임라인</p>
      </div>
      {status === "failed" && <Banner title="로그인하지 못했어요" description="잠시 뒤 다시 시도해 주세요" />}
      <div className="flex flex-col gap-3">
        <GoogleButton onClick={login} disabled={status === "pending"} />
        <p className="text-center text-label-sm text-text-tertiary">
          계속하면 이용약관과 개인정보 처리방침에 동의하게 돼요
        </p>
      </div>
    </EntryCard>
  )
}
