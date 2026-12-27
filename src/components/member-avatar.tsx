import { cn } from "@/lib/utils"

// Figma "MemberAvatar". 이름 첫 글자를 쓴다. 옆에 이름이 같이 나오므로 읽어 주지 않는다
export function MemberAvatar({ name, size = 24 }: { name: string; size?: 24 | 32 }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-bg-emphasis text-text-primary",
        size === 32 ? "size-8 text-label-md" : "size-6 text-label-sm"
      )}
    >
      {name.slice(0, 1)}
    </span>
  )
}
