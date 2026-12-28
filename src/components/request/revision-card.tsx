import { Icon } from "@/components/icon"
import type { TeamRequest } from "@/lib/request"

/** Figma "RevisionCard". 고쳐 달라고 받은 내용. 참고용 회색 상자와 달리 지금 할 일이라 밝은 테두리로 띄운다 */
export function RevisionCard({ revision }: { revision: NonNullable<TeamRequest["revision"]> }) {
  return (
    <div className="flex shrink-0 gap-3 rounded-md border border-text-primary p-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-bg-emphasis text-icon-primary">
        <Icon name="edit" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1 wrap-anywhere">
        <p className="text-title-sm whitespace-pre-line">{revision.reason}</p>
        <p className="text-label-sm text-text-secondary">{revision.at} 수정 요청</p>
      </div>
    </div>
  )
}
