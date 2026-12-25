import type { Metadata } from "next"
import { LoginScreen } from "@/app/login/login-screen"
import { EntryLayout } from "@/components/entry/entry-card"

export const metadata: Metadata = { title: "로그인 · Tenet" }

// S-01 로그인. 구글에서 실패하고 돌아오면 주소에 ?error가 붙는다
export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { error } = await searchParams
  return (
    <EntryLayout>
      <LoginScreen hasFailed={error !== undefined} />
    </EntryLayout>
  )
}
