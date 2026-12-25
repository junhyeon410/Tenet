"use client"

import { useRef, useState } from "react"
import { Icon } from "@/components/icon"
import { CounterLabel } from "@/components/counter-label"
import { RequestBoard } from "@/components/board/request-board"
import { FilterSelect } from "@/components/filter-select"
import { NotificationPanel, type NotificationStatus } from "@/components/notification/notification-panel"
import { PushConsentDialog } from "@/components/notification/push-consent-dialog"
import { PartCard } from "@/components/timeline/part-card"
import { RequestCreatePanel, type NewRequest } from "@/components/request/request-create-panel"
import { RequestDetailPanel, type DialogName } from "@/components/request/request-detail-panel"
import { TaskCreatePanel, type NewTask } from "@/components/task/task-create-panel"
import { TaskDetailPanel } from "@/components/task/task-detail-panel"
import { TimelineSprintBar } from "@/components/timeline/timeline-sprint-bar"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { Toast, type ToastContent } from "@/components/ui/toast"
import { addDays, formatMonth, startOfWeek } from "@/lib/date"
import { mockSendRequest } from "@/lib/mock/send-request"
import { NOT_READY } from "@/lib/not-ready"
import type { AppNotification } from "@/lib/notification"
import { usePushConsent, type PushConsent } from "@/lib/push-consent"
import {
  addRequestBlocks,
  boardMoves,
  findMember,
  isOverdue,
  roleOf,
  stageOf,
  type BoardMove,
  type TeamRequest,
} from "@/lib/request"
import { addItem, findItem, removeItem, updateItem, type Part, type Sprint, type TimelineItem } from "@/lib/timeline"
import { cn } from "@/lib/utils"

type ViewName = "timeline" | "board"

const VIEWS: { id: ViewName | null; name: string }[] = [
  { id: "timeline", name: "타임라인" },
  { id: null, name: "캘린더" },
  { id: "board", name: "보드" },
]

