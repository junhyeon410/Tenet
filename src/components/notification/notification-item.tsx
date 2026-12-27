import { Icon } from "@/components/icon"
import { MemberAvatar } from "@/components/member-avatar"
import { UrgentChip } from "@/components/ui/urgent-chip"
import { cn } from "@/lib/utils"

/** Figma "NotificationItem". 안 읽은 알림은 점과 밝은 글자로 구분한다 */
export function NotificationItem({
  id,
  actor,
  message,
  detail,
  time,
  isRead,
  isUrgent,
  onOpen,
}: {
  id: string
  /** 없으면 사람 대신 달력 아이콘 */
  actor?: string
  message: string
  detail: string
  time: string
  isRead: boolean
  isUrgent?: boolean
  onOpen: () => void
}) {
  return (
    <button
      id={id}
      type="button"
      onClick={onOpen}
      className="flex w-full cursor-pointer items-start gap-3 rounded-lg p-3 text-left hover:bg-bg-hover active:bg-bg-pressed focus-visible:outline-2 focus-visible:outline-border-focus"
    >
      {actor ? (
        <MemberAvatar name={actor} size={32} />
      ) : (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-bg-emphasis">
          <Icon name="calendar" />
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className={cn("text-label-md wrap-anywhere", isRead && "text-text-secondary")}>
          {isUrgent && (
            <span className="mr-1.5">
              <UrgentChip />
            </span>
          )}
          {message}
        </span>
        <span className={cn("truncate text-label-sm", isRead ? "text-text-tertiary" : "text-text-secondary")}>
          {detail}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-2 pt-0.5 text-label-sm text-text-tertiary">
        {time}
        {!isRead && (
          <span className="size-2 rounded-full bg-icon-brand">
            <span className="sr-only">안 읽음</span>
          </span>
        )}
      </span>
    </button>
  )
}
