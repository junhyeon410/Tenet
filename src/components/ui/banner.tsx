import { Icon } from "@/components/icon"

// Figma "Banner" (critical). 나타나는 순간 화면 낭독기가 바로 읽는다
export function Banner({ title, description }: { title: string; description: string }) {
  return (
    <div
      role="alert"
      className="flex shrink-0 items-center gap-3 rounded-md border border-border-subtle bg-bg-danger-subtle py-3 pr-2 pl-4"
    >
      <Icon name="alert" className="text-text-danger" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-label-md text-text-primary">{title}</p>
        <p className="text-body-md text-text-secondary">{description}</p>
      </div>
    </div>
  )
}
