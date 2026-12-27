import { useState, useSyncExternalStore } from "react"

/**
 * 컴퓨터 알림(푸시)을 받을지. 브라우저가 기억하는 허용 여부가 기준이다.
 * ask: 아직 안 물었다 · waiting: 브라우저 허용 창이 떠 있다 · off: [나중에]를 눌렀다 · blocked: 브라우저에서 차단했다
 */
export type PushConsent = "ask" | "waiting" | "off" | "blocked" | "on" | "unsupported"

// ⚠️ DB를 연결하기 전이라 이 브라우저에만 기억한다
const LATER_KEY = "tenet-push-later"
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function subscribe(listener: () => void) {
  listeners.add(listener)
  // 주소창에서 허용 여부를 바꾸면 화면도 따라 바뀐다
  let permission: PermissionStatus | undefined
  let isActive = true
  navigator.permissions
    ?.query({ name: "notifications" })
    .then((status) => {
      if (!isActive) return
      permission = status
      status.addEventListener("change", listener)
    })
    .catch(() => {})
  return () => {
    isActive = false
    listeners.delete(listener)
    permission?.removeEventListener("change", listener)
  }
}

function readConsent(): PushConsent {
  if (!("Notification" in window)) return "unsupported"
  if (Notification.permission === "granted") return "on"
  if (Notification.permission === "denied") return "blocked"
  return hasSaidLater() ? "off" : "ask"
}

// 저장 공간을 막아 둔 브라우저에서도 화면이 멈추지 않게 한다
function hasSaidLater() {
  try {
    return localStorage.getItem(LATER_KEY) !== null
  } catch {
    return true
  }
}

function rememberLater() {
  try {
    localStorage.setItem(LATER_KEY, "1")
  } catch {}
}

/** example을 주면 버튼을 누르기 전까지 그 상태로 보인다 (확인용) */
export function usePushConsent(example: PushConsent | null) {
  const saved = useSyncExternalStore(subscribe, readConsent, () => "unsupported" as const)
  const [shown, setShown] = useState(example)

  const later = () => {
    rememberLater()
    setShown(example ? "off" : null)
    notify()
  }
  const request = async () => {
    setShown("waiting")
    try {
      const result = await Notification.requestPermission()
      // 고르지 않고 창을 닫으면 [나중에]와 같다
      if (result === "default") rememberLater()
    } catch {
      rememberLater()
    }
    setShown(null)
    notify()
  }
  return { consent: shown ?? saved, request, later }
}
