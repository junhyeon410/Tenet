import { TimelineAbsence } from "@/components/timeline/timeline-absence"
import { TimelineMember } from "@/components/timeline/timeline-member"
import { TimelineTaskBlock } from "@/components/timeline/timeline-task-block"
import { formatLong } from "@/lib/date"
import { layoutLanes, type Member, type Part, type Placement, type TimelineItem } from "@/lib/timeline"

/** 주에서 사람 한 명의 줄 */
export function MemberRow({
  member,
  part,
  weekStart,
  selectedId,
  onSelect,
}: {
  member: Member
  part: Part
  weekStart: string
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  return (
    <div
      role="group"
      aria-label={member.name}
      className="relative flex min-h-11 before:absolute before:inset-x-0 before:top-0 before:border-t before:border-border-subtle"
    >
      <div className="flex h-11 w-42 shrink-0 items-center pl-3">
        <TimelineMember name={member.name} isMe={member.isMe} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 py-2">
        {layoutLanes(member.items, weekStart).map((lane, index) => (
          <div key={index} className="relative h-7">
            {lane.map((item) => (
              <Block
                key={item.id}
                item={item}
                part={part}
                owner={member.name}
                isSelected={selectedId === item.id}
                onSelect={() => onSelect(item.id)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Block({
  item,
  part,
  owner,
  isSelected,
  onSelect,
}: {
  item: TimelineItem & Placement
  part: Part
  owner: string
  isSelected: boolean
  onSelect: () => void
}) {
  if (item.type === "absence") return <TimelineAbsence reason={item.title} placement={item} />
  const props = {
    title: item.title,
    description: [
      "업무",
      owner,
      `${formatLong(item.start)}부터 ${formatLong(item.end)}까지`,
      item.status === "inProgress" && "진행 중",
      item.status === "done" && "완료",
    ]
      .filter(Boolean)
      .join(", "),
    status: item.status,
    isSelected,
    placement: item,
    onSelect,
  }
  return <TimelineTaskBlock {...props} color={part.color} />
}
