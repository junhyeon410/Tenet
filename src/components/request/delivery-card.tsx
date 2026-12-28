import { Icon } from "@/components/icon"
import { linkHost, type Delivery } from "@/lib/request"
import { cn } from "@/lib/utils"

export const deliveryTitle = ({ memo, files, link }: Delivery) => memo || files?.[0] || (link ? linkHost(link) : "")

/** Figma "DeliveryCard". 전달받은 결과물. 링크가 있으면 카드 전체가 링크다 */
export function DeliveryCard({ delivery, caption }: { delivery: Delivery; caption: string }) {
  const title = deliveryTitle(delivery)
  // 제목으로 쓴 파일 이름은 다시 적지 않는다
  const files = delivery.files?.filter((file) => file !== title) ?? []
  const className = "flex shrink-0 items-center gap-3 rounded-md border border-border-field p-3"
  const content = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-bg-brand-subtle text-icon-brand">
        <Icon name={delivery.link ? "link" : "paste"} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1 wrap-anywhere">
        <span className="text-title-sm">{title}</span>
        <span className="text-label-sm text-text-secondary">{caption}</span>
        {files.length > 0 && <span className="text-label-sm text-text-secondary">파일: {files.join(", ")}</span>}
      </span>
    </>
  )

  if (!delivery.link) return <div className={className}>{content}</div>
  return (
    <a
      href={delivery.link}
      target="_blank"
      rel="noreferrer"
      className={cn(
        className,
        "hover:bg-bg-hover focus-visible:outline-2 focus-visible:outline-border-focus active:bg-bg-pressed"
      )}
    >
      {content}
      <Icon name="external" />
      <span className="sr-only">새 탭에서 열기</span>
    </a>
  )
}
