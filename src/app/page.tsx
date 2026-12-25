import { redirect } from "next/navigation"

// 로그인을 연결하면, 이미 로그인한 사람은 자기 팀 타임라인으로 보낸다
export default function Home() {
  redirect("/login")
}
