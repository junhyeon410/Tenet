import { Select } from "@base-ui/react/select"
import { Icon } from "@/components/icon"
import { MemberAvatar } from "@/components/member-avatar"
import { fieldClassName, fieldFocusClassName } from "@/components/ui/field"
import type { Member, Part } from "@/lib/timeline"
import { cn } from "@/lib/utils"

export const memberLabel = (member: Member, part: Part) =>
  `${member.name}${member.isMe ? " (나)" : ""} · ${part.name}`

/** 담당자 고르기. field는 폼의 입력칸(Figma "Select"), row는 상세 패널의 한 줄 */
export function MemberSelect({
  id,
  label,
  parts,
  value,
  onChange,
  variant = "field",
}: {
  id?: string
  label?: string
  parts: Part[]
  value: string
  onChange: (memberId: string) => void
  variant?: "field" | "row"
}) {
  const options = parts.flatMap((part) =>
    part.members.map((member) => ({ id: member.id, name: member.name, label: memberLabel(member, part) }))
  )
  const selected = options.find((option) => option.id === value)

  return (
    <Select.Root value={value} onValueChange={(next) => next && onChange(next)} modal={false}>
      <Select.Trigger
        id={id}
        aria-label={label && `${label}, ${selected?.label}`}
        className={cn(
          fieldFocusClassName,
          "flex items-center text-body-md",
          variant === "field"
            ? [fieldClassName, "h-8 gap-2"]
            : "min-w-0 flex-1 cursor-pointer gap-1.5 rounded-sm text-left text-text-primary"
        )}
      >
        {variant === "row" && selected && <MemberAvatar name={selected.name} />}
        <span className="flex-1 truncate text-left">{selected?.label}</span>
        {variant === "field" && <Icon name="chevron-down" className="text-icon-secondary" />}
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} align="start" sideOffset={4} className="z-20">
          <Select.Popup className="max-h-(--available-height) w-60 overflow-y-auto rounded-lg border border-border-subtle bg-bg-elevated p-1 shadow-floating outline-none">
            {options.map((option) => (
              <Select.Item
                key={option.id}
                value={option.id}
                className="flex h-8 cursor-default items-center gap-2 rounded-md px-2 text-label-md text-text-primary outline-none select-none data-highlighted:bg-bg-hover data-selected:bg-bg-selected"
              >
                <MemberAvatar name={option.name} />
                <Select.ItemText className="truncate">{option.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
