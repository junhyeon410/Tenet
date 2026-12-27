import { MemberSelect } from "@/components/member-select"
import { PropertyRow } from "@/components/property-row"
import { SidePanel } from "@/components/side-panel"
import { InlineText } from "@/components/task/inline-text"
import { TaskStatusControl } from "@/components/task/task-status-control"
import { ActionMenu } from "@/components/ui/action-menu"
import { DateInput } from "@/components/ui/date-input"
import { IconButton } from "@/components/ui/icon-button"
import { changePeriod, describePeriod, type Part, type TimelineItem } from "@/lib/timeline"

/** P-01 업무 / detail */
export function TaskDetailPanel({
  item,
  memberId,
  parts,
  today,
  onChange,
  onAssign,
  onDelete,
  onClose,
}: {
  item: TimelineItem
  memberId: string
  parts: Part[]
  today: string
  onChange: (patch: Partial<TimelineItem>) => void
  onAssign: (memberId: string) => void
  onDelete: () => void
  onClose: () => void
}) {
  const status = item.status ?? "planned"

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
            <span className="text-label-sm text-text-tertiary">{describePeriod(item, today)}</span>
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
    </SidePanel>
  )
}
