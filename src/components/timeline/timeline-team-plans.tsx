import { TimelinePlanBar } from "@/components/timeline/timeline-plan-bar"
import { formatShort } from "@/lib/date"
import { layoutLanes, type Plan } from "@/lib/timeline"

/** 카드들 위에 놓는 팀 전체 계획. 위쪽 ‹ ›로 정한 주를 기준으로 그리고, 기간이 겹치면 줄이 늘어난다 */
export function TimelineTeamPlans({ plans, weekStart }: { plans: Plan[]; weekStart: string }) {
  const lanes = layoutLanes(plans, weekStart)
  return (
    <div className="flex">
      <p className="w-42 shrink-0 py-1 text-label-sm text-text-tertiary">팀 전체</p>
      <div className="flex flex-1 flex-col gap-0.5">
        {lanes.map((lane) => (
          <div key={lane[0].id} className="relative h-6">
            {lane.map((plan) => (
              <TimelinePlanBar key={plan.id} placement={plan}>
                {plan.title} · {formatShort(plan.start)}
                {plan.end !== plan.start && ` ~ ${formatShort(plan.end)}`}
              </TimelinePlanBar>
            ))}
          </div>
        ))}
        {lanes.length === 0 && <p className="py-1 text-label-sm text-text-tertiary">이 주에는 계획이 없어요</p>}
      </div>
    </div>
  )
}