/** S-10 타임라인과 S-11 보드. 같은 데이터를 탭으로 바꿔 보고, 옆 패널도 같이 쓴다 */
export function TimelineView({
  parts: initialParts,
  requests: initialRequests,
  notifications: initialNotifications,
  openNotifications = null,
  pushExample = null,
  openRequestId = null,
  initialView = "timeline",
  sprint,
  today,
  closedParts = [],
}: {
  parts: Part[]
  requests: TeamRequest[]
  notifications: AppNotification[]
  /** 처음부터 알림을 이 상태로 열어 둔다 */
  openNotifications?: NotificationStatus | null
  /** 알림 동의를 이 상태로 보여 준다 */
  pushExample?: PushConsent | null
  /** 처음부터 열어 둘 요청 */
  openRequestId?: string | null
  initialView?: ViewName
  sprint: Sprint
  today: string
  closedParts?: string[]
}) {
  const [view, setView] = useState(initialView)
  // 보드의 파트·사람 필터. ""이면 전체
  const [partId, setPartId] = useState("")
  const [personId, setPersonId] = useState("")
  // 보드에서 카드를 놓아서 연 창
  const [droppedDialog, setDroppedDialog] = useState<DialogName | null>(null)
  const [toast, setToast] = useState<(ToastContent & { id: string }) | null>(null)
  // 기본은 모든 파트가 같은 주를 본다. 카드의 ‹ ›를 누른 파트만 몇 주 떨어져 있는지 따로 기억한다
  const [weekStart, setWeekStart] = useState(() => startOfWeek(today))
  const [partWeeks, setPartWeeks] = useState<Record<string, number>>({})
  const [closed, setClosed] = useState(() => new Set(closedParts))
  // DB를 연결하기 전이라 고친 내용은 이 화면에만 남고, 새로고침하면 예시 데이터로 돌아간다
  const [parts, setParts] = useState(initialParts)
  const [requests, setRequests] = useState(initialRequests)
  // 업무나 요청의 id
  const [selectedId, setSelectedId] = useState(openRequestId)
  const [isCreating, setIsCreating] = useState(false)
  const [isRequesting, setIsRequesting] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [notificationStatus, setNotificationStatus] = useState<NotificationStatus>(openNotifications ?? "ready")
  const [isNotifying, setIsNotifying] = useState(openNotifications !== null)
  // 업무 패널이나 알림에서 연 요청이면 그곳. Esc를 누르면 여기로 돌아간다
  const [backTo, setBackTo] = useState<{ from: "task" | "notifications"; id: string } | null>(null)
  // 업무 패널이나 알림으로 돌아왔을 때 포커스를 둘 곳
  const [returnFocus, setReturnFocus] = useState<string>()
  const push = usePushConsent(pushExample)
  const meId = parts.flatMap((part) => part.members).find((member) => member.isMe)?.id ?? ""
  const me = findMember(parts, meId)
  const opener = useRef<HTMLElement | null>(null)

  const openTask = isCreating ? null : findItem(parts, selectedId)
  const openRequest = isCreating ? undefined : requests.find((request) => request.id === selectedId)
  const unreadCount = notifications.filter((notification) => !notification.isRead).length
  const isPanelOpen = isNotifying || isCreating || openTask !== null || openRequest !== undefined

  const person = findMember(parts, personId)
  const boardRequests = requests.filter(
    (request) =>
      stageOf(request) !== null &&
      (!partId || request.toPartId === partId || findMember(parts, request.fromId)?.part.id === partId) &&
      (!personId || roleOf(request, person) !== "other")
  )
  const openCount = boardRequests.filter((request) => request.status !== "confirmed").length
  const overdueCount = boardRequests.filter((request) => isOverdue(request, today)).length

  // 닫으면 패널을 열 때 눌렀던 곳으로 포커스를 돌려준다
  const rememberOpener = () => {
    opener.current = document.activeElement as HTMLElement | null
  }
  /** 패널에 보여 줄 것을 바꾼다. 이전 패널에서 쓰던 상태는 지운다 */
  const show = (id: string | null) => {
    setIsCreating(false)
    setIsRequesting(false)
    setIsNotifying(false)
    setBackTo(null)
    setReturnFocus(undefined)
    setDroppedDialog(null)
    setSelectedId(id)
  }
  const closePanel = () => {
    show(null)
    if (!isPanelOpen) return
    // 상태가 바뀌어 다른 열로 옮겨 간 카드는 새로 그려지므로 다시 찾는다
    if (opener.current?.isConnected) opener.current.focus()
    else if (selectedId) document.getElementById(`card-${selectedId}`)?.focus()
  }
  const selectItem = (id: string) => {
    rememberOpener()
    show(selectedId === id ? null : id)
  }
  const toggleNotifications = () => {
    if (isNotifying) return closePanel()
    rememberOpener()
    show(null)
    setIsNotifying(true)
  }
  const openNotification = ({ id, requestId }: AppNotification) => {
    setNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)))
    show(requestId)
    setBackTo({ from: "notifications", id })
  }
  const reloadNotifications = async () => {
    setNotificationStatus("loading")
    try {
      await mockSendRequest()
      setNotificationStatus("ready")
    } catch {
      setNotificationStatus("error")
    }
  }
  const createTask = ({ memberId, ...task }: NewTask) => {
    const id = crypto.randomUUID()
    setParts((prev) => addItem(prev, memberId, { id, type: "task", ...task }))
    show(id)
  }
  const sendRequest = async (task: TimelineItem, request: NewRequest) => {
    await mockSendRequest()
    const sent: TeamRequest = {
      ...request,
      id: crypto.randomUUID(),
      taskId: task.id,
      fromId: meId,
      status: "requested",
      sentAt: "방금",
      messages: [],
    }
    setRequests((prev) => [sent, ...prev])
    returnToTask("request-button")
  }
  const changeRequest = async (id: string, patch: Partial<TeamRequest>) => {
    await mockSendRequest()
    // 그 사이 다른 일을 했으면 앞의 이동은 더 되돌릴 수 없다
    setToast(null)
    setRequests((prev) => prev.map((request) => (request.id === id ? { ...request, ...patch } : request)))
  }
  /** 보드에서 카드를 다른 열에 놓았다. 바로 옮기고, 저장하지 못하면 되돌린다 */
  const moveRequest = async (request: TeamRequest, move: BoardMove) => {
    setToast(null)
    if ("dialog" in move) {
      rememberOpener()
      show(request.id)
      return setDroppedDialog(move.dialog)
    }
    const replace = (next: TeamRequest) =>
      setRequests((prev) => prev.map((candidate) => (candidate.id === next.id ? next : candidate)))
    replace({ ...request, ...move.patch })
    const showToast = (content: ToastContent) => setToast({ id: crypto.randomUUID(), ...content })
    const undo = async () => {
      setToast(null)
      try {
        await mockSendRequest()
        replace(request)
      } catch {
        showToast({
          tone: "danger",
          message: "되돌리지 못했어요",
          action: { label: "다시 시도", onSelect: undo },
        })
      }
    }
    try {
      await mockSendRequest()
      showToast({ message: move.done, action: { label: "되돌리기", onSelect: undo } })
    } catch {
      replace(request)
      showToast({
        tone: "danger",
        message: "옮기지 못했어요",
        action: { label: "다시 시도", onSelect: () => moveRequest(request, move) },
      })
    }
  }
  // 새로고침하거나 주소를 보내도 같은 탭이 열리게 한다
  const showView = (next: ViewName) => {
    setView(next)
    setToast(null)
    window.history.replaceState(null, "", next === "board" ? "?view=board" : window.location.pathname)
  }
  const returnToTask = (focus: string) => {
    setIsRequesting(false)
    setReturnFocus(focus)
  }
  // Esc는 한 단계씩 돌아간다
  const goBack = () => {
    if (openTask && isRequesting) return returnToTask("request-button")
    if (openRequest && backTo?.from === "task") {
      show(backTo.id)
      return setReturnFocus(openRequest.id)
    }
    if (openRequest && backTo?.from === "notifications") {
      show(null)
      setIsNotifying(true)
      return setReturnFocus(backTo.id)
    }
    closePanel()
  }

  // 위쪽 ‹ ›와 [오늘]은 모든 파트를 다시 같은 주로 맞춘다
  const showWeek = (next: string) => {
    setWeekStart(next)
    setPartWeeks({})
  }

  const toggle = (id: string) =>
    setClosed((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  return (
    <div
      className="relative flex min-h-0 flex-1"
      onKeyDown={(event) => event.key === "Escape" && !event.defaultPrevented && goBack()}
    >
      <div className="relative flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between px-6">
          <h1 className="text-title-lg">타임라인</h1>
          <div className="flex gap-2">
            <Button
              variant="primary"
              onClick={() => {
                rememberOpener()
                show(null)
                setIsCreating(true)
              }}
            >
              <Icon name="plus" />
              추가
            </Button>
            <div className="relative">
              <IconButton
                icon="bell"
                label={unreadCount > 0 ? `알림, 안 읽은 알림 ${unreadCount}개` : "알림"}
                aria-expanded={isNotifying}
                onClick={toggleNotifications}
                className={cn("text-icon-primary", isNotifying && "bg-bg-emphasis")}
              />
              {unreadCount > 0 && (
                <CounterLabel
                  count={unreadCount}
                  variant="primary"
                  className="pointer-events-none absolute -top-1 left-4"
                />
              )}
            </div>
          </div>
        </header>

        <div
          className={cn(
            "min-h-0 flex-1 border-t px-6 pt-4",
            // 보드는 열 이름이 위에 남도록 카드 자리만 스크롤한다
            view === "board" ? "flex flex-col" : "overflow-y-auto pb-10"
          )}
        >
          <div className="flex h-8 shrink-0 items-center gap-2">
            {view === "board" ? (
              <p aria-live="polite" className="flex items-center gap-2 text-title-xl">
                열린 요청 {openCount}건
                {overdueCount > 0 && <span className="text-label-md text-text-warning">{overdueCount}건 지남</span>}
              </p>
            ) : (
              <>
                <p aria-live="polite" className="text-title-xl">
                  {formatMonth(weekStart)}
                </p>
                <IconButton
                  icon="chevron-left"
                  label="모든 파트 이전 주"
                  variant="secondary"
                  onClick={() => showWeek(addDays(weekStart, -7))}
                />
                <IconButton
                  icon="chevron-right"
                  label="모든 파트 다음 주"
                  variant="secondary"
                  onClick={() => showWeek(addDays(weekStart, 7))}
                />
                <Button onClick={() => showWeek(startOfWeek(today))}>오늘</Button>
              </>
            )}
          </div>

          <div className="mt-3 flex h-10 shrink-0 justify-between border-b">
            <nav aria-label="보기 방식" className="-mb-px flex gap-5">
              {VIEWS.map(({ id, name }) =>
                id ? (
                  <button
                    key={name}
                    type="button"
                    aria-current={view === id ? "page" : undefined}
                    onClick={() => showView(id)}
                    className={cn(
                      "flex cursor-pointer items-center border-b-2 focus-visible:outline-2 focus-visible:outline-border-focus",
                      view === id
                        ? "border-text-primary text-title-sm"
                        : "border-transparent text-label-md text-text-tertiary hover:text-text-primary"
                    )}
                  >
                    {name}
                  </button>
                ) : (
                  <span
                    key={name}
                    role="link"
                    {...NOT_READY}
                    className="flex cursor-not-allowed items-center text-label-md text-text-tertiary"
                  >
                    {name}
                  </span>
                )
              )}
            </nav>
            {view === "board" ? (
              <div className="flex gap-2">
                <FilterSelect
                  label="파트"
                  allLabel="파트 전체"
                  value={partId}
                  options={parts.map((part) => ({ id: part.id, label: part.name }))}
                  onChange={setPartId}
                />
                <FilterSelect
                  label="사람"
                  allLabel="사람 전체"
                  value={personId}
                  // 나를 맨 위에 둔다
                  options={parts
                    .flatMap((part) => part.members)
                    .sort((a, b) => Number(b.isMe ?? false) - Number(a.isMe ?? false))
                    .map((member) => ({ id: member.id, label: member.isMe ? `${member.name} (나)` : member.name }))}
                  onChange={setPersonId}
                />
              </div>
            ) : (
              <div className="flex gap-2">
                <Button {...NOT_READY}>
                  파트 전체
                  <Icon name="chevron-down" className="text-icon-secondary" />
                </Button>
                <Button {...NOT_READY}>
                  업무 · 요청
                  <Icon name="chevron-down" className="text-icon-secondary" />
                </Button>
                <Button {...NOT_READY}>
                  <Icon name="filter" className="text-icon-secondary" />
                  필터
                </Button>
              </div>
            )}
          </div>

          {view === "board" ? (
            <RequestBoard
              requests={boardRequests}
              hasAnyRequest={requests.some((request) => stageOf(request) !== null)}
              parts={parts}
              today={today}
              selectedId={selectedId}
              movesOf={(request) => boardMoves(request, me, today)}
              onSelect={selectItem}
              onMove={moveRequest}
            />
          ) : (
            <>
              <div className="mt-3">
                <TimelineSprintBar sprint={sprint} weekStart={weekStart} />
              </div>

              <div className="mt-2 flex flex-col gap-3">
                {addRequestBlocks(parts, requests).map((part) => (
                  <PartCard
                    key={part.id}
                    part={part}
                    weekStart={addDays(weekStart, (partWeeks[part.id] ?? 0) * 7)}
                    today={today}
                    isOpen={!closed.has(part.id)}
                    selectedId={selectedId}
                    onToggle={() => toggle(part.id)}
                    onMove={(weeks) =>
                      setPartWeeks((prev) => ({ ...prev, [part.id]: (prev[part.id] ?? 0) + weeks }))
                    }
                    onSelect={selectItem}
                  />
                ))}
              </div>
            </>
          )}
        </div>
        {toast && <Toast key={toast.id} {...toast} onClose={() => setToast(null)} />}
      </div>

      {isNotifying && (
        <NotificationPanel
          notifications={notifications}
          status={notificationStatus}
          requests={requests}
          parts={parts}
          today={today}
          focusedId={returnFocus}
          pushConsent={push.consent}
          onTurnOnPush={push.request}
          onOpen={openNotification}
          onReadAll={() => setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })))}
          onRetry={reloadNotifications}
          onClose={closePanel}
        />
      )}
      {isCreating && (
        <TaskCreatePanel
          parts={parts}
          defaultMemberId={meId}
          today={today}
          onCreate={createTask}
          onClose={closePanel}
        />
      )}
      {openTask && isRequesting && (
        <RequestCreatePanel
          key={openTask.item.id}
          task={openTask.item}
          member={openTask.member}
          part={openTask.part}
          parts={parts}
          today={today}
          onSend={(request) => sendRequest(openTask.item, request)}
          onCancel={goBack}
          onClose={closePanel}
        />
      )}
      {openTask && !isRequesting && (
        <TaskDetailPanel
          key={openTask.item.id}
          item={openTask.item}
          memberId={openTask.member.id}
          requests={requests.filter((request) => request.taskId === openTask.item.id)}
          parts={parts}
          today={today}
          onChange={(patch) => setParts((prev) => updateItem(prev, openTask.item.id, patch))}
          onAssign={(memberId) =>
            setParts((prev) => addItem(removeItem(prev, openTask.item.id), memberId, openTask.item))
          }
          onDelete={() => {
            setParts((prev) => removeItem(prev, openTask.item.id))
            closePanel()
          }}
          onRequest={() => setIsRequesting(true)}
          onOpenRequest={(id) => {
            show(id)
            setBackTo({ from: "task", id: openTask.item.id })
          }}
          focused={returnFocus}
          onClose={closePanel}
        />
      )}
      {openRequest && (
        <RequestDetailPanel
          // 놓아서 연 창은 이미 열려 있던 패널에서도 떠야 해서 새로 그린다
          key={`${openRequest.id}-${droppedDialog ?? ""}`}
          initialDialog={droppedDialog}
          request={openRequest}
          parts={parts}
          meId={meId}
          today={today}
          onChange={(patch) => changeRequest(openRequest.id, patch)}
          onOpenTask={show}
          onBack={backTo ? goBack : undefined}
          backLabel={backTo?.from === "task" ? "업무로 돌아가기" : "알림으로 돌아가기"}
          onClose={closePanel}
        />
      )}
      {/* 처음 들어왔을 때 한 번. 알림이나 요청을 바로 연 주소에서는 가리지 않는다 */}
      {(push.consent === "waiting" || (push.consent === "ask" && !openRequestId && openNotifications === null)) && (
        <PushConsentDialog isWaiting={push.consent === "waiting"} onAccept={push.request} onLater={push.later} />
      )}
    </div>
  )
}
