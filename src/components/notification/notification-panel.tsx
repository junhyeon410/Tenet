import { useEffect, useRef } from "react"
import { Icon } from "@/components/icon"
import { NotificationItem } from "@/components/notification/notification-item"
import { SidePanel } from "@/components/side-panel"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { NOT_READY } from "@/lib/not-ready"
import { describeNotification, groupByDay, type AppNotification } from "@/lib/notification"
import { findMember, type TeamRequest } from "@/lib/request"
import type { Part } from "@/lib/timeline"

export type NotificationStatus = "ready" | "loading" | "error"

const itemId = (id: string) => `notification-${id}`

/** P-06 알림. 상세 패널과 같은 자리에 열리고, 알림을 누르면 그 요청으로 바뀐다 */
export function NotificationPanel({
  notifications,
  status,
  requests,
  parts,
  today,
  focusedId,
  onOpen,
  onReadAll,
  onRetry,
  onClose,
}: {
  notifications: AppNotification[]
  status: NotificationStatus
  requests: TeamRequest[]
  parts: Part[]
  today: string
  /** 요청에서 돌아왔을 때 포커스를 둘 알림 */
  focusedId?: string
  onOpen: (notification: AppNotification) => void
  onReadAll: () => void
  onRetry: () => void
  onClose: () => void
}) {
  const listRef = useRef<HTMLDivElement>(null)
  const hasUnread = status === "ready" && notifications.some((notification) => !notification.isRead)

  useEffect(() => {
    if (focusedId) document.getElementById(itemId(focusedId))?.focus()
  }, [focusedId])

  return (
    <SidePanel
      title="알림"
      onClose={onClose}
      actions={
        <>
          {hasUnread && (
            <Button
              variant="invisible"
              onClick={() => {
                onReadAll()
                // 누르면 버튼이 사라지므로 포커스를 목록으로 옮긴다
                listRef.current?.focus()
              }}
            >
              모두 읽음
            </Button>
          )}
          <IconButton icon="settings" label="알림 설정" {...NOT_READY} />
        </>
      }
    >
      {renderBody()}
    </SidePanel>
  )

  function renderBody() {
    if (status === "loading")
      return (
        <div role="status" className="-mx-3">
          <span className="sr-only">알림을 불러오는 중</span>
          {["w-38", "w-48", "w-30", "w-42", "w-35"].map((width) => (
            <div key={width} aria-hidden="true" className="flex gap-3 p-3">
              <span className="size-8 rounded-full bg-bg-emphasis" />
              <span className="flex flex-col gap-2 pt-1">
                <span className={`h-3 rounded-sm bg-bg-emphasis ${width}`} />
                <span className="h-2 w-50 rounded-sm bg-bg-emphasis" />
              </span>
            </div>
          ))}
        </div>
      )
    if (status === "error")
      return (
        <div role="alert" className="flex flex-1 flex-col items-center justify-center gap-1">
          <Icon name="alert" className="text-icon-danger" />
          <p className="text-title-sm">알림을 불러오지 못했어요</p>
          <p className="text-body-md text-text-tertiary">인터넷 연결을 확인해 주세요</p>
          <Button className="mt-3" onClick={onRetry}>
            다시 시도
          </Button>
        </div>
      )
    if (notifications.length === 0)
      return (
        <div className="flex flex-1 flex-col items-center justify-center gap-1">
          <p className="text-title-sm">알림이 없어요</p>
          <p className="text-body-md text-text-tertiary">요청이 오거나 상태가 바뀌면 여기에 모여요</p>
        </div>
      )
    return (
      <div ref={listRef} tabIndex={-1} className="-mx-3 flex flex-col gap-4 outline-none">
        {groupByDay(notifications, today).map(({ date, title, items }) => (
          <section key={date} className="flex flex-col gap-1">
            <h3 className="px-3 text-label-sm text-text-tertiary">{title}</h3>
            <ul>
              {items.map((item) => {
                const actor = item.actorId && (findMember(parts, item.actorId)?.member.name ?? "나간 팀원")
                const request = requests.find((candidate) => candidate.id === item.requestId)
                return (
                  <li key={item.id} className="not-last:mb-1">
                    <NotificationItem
                      id={itemId(item.id)}
                      actor={actor}
                      message={describeNotification(item, actor ?? "")}
                      detail={[request?.title, item.note].filter(Boolean).join(" · ")}
                      time={item.time}
                      isRead={item.isRead}
                      onOpen={() => onOpen(item)}
                    />
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    )
  }
}
