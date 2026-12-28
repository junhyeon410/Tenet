import { Icon } from "@/components/icon"
import { IconButton } from "@/components/ui/icon-button"
import { diffDays, formatLong } from "@/lib/date"
import { NOT_READY } from "@/lib/not-ready"
import type { Team } from "@/lib/timeline"

/** 프로젝트가 끝날 때까지 남은 날 */
function describeRemaining({ start, end }: { start: string; end: string }, today: string) {
  if (today < start) return `시작까지 ${diffDays(today, start)}일`
  if (today > end) return "종료됨"
  return today === end ? "오늘 종료" : `종료까지 ${diffDays(today, end)}일`
}

// Figma "TeamIntro". 소개나 기간을 아직 정하지 않았으면 그 줄은 비운다
export function TeamIntro({ team, today }: { team: Team; today: string }) {
  return (
    <section aria-label="팀 소개" className="flex shrink-0 flex-col gap-3 rounded-lg bg-bg-muted px-5 py-4">
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-1">
          <h2 className="text-title-lg">{team.title}</h2>
          <IconButton icon="edit" label="팀 소개 수정" {...NOT_READY} />
        </div>
        {team.intro && <p className="text-body-md text-text-secondary">{team.intro}</p>}
      </div>
      {team.period && (
        <div className="flex gap-5 text-label-md">
          <p className="flex items-center gap-1.5">
            <Icon name="clock" />
            {describeRemaining(team.period, today)}
          </p>
          <p className="flex items-center gap-1.5">
            <Icon name="calendar" />
            {formatLong(team.period.start)} ~ {formatLong(team.period.end)}
          </p>
        </div>
      )}
    </section>
  )
}
