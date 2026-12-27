import type { PartColor } from "@/lib/timeline"

// 파트 번호 → 색 클래스. Tailwind가 찾을 수 있게 이름을 통째로 적는다
export const partColor: Record<PartColor, { fill: string; bar: string; text: string; outline: string }> = {
  1: { fill: "bg-part-1-bg", bar: "bg-part-1-border", text: "text-part-1-fg", outline: "border-part-1-border" },
  2: { fill: "bg-part-2-bg", bar: "bg-part-2-border", text: "text-part-2-fg", outline: "border-part-2-border" },
  3: { fill: "bg-part-3-bg", bar: "bg-part-3-border", text: "text-part-3-fg", outline: "border-part-3-border" },
  4: { fill: "bg-part-4-bg", bar: "bg-part-4-border", text: "text-part-4-fg", outline: "border-part-4-border" },
  5: { fill: "bg-part-5-bg", bar: "bg-part-5-border", text: "text-part-5-fg", outline: "border-part-5-border" },
  6: { fill: "bg-part-6-bg", bar: "bg-part-6-border", text: "text-part-6-fg", outline: "border-part-6-border" },
  7: { fill: "bg-part-7-bg", bar: "bg-part-7-border", text: "text-part-7-fg", outline: "border-part-7-border" },
  8: { fill: "bg-part-8-bg", bar: "bg-part-8-border", text: "text-part-8-fg", outline: "border-part-8-border" },
}
