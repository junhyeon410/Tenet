import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Figma "action-card". 지금 내가 할 일 한 줄과 버튼. 메시지 입력칸 바로 위에 고정된다 (12/26 준현)
export function RequestActionCard({
  title,
  description,
  field,
  children,
}: {
  title: string
  description?: string
  /** 버튼을 누르기 전에 채울 칸 */
  field?: ReactNode
  children: ReactNode
}) {
  return (
    <section
      aria-label="내가 할 일"
      className="flex flex-col gap-3 rounded-lg border border-border-strong bg-bg-control p-4"
    >
      <div className="flex flex-col gap-1">
        <p className="text-label-md">{title}</p>
        {description && <p className="text-label-sm text-text-tertiary">{description}</p>}
      </div>
      {field}
      <div className="flex gap-2">{children}</div>
    </section>
  )
}

/** 카드 안 버튼. 카드 바탕이 밝아서 보조 버튼도 한 단계 밝다 */
export function ActionButton({ variant, className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      size="large"
      variant={variant}
      className={cn(
        "min-w-0 flex-1 px-2",
        variant !== "primary" &&
          "border-border-strong bg-bg-emphasis hover:bg-bg-segment-selected active:bg-bg-control-pressed",
        "disabled:border-transparent disabled:bg-bg-disabled",
        className
      )}
      {...props}
    />
  )
}
