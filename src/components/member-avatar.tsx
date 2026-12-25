import Image from "next/image"
import { cn } from "@/lib/utils"

// Figma "MemberAvatar". 사진이 없으면 이름 첫 글자를 쓴다. 옆에 이름이 같이 나오므로 대체 글은 비운다
export function MemberAvatar({
  name,
  photo,
  size = 24,
}: {
  name: string
  photo?: string
  size?: 24 | 32
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-bg-emphasis text-label-sm text-text-primary",
        size === 32 ? "size-8" : "size-6"
      )}
    >
      {photo ? <Image src={photo} alt="" width={size} height={size} /> : name.slice(0, 1)}
    </span>
  )
}
