"use client"

import { useRouter } from "next/navigation"
import { LoginCard } from "@/components/entry/login-card"

export function LoginScreen({ hasFailed }: { hasFailed: boolean }) {
  const router = useRouter()
  return <LoginCard hasFailed={hasFailed} onLogin={() => router.push("/start")} />
}
