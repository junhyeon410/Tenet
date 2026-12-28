import { Icon } from "@/components/icon"
import { MemberSelect } from "@/components/member-select"
import { PropertyRow } from "@/components/property-row"
import { SidePanel } from "@/components/side-panel"
import { InlineText } from "@/components/task/inline-text"
import { SentRequestItem } from "@/components/task/sent-request-item"
import { TaskStatusControl } from "@/components/task/task-status-control"
import { ActionMenu } from "@/components/ui/action-menu"
import { Button } from "@/components/ui/button"
import { DateInput } from "@/components/ui/date-input"
import { IconButton } from "@/components/ui/icon-button"
import type { TeamRequest } from "@/lib/request"
import { changePeriod, describeLate, type Part, type TimelineItem } from "@/lib/timeline"

/** P-01 업무 / detail */
export function TaskDetailPanel({
  item,
  memberId,
  requests,
  parts,
  today,
  onChange,
  onAssign,
  onDelete,
  onRequest,
  onOpenRequest,
  focused,
  onClose,
}: {
  item: TimelineItem
  memberId: string
  /** 이 업무에서 보낸 요청 */
  requests: TeamRequest[]
  parts: Part[]
  today: string
  onChange: (patch: Partial<TimelineItem>) => void
  onAssign: (memberId: string) => void
  onDelete: () => void
  onRequest: () => void
  onOpenRequest: (id: string) => void
  /** 다른 패널에서 돌아왔을 때 포커스를 둘 곳. [요청하기]이거나 보고 온 요청의 id */
  focused?: "request-button" | (string & {})
  onClose: () => void
}) {
  const status = item.status ?? "planned"
  const lateText = describeLate(item, today)

  return (
    <SidePanel
      title="업무"
      onClose={onClose}
      actions={
        <ActionMenu
          trigger={<IconButton icon="more" label="더보기" />}
          items={[{ label: "업무 삭제", icon: "trash", isDanger: true, onSelect: onDelete }]}
        />
      }
    >
      <InlineText
        label="제목"
        value={item.title}
        onSave={(title) => title && onChange({ title })}
        className="-mx-2 shrink-0 px-2 text-title-lg hover:bg-bg-hover"
      />
      <TaskStatusControl value={status} onChange={(next) => onChange({ status: next })} />

      <div className="flex flex-col gap-1">
        <PropertyRow isEditable label="담당자">
          <MemberSelect variant="row" label="담당자" parts={parts} value={memberId} onChange={onAssign} />
        </PropertyRow>
        <PropertyRow isEditable label="기간">
          <div className="flex flex-col gap-0.5">
            <span className="flex gap-1">
              <DateInput label="시작" value={item.start} onChange={(start) => onChange(changePeriod(item, { start }))} />
              ~
              <DateInput label="마감" value={item.end} onChange={(end) => onChange(changePeriod(item, { end }))} />
            </span>
            {lateText && <span className="text-label-sm text-text-warning">{lateText}</span>}
          </div>
        </PropertyRow>
        <PropertyRow isEditable label="메모">
          <InlineText
            label="메모"
            value={item.memo ?? ""}
            placeholder="메모 추가"
            isMultiline
            onSave={(memo) => onChange({ memo })}
            className="min-w-0 flex-1 text-body-md"
          />
        </PropertyRow>
      </div>

      <section aria-label="이 업무에서 보낸 요청" className="flex flex-col items-start gap-3 border-t pt-6">
        <h3 className="flex items-center gap-2 text-title-sm">
          이 업무에서 보낸 요청
          {requests.length > 0 && <span className="text-label-md text-text-tertiary">{requests.length}</span>}
        </h3>
        {requests.length > 0 ? (
          requests.map((request) => (
            <SentRequestItem
              key={request.id}
              request={request}
              parts={parts}
              onOpen={() => onOpenRequest(request.id)}
              autoFocus={focused === request.id}
            />
          ))
        ) : (
          <p className="text-body-md text-text-tertiary">다른 파트에게 받아야 할 것이 있으면 요청을 보내세요.</p>
        )}
        <Button
          variant={status === "done" ? "secondary" : "primary"}
          onClick={onRequest}
          autoFocus={focused === "request-button"}
        >
          <Icon name="plus" />
          요청하기
        </Button>
      </section>
    </SidePanel>
  )
}
