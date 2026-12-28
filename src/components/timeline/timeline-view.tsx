"use client"

import { useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { AppShell, type ViewName } from "@/components/app-shell"
import { Icon } from "@/components/icon"
import { CounterLabel } from "@/components/counter-label"
import { RequestBoard } from "@/components/board/request-board"
import { FilterSelect } from "@/components/filter-select"
import { NotificationPanel, type NotificationStatus } from "@/components/notification/notification-panel"
import { PushConsentDialog } from "@/components/notification/push-consent-dialog"
import { TeamIntro } from "@/components/calendar/team-intro"
import { MembersButton } from "@/components/members/members-button"
import { MembersPanel } from "@/components/members/members-panel"
import { DayView } from "@/components/day/day-view"
import { MonthView } from "@/components/timeline/month-view"
import { PeriodControl } from "@/components/timeline/period-control"
import { WeekView } from "@/components/timeline/week-view"
import { RequestCreatePanel, type NewRequest } from "@/components/request/request-create-panel"
import { RequestDetailPanel, type DialogName } from "@/components/request/request-detail-panel"
import { TaskCreatePanel, type NewTask } from "@/components/task/task-create-panel"
import { TaskDetailPanel } from "@/components/task/task-detail-panel"
import { ActionMenu } from "@/components/ui/action-menu"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { Toast, type ToastContent } from "@/components/ui/toast"
import { addDays, formatMonth, formatWithWeekday, startOfMonth, startOfWeek } from "@/lib/date"
import type { Todo } from "@/lib/day"
import { mockSendRequest } from "@/lib/mock/send-request"
import type { AppNotification } from "@/lib/notification"
import { usePushConsent, type PushConsent } from "@/lib/push-consent"
import {
  addRequestBlocks,
  blockedReason,
  boardMoves,
  findMember,
  isOverdue,
  needsMyAnswer,
  roleOf,
  stageOf,
  type BoardMove,
  type TeamRequest,
} from "@/lib/request"
import {
  addItem,
  findItem,
  rememberPeriod,
  removeItem,
  toPeriod,
  updateItem,
  type Part,
  type Period,
  type Plan,
  type Team,
} from "@/lib/timeline"
import { cn } from "@/lib/utils"

const TITLE: Record<ViewName, string> = { timeline: "타임라인", board: "보드", calendar: "캘린더" }
const STEP_NAME = { day: "날", week: "주", month: "달" }

/** 화면을 새로 불러오지 않고 주소만 바꾼다. 새로고침이나 뒤로 가기를 해도 같은 화면이 열린다 */
const navigate = (search: string) => window.history.pushState(null, "", search)

/** S-10 타임라인(일/주), S-11 보드, S-15 캘린더. 같은 데이터를 왼쪽 메뉴로 바꿔 보고, 옆 패널도 같이 쓴다 */
export function TimelineView({
  team,
  me: profile,
  parts: initialParts,
  requests: initialRequests,
  notifications: initialNotifications,
  openNotifications = null,
  pushExample = null,
  openRequestId = null,
  todos: initialTodos,
  plans,
  savedPeriod,
  today,
  now,
  closedParts = [],
}: {
  team: Team
  me: { name: string; role: string }
  parts: Part[]
  requests: TeamRequest[]
  notifications: AppNotification[]
  /** 처음부터 알림을 이 상태로 열어 둔다 */
  openNotifications?: NotificationStatus | null
  /** 알림 동의를 이 상태로 보여 준다 */
  pushExample?: PushConsent | null
  /** 처음부터 열어 둘 요청 */
  openRequestId?: string | null
  todos: Todo[]
  plans: Plan[]
  /** 마지막에 본 일/주 */
  savedPeriod: Period
  today: string
  /** 지금 시각. 자정부터 센 분 */
  now: number
  closedParts?: string[]
}) {
  const params = useSearchParams()
  const viewParam = params.get("view")
  const view: ViewName = viewParam === "board" || viewParam === "calendar" ? viewParam : "timeline"
  // 주소에 없으면 마지막에 본 것
  const [lastPeriod, setLastPeriod] = useState(savedPeriod)
  const period = toPeriod(params.get("period")) ?? lastPeriod
  // 캘린더는 한 달씩 본다
  const unit = view === "calendar" ? "month" : period
  // 파트·사람 필터. ""이면 전체
  const [partId, setPartId] = useState("")
  const [personId, setPersonId] = useState("")
  // 보드에서 카드를 놓아서 연 창
  const [droppedDialog, setDroppedDialog] = useState<DialogName | null>(null)
  const [toast, setToast] = useState<(ToastContent & { id: string }) | null>(null)
  // 기본은 모든 파트가 같은 주를 본다. 카드의 ‹ ›를 누른 파트만 몇 주 떨어져 있는지 따로 기억한다
  const [date, setDate] = useState(today)
  const weekStart = startOfWeek(date)
  const [partWeeks, setPartWeeks] = useState<Record<string, number>>({})
  const [closed, setClosed] = useState(() => new Set(closedParts))
  // DB를 연결하기 전이라 고친 내용은 이 화면에만 남고, 새로고침하면 예시 데이터로 돌아간다
  const [parts, setParts] = useState(initialParts)
  const [todos, setTodos] = useState(initialTodos)
  const [requests, setRequests] = useState(initialRequests)
  // 업무나 요청의 id
  const [selectedId, setSelectedId] = useState(openRequestId)
  const [creating, setCreating] = useState<"task" | "request" | null>(null)
  const [isRequesting, setIsRequesting] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [notificationStatus, setNotificationStatus] = useState<NotificationStatus>(openNotifications ?? "ready")
  const [isNotifying, setIsNotifying] = useState(openNotifications !== null)
  const [isShowingMembers, setIsShowingMembers] = useState(false)
  // 팀원 패널에서 [요청하기]를 누른 사람
  const [requestToId, setRequestToId] = useState("")
  // 업무 패널이나 알림에서 연 요청이면 그곳. Esc를 누르면 여기로 돌아간다
  const [backTo, setBackTo] = useState<{ from: "task" | "notifications"; id: string } | null>(null)
  // 업무 패널이나 알림으로 돌아왔을 때 포커스를 둘 곳
  const [returnFocus, setReturnFocus] = useState<string>()
  const push = usePushConsent(pushExample)
  const meId = parts.flatMap((part) => part.members).find((member) => member.isMe)?.id ?? ""
  const me = findMember(parts, meId)
  const requestTo = findMember(parts, requestToId)
  const opener = useRef<HTMLElement | null>(null)

  const openTask = creating ? null : findItem(parts, selectedId)
  const openRequest = creating ? undefined : requests.find((request) => request.id === selectedId)
  const unreadCount = notifications.filter((notification) => !notification.isRead).length
  const isPanelOpen =
    isNotifying || isShowingMembers || creating !== null || openTask !== null || openRequest !== undefined

  const person = findMember(parts, personId)
  const boardRequests = requests.filter(
    (request) =>
      stageOf(request) !== null &&
      (!partId || request.toPartId === partId || findMember(parts, request.fromId)?.part.id === partId) &&
      (!personId || roleOf(request, person) !== "other")
  )
  const shownParts = parts
    .filter((part) => !partId || part.id === partId)
    .map((part) => (personId ? { ...part, members: part.members.filter((member) => member.id === personId) } : part))
    .filter((part) => part.members.length > 0)
  const openCount = boardRequests.filter((request) => request.status !== "confirmed").length
  const overdueCount = boardRequests.filter((request) => isOverdue(request, today)).length

  // 닫으면 패널을 열 때 눌렀던 곳으로 포커스를 돌려준다
  const rememberOpener = () => {
    opener.current = document.activeElement as HTMLElement | null
  }
  /** 패널에 보여 줄 것을 바꾼다. 이전 패널에서 쓰던 상태는 지운다 */
  const show = (id: string | null) => {
    setCreating(null)
    setIsRequesting(false)
    setIsNotifying(false)
    setIsShowingMembers(false)
    setRequestToId("")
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
  const startCreating = (what: "task" | "request") => {
    rememberOpener()
    show(null)
    setCreating(what)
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
  const toggleMembers = () => {
    if (isShowingMembers) return closePanel()
    rememberOpener()
    show(null)
    setIsShowingMembers(true)
  }
  const requestToMember = (id: string) => {
    show(null)
    setCreating("request")
    setRequestToId(id)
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
  const sendRequest = async (request: NewRequest, taskId?: string) => {
    await mockSendRequest()
    const sent: TeamRequest = {
      ...request,
      id: crypto.randomUUID(),
      taskId,
      fromId: meId,
      status: "requested",
      sentAt: "방금",
      messages: [],
    }
    setRequests((prev) => [sent, ...prev])
    return sent.id
  }
  /** [추가]나 다른 사람 줄에서 보낸 요청. 수락 전에는 타임라인에 안 보여서, 보냈다고 알리고 볼 수 있게 한다 */
  const sendNewRequest = async (request: NewRequest) => {
    const id = await sendRequest(request)
    if (creating) closePanel()
    setToast({
      id: crypto.randomUUID(),
      message: "요청을 보냈어요",
      action: {
        label: "보기",
        onSelect: () => {
          setToast(null)
          rememberOpener()
          show(id)
        },
      },
    })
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
  const returnToTask = (focus: string) => {
    setIsRequesting(false)
    setReturnFocus(focus)
  }
  // Esc는 한 단계씩 돌아간다
  const goBack = () => {
    if (openTask && isRequesting) return returnToTask("request-button")
    if (requestToId) {
      show(null)
      setIsShowingMembers(true)
      return setReturnFocus(requestToId)
    }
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
  const showDate = (next: string) => {
    setDate(next)
    setPartWeeks({})
  }
  const step = (count: number) =>
    unit === "month" ? startOfMonth(date, count) : addDays(date, unit === "week" ? count * 7 : count)
  const showPeriod = (next: Period) => {
    navigate(`?period=${next}`)
    setLastPeriod(next)
    rememberPeriod(next)
  }

  const toggle = (id: string) =>
    setClosed((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  const filters = (
    <div className="ml-auto flex gap-2">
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
  )
  /** 지금 보는 날짜, ‹ [오늘] ›, 필터 */
  const toolbar = (
    <div className="flex h-8 shrink-0 items-center gap-1">
      <p aria-live="polite" className="mr-5 text-title-xl whitespace-nowrap">
        {unit === "day" ? formatWithWeekday(date) : formatMonth(unit === "week" ? weekStart : date)}
      </p>
      <IconButton icon="chevron-left" label={`이전 ${STEP_NAME[unit]}`} variant="secondary" onClick={() => showDate(step(-1))} />
      <Button onClick={() => showDate(today)}>오늘</Button>
      <IconButton icon="chevron-right" label={`다음 ${STEP_NAME[unit]}`} variant="secondary" onClick={() => showDate(step(1))} />
      {filters}
    </div>
  )
  const addButton = (
    <Button variant="primary" onClick={view === "board" ? () => startCreating("request") : undefined}>
      <Icon name="plus" />
      추가
    </Button>
  )

  return (
    <AppShell
      team={team}
      me={profile}
      current={view}
      boardCount={requests.filter((request) => needsMyAnswer(request, me)).length}
      onNavigate={(next) => next !== view && navigate(next === "timeline" ? `?period=${period}` : `?view=${next}`)}
    >
      <div
        className="relative flex min-h-0 flex-1"
        onKeyDown={(event) => {
          // 작은 창이나 메뉴에서 누른 Esc는 그 창만 닫는다
          const isInside = event.currentTarget.contains(event.target as Node)
          if (event.key === "Escape" && !event.defaultPrevented && isInside) goBack()
        }}
      >
        {/* isolate: 보드와 시간표의 고정된 이름 줄이 옆 패널 위로 올라오지 않게 한다 */}
        <div className="relative isolate flex min-w-0 flex-1 flex-col">
          <header className="flex h-14 shrink-0 items-center justify-between px-6">
            <h1 className="text-title-lg">{TITLE[view]}</h1>
            <div className="flex gap-2">
              <MembersButton
                members={parts.flatMap((part) => part.members)}
                isOpen={isShowingMembers}
                onClick={toggleMembers}
              />
              {/* 보드에서는 바로 요청 만들기, 타임라인과 캘린더에서는 업무와 요청 중에 고른다 (12/28 준현) */}
              {view === "board" ? (
                addButton
              ) : (
                <ActionMenu
                  trigger={addButton}
                  className="w-36"
                  items={[
                    { label: "업무", onSelect: () => startCreating("task") },
                    { label: "요청", onSelect: () => startCreating("request") },
                  ]}
                />
              )}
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
              // 보드와 일은 이름 줄이 위에 남도록 안에서만 스크롤한다
              "flex flex-col",
              view !== "board" && unit !== "day" && "overflow-y-auto",
              // 타임라인은 아래에 떠 있는 일/주 버튼만큼 비운다
              unit === "week" && view === "timeline" && "pb-24",
              view === "calendar" && "gap-4 pb-8"
            )}
          >
            {view === "board" ? (
              <>
                <div className="flex h-8 shrink-0 items-center gap-2">
                  <p aria-live="polite" className="flex items-center gap-2 text-title-xl">
                    열린 요청 {openCount}건
                    {overdueCount > 0 && <span className="text-label-md text-text-warning">{overdueCount}건 지남</span>}
                  </p>
                  {filters}
                </div>
                <div className="mt-5 flex min-h-0 flex-1 flex-col">
                  <RequestBoard
                    requests={boardRequests}
                    hasAnyRequest={requests.some((request) => stageOf(request) !== null)}
                    parts={parts}
                    today={today}
                    selectedId={selectedId}
                    movesOf={(request) => boardMoves(request, me, today)}
                    onSelect={selectItem}
                    onMove={moveRequest}
                    onMoveBlocked={(request) =>
                      setToast({ id: crypto.randomUUID(), tone: "info", message: blockedReason(request, me, parts) })
                    }
                  />
                </div>
              </>
            ) : unit === "month" ? (
              <>
                <TeamIntro team={team} today={today} />
                <MonthView
                  // 캘린더에는 개인 일이 없어서, 사람으로 거르면 그 사람 파트의 계획을 본다
                  plans={plans.filter((plan) => !plan.partId || shownParts.some((part) => part.id === plan.partId))}
                  parts={parts}
                  date={date}
                  today={today}
                  toolbar={toolbar}
                  onOpenWeek={(next) => {
                    showDate(next)
                    showPeriod("week")
                  }}
                />
              </>
            ) : (
              <>
                {toolbar}
                <div className={cn("mt-8 flex flex-1 flex-col", unit === "day" && "min-h-0")}>
                  {unit === "week" && (
                    <WeekView
                      parts={addRequestBlocks(shownParts, requests)}
                      plans={plans}
                      weekStart={weekStart}
                      today={today}
                      partWeeks={partWeeks}
                      closed={closed}
                      selectedId={selectedId}
                      onMovePart={(id, weeks) => setPartWeeks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + weeks }))}
                      onTogglePart={toggle}
                      onSelect={selectItem}
                      onCreateTask={(memberId, task) =>
                        setParts((prev) => addItem(prev, memberId, { type: "task", ...task }))
                      }
                      onSendRequest={sendNewRequest}
                    />
                  )}
                  {unit === "day" && (
                    <DayView
                      // 날짜를 바꾸면 처음 시각부터 다시 보여 준다
                      key={date}
                      parts={shownParts}
                      todos={todos}
                      meId={meId}
                      date={date}
                      today={today}
                      now={now}
                      onChange={setTodos}
                    />
                  )}
                </div>
              </>
            )}
          </div>
          {view === "timeline" && <PeriodControl value={period} onChange={showPeriod} />}
          {toast && (
            <Toast
              key={toast.id}
              {...toast}
              // 타임라인에서는 일/주 버튼 위에 뜬다
              className={cn(view === "timeline" && "bottom-24")}
              onClose={() => setToast(null)}
            />
          )}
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
      {isShowingMembers && (
        <MembersPanel parts={parts} focusedId={returnFocus} onRequest={requestToMember} onClose={closePanel} />
      )}
      {creating === "request" && me && (
        <RequestCreatePanel
          to={requestTo ?? undefined}
          onBack={requestTo ? goBack : undefined}
          part={me.part}
          parts={parts}
          today={today}
          onSend={sendNewRequest}
          onCancel={goBack}
          onClose={closePanel}
        />
      )}
      {creating === "task" && (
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
          source={openTask}
          part={openTask.part}
          parts={parts}
          today={today}
          onSend={async (request) => {
            await sendRequest(request, openTask.item.id)
            returnToTask("request-button")
          }}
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
    </AppShell>
  )
}
