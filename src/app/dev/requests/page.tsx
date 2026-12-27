import type { Metadata } from "next"
import Link from "next/link"
import { mockNotificationExamples, mockPushExamples } from "@/lib/mock/notifications"
import { mockRequestExamples } from "@/lib/mock/requests"

// 개발 확인용 페이지: 요청 상세(P-02)와 알림(P-06)을 상태마다 바로 열어 본다
export const metadata: Metadata = { title: "요청 상세 상태" }

export default function RequestStatesPage() {
  return (
    <main className="mx-auto flex max-w-180 flex-col gap-6 px-6 py-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-title-xl">요청 상세 상태</h1>
        <p className="text-body-md text-text-secondary">
          누르면 타임라인에서 그 상태의 화면이 열려요. 전부 예시 데이터예요.
        </p>
      </div>
      <ExampleList
        param="example"
        examples={Object.entries(mockRequestExamples).map(([name, { label, request }]) => ({
          name,
          label,
          detail: request.title,
        }))}
      />
      <h2 className="text-title-lg">알림 상태</h2>
      <ExampleList
        param="notifications"
        examples={Object.entries(mockNotificationExamples).map(([name, { label }]) => ({ name, label }))}
      />
      <h2 className="text-title-lg">알림 동의</h2>
      <ExampleList
        param="push"
        examples={Object.entries(mockPushExamples).map(([name, { label }]) => ({ name, label }))}
      />
    </main>
  )
}

function ExampleList({
  param,
  examples,
}: {
  param: string
  examples: { name: string; label: string; detail?: string }[]
}) {
  return (
    <LinkList links={examples.map(({ name, ...example }) => ({ href: `/timeline?${param}=${name}`, ...example }))} />
  )
}

function LinkList({ links }: { links: { href: string; label: string; detail?: string }[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {links.map(({ href, label, detail }) => (
        <li key={href}>
          <Link
            href={href}
            className="flex min-h-11 items-center gap-3 rounded-md border border-border-default bg-bg-control px-4 py-3 hover:bg-bg-control-hover focus-visible:outline-2 focus-visible:outline-border-focus"
          >
            <span className="flex-1 text-label-md">{label}</span>
            {detail && <span className="text-label-sm text-text-tertiary">{detail}</span>}
          </Link>
        </li>
      ))}
    </ul>
  )
}
