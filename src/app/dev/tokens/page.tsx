import type { Metadata } from "next";
import { ColorSwatch } from "./color-swatch";

// 개발 확인용 페이지: 디자인 토큰이 코드에 맞게 들어갔는지 눈으로 본다 (U03)
export const metadata: Metadata = { title: "디자인 토큰" };

const colorGroups = [
  {
    title: "바탕",
    tokens: [
      ["bg/base", "--bg-base", "bg-bg-base"],
      ["bg/canvas", "--bg-canvas", "bg-bg-canvas"],
      ["bg/surface", "--bg-surface", "bg-bg-surface"],
      ["bg/raised", "--bg-raised", "bg-bg-raised"],
      ["bg/hover", "--bg-hover", "bg-bg-hover"],
      ["bg/pressed", "--bg-pressed", "bg-bg-pressed"],
      ["bg/disabled", "--bg-disabled", "bg-bg-disabled"],
      ["bg/selected", "--bg-selected", "bg-bg-selected"],
      ["bg/scrim", "--bg-scrim", "bg-bg-scrim"],
    ],
  },
  {
    title: "글자·아이콘",
    tokens: [
      ["fg/primary", "--fg-primary", "text-fg-primary"],
      ["fg/secondary", "--fg-secondary", "text-fg-secondary"],
      ["fg/tertiary", "--fg-tertiary", "text-fg-tertiary"],
      ["fg/disabled", "--fg-disabled", "text-fg-disabled"],
      ["fg/on-brand", "--fg-on-brand", "text-fg-on-brand"],
      ["fg/link", "--fg-link", "text-fg-link"],
    ],
  },
  {
    title: "테두리",
    tokens: [
      ["border/subtle", "--border-subtle", "border-border-subtle"],
      ["border/default", "--border-default", "border-border-default"],
      ["border/strong", "--border-strong", "border-border-strong"],
      ["border/focus", "--border-focus", "border-border-focus"],
    ],
  },
  {
    title: "브랜드",
    tokens: [
      ["brand/bg", "--brand-bg", "bg-brand-bg"],
      ["brand/bg-hover", "--brand-bg-hover", "bg-brand-bg-hover"],
      ["brand/bg-pressed", "--brand-bg-pressed", "bg-brand-bg-pressed"],
      ["brand/border", "--brand-border", "border-brand-border"],
    ],
  },
  {
    title: "오류",
    tokens: [
      ["danger/fg", "--danger-fg", "text-danger-fg"],
      ["danger/bg", "--danger-bg", "bg-danger-bg"],
      ["danger/solid", "--danger-solid", "bg-danger-solid"],
    ],
  },
  {
    title: "투표",
    tokens: [
      ["vote/1", "--vote-1", "bg-vote-1"],
      ["vote/2", "--vote-2", "bg-vote-2"],
      ["vote/3", "--vote-3", "bg-vote-3"],
      ["vote/4", "--vote-4", "bg-vote-4"],
    ],
  },
] as const;

const textStyles = [
  { name: "title", spec: "24 / 32 · 600", className: "text-title" },
  { name: "heading", spec: "18 / 24 · 600", className: "text-heading" },
  { name: "subtitle", spec: "16 / 24 · 600", className: "text-subtitle" },
  { name: "body", spec: "16 / 24 · 400", className: "text-body" },
  { name: "caption", spec: "13 / 20 · 400", className: "text-caption" },
] as const;

// Tailwind 간격 단위 4px: 1=4, 2=8, 3=12, 4=16, 6=24, 8=32, 12=48
const spacings = [
  { name: "space/4", className: "w-1", tw: "1" },
  { name: "space/8", className: "w-2", tw: "2" },
  { name: "space/12", className: "w-3", tw: "3" },
  { name: "space/16", className: "w-4", tw: "4" },
  { name: "space/24", className: "w-6", tw: "6" },
  { name: "space/32", className: "w-8", tw: "8" },
  { name: "space/48", className: "w-12", tw: "12" },
] as const;

const radii = [
  { name: "radius/4", className: "rounded-4" },
  { name: "radius/8", className: "rounded-8" },
  { name: "radius/12", className: "rounded-12" },
  { name: "radius/16", className: "rounded-16" },
  { name: "radius/24", className: "rounded-24" },
  { name: "radius/full", className: "rounded-full" },
] as const;

export default function TokensPage() {
  return (
    <main className="flex w-full flex-col gap-12 px-12 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-title text-fg-primary">디자인 토큰</h1>
        <p className="text-body text-fg-secondary">
          개발 확인용 페이지예요. Figma 변수 이름 · CSS 변수 · Tailwind 클래스를 함께 보여
          줘요. 색 값은 브라우저에 실제로 적용된 값을 읽어 와요. 대응표: docs/tokens.md
        </p>
      </header>

      <section aria-labelledby="colors" className="flex flex-col gap-6">
        <h2 id="colors" className="text-heading text-fg-primary">
          색 (Semantic 30개)
        </h2>
        {colorGroups.map((group) => (
          <div key={group.title} className="flex flex-col gap-3">
            <h3 className="text-subtitle text-fg-secondary">{group.title}</h3>
            <ul className="grid grid-cols-4 gap-3">
              {group.tokens.map(([figma, cssVar, twClass]) => (
                <ColorSwatch key={figma} figma={figma} cssVar={cssVar} twClass={twClass} />
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="type" className="flex flex-col gap-6">
        <h2 id="type" className="text-heading text-fg-primary">
          글자 스타일 (Pretendard Variable)
        </h2>
        <ul className="flex flex-col gap-4">
          {textStyles.map((style) => (
            <li
              key={style.name}
              className="flex items-baseline gap-6 border-b border-border-subtle pb-4"
            >
              <span className="w-48 shrink-0 text-caption text-fg-tertiary">
                {style.className} · {style.spec}
              </span>
              <span className={`${style.className} text-fg-primary`}>
                기록은 뽑고 확정은 사람이 — {style.name}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="spacing" className="flex flex-col gap-6">
        <h2 id="spacing" className="text-heading text-fg-primary">
          간격 (Tailwind 4px 단위 그대로)
        </h2>
        <ul className="flex flex-col gap-3">
          {spacings.map((space) => (
            <li key={space.name} className="flex items-center gap-6">
              <span className="w-48 shrink-0 text-caption text-fg-tertiary">
                {space.name} · p-{space.tw}, gap-{space.tw}
              </span>
              <span aria-hidden="true" className={`${space.className} h-4 bg-brand-bg`} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="radius" className="flex flex-col gap-6">
        <h2 id="radius" className="text-heading text-fg-primary">
          모서리
        </h2>
        <ul className="flex gap-6">
          {radii.map((radius) => (
            <li key={radius.name} className="flex flex-col items-center gap-2">
              <span
                aria-hidden="true"
                className={`${radius.className} size-24 border border-border-strong bg-bg-surface`}
              />
              <span className="text-caption text-fg-tertiary">
                {radius.name} · {radius.className}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
