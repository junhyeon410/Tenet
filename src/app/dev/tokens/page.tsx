import type { Metadata } from "next";
import { ColorSwatch } from "./color-swatch";

// 개발 확인용 페이지: 디자인 토큰이 코드에 맞게 들어갔는지 눈으로 본다
export const metadata: Metadata = { title: "디자인 토큰" };

const colorGroups = [
  {
    title: "바탕",
    tokens: [
      ["bg/canvas", "--bg-canvas", "bg-bg-canvas"],
      ["bg/subtle", "--bg-subtle", "bg-bg-subtle"],
      ["bg/muted", "--bg-muted", "bg-bg-muted"],
      ["bg/elevated", "--bg-elevated", "bg-bg-elevated"],
      ["bg/control", "--bg-control", "bg-bg-control"],
      ["bg/control-hover", "--bg-control-hover", "bg-bg-control-hover"],
      ["bg/control-pressed", "--bg-control-pressed", "bg-bg-control-pressed"],
      ["bg/emphasis", "--bg-emphasis", "bg-bg-emphasis"],
      ["bg/segment-selected", "--bg-segment-selected", "bg-bg-segment-selected"],
      ["bg/hover", "--bg-hover", "bg-bg-hover"],
      ["bg/pressed", "--bg-pressed", "bg-bg-pressed"],
      ["bg/selected", "--bg-selected", "bg-bg-selected"],
      ["bg/disabled", "--bg-disabled", "bg-bg-disabled"],
      ["bg/overlay", "--bg-overlay", "bg-bg-overlay"],
    ],
  },
  {
    title: "글자",
    tokens: [
      ["text/primary", "--text-primary", "text-text-primary"],
      ["text/secondary", "--text-secondary", "text-text-secondary"],
      ["text/tertiary", "--text-tertiary", "text-text-tertiary"],
      ["text/disabled", "--text-disabled", "text-text-disabled"],
      ["text/on-brand", "--text-on-brand", "text-text-on-brand"],
      ["text/brand", "--text-brand", "text-text-brand"],
    ],
  },
  {
    title: "아이콘",
    tokens: [
      ["icon/primary", "--icon-primary", "text-icon-primary"],
      ["icon/secondary", "--icon-secondary", "text-icon-secondary"],
      ["icon/disabled", "--icon-disabled", "text-icon-disabled"],
      ["icon/brand", "--icon-brand", "text-icon-brand"],
      ["icon/danger", "--icon-danger", "text-icon-danger"],
      ["icon/warning", "--icon-warning", "text-icon-warning"],
    ],
  },
  {
    title: "테두리",
    tokens: [
      ["border/subtle", "--border-subtle", "border-border-subtle"],
      ["border/default", "--border-default", "border-border-default"],
      ["border/strong", "--border-strong", "border-border-strong"],
      ["border/field", "--border-field", "border-border-field"],
      ["border/focus", "--border-focus", "border-border-focus"],
      ["border/danger", "--border-danger", "border-border-danger"],
    ],
  },
  {
    title: "브랜드",
    tokens: [
      ["bg/brand", "--bg-brand", "bg-bg-brand"],
      ["bg/brand-hover", "--bg-brand-hover", "bg-bg-brand-hover"],
      ["bg/brand-pressed", "--bg-brand-pressed", "bg-bg-brand-pressed"],
      ["border/brand", "--border-brand", "border-border-brand"],
      ["bg/brand-subtle", "--bg-brand-subtle", "bg-bg-brand-subtle"],
    ],
  },
  {
    title: "상태",
    tokens: [
      ["bg/warning-subtle", "--bg-warning-subtle", "bg-bg-warning-subtle"],
      ["text/warning", "--text-warning", "text-text-warning"],
      ["bg/info-subtle", "--bg-info-subtle", "bg-bg-info-subtle"],
      ["text/info", "--text-info", "text-text-info"],
      ["bg/success-subtle", "--bg-success-subtle", "bg-bg-success-subtle"],
      ["text/success", "--text-success", "text-text-success"],
      ["bg/danger-subtle", "--bg-danger-subtle", "bg-bg-danger-subtle"],
      ["text/danger", "--text-danger", "text-text-danger"],
      ["bg/danger", "--bg-danger", "bg-bg-danger"],
    ],
  },
  {
    title: "파트 1 (pink · 기획)",
    tokens: [
      ["part/1/bg", "--part-1-bg", "bg-part-1-bg"],
      ["part/1/border", "--part-1-border", "border-part-1-border"],
      ["part/1/border-subtle", "--part-1-border-subtle", "border-part-1-border-subtle"],
      ["part/1/fg", "--part-1-fg", "text-part-1-fg"],
    ],
  },
  {
    title: "파트 2 (yellow · 디자인)",
    tokens: [
      ["part/2/bg", "--part-2-bg", "bg-part-2-bg"],
      ["part/2/border", "--part-2-border", "border-part-2-border"],
      ["part/2/border-subtle", "--part-2-border-subtle", "border-part-2-border-subtle"],
      ["part/2/fg", "--part-2-fg", "text-part-2-fg"],
    ],
  },
  {
    title: "파트 3 (green · 안드로이드)",
    tokens: [
      ["part/3/bg", "--part-3-bg", "bg-part-3-bg"],
      ["part/3/border", "--part-3-border", "border-part-3-border"],
      ["part/3/border-subtle", "--part-3-border-subtle", "border-part-3-border-subtle"],
      ["part/3/fg", "--part-3-fg", "text-part-3-fg"],
    ],
  },
  {
    title: "파트 4 (teal)",
    tokens: [
      ["part/4/bg", "--part-4-bg", "bg-part-4-bg"],
      ["part/4/border", "--part-4-border", "border-part-4-border"],
      ["part/4/border-subtle", "--part-4-border-subtle", "border-part-4-border-subtle"],
      ["part/4/fg", "--part-4-fg", "text-part-4-fg"],
    ],
  },
  {
    title: "파트 5 (sky)",
    tokens: [
      ["part/5/bg", "--part-5-bg", "bg-part-5-bg"],
      ["part/5/border", "--part-5-border", "border-part-5-border"],
      ["part/5/border-subtle", "--part-5-border-subtle", "border-part-5-border-subtle"],
      ["part/5/fg", "--part-5-fg", "text-part-5-fg"],
    ],
  },
  {
    title: "파트 6 (blue · iOS)",
    tokens: [
      ["part/6/bg", "--part-6-bg", "bg-part-6-bg"],
      ["part/6/border", "--part-6-border", "border-part-6-border"],
      ["part/6/border-subtle", "--part-6-border-subtle", "border-part-6-border-subtle"],
      ["part/6/fg", "--part-6-fg", "text-part-6-fg"],
    ],
  },
  {
    title: "파트 7 (indigo)",
    tokens: [
      ["part/7/bg", "--part-7-bg", "bg-part-7-bg"],
      ["part/7/border", "--part-7-border", "border-part-7-border"],
      ["part/7/border-subtle", "--part-7-border-subtle", "border-part-7-border-subtle"],
      ["part/7/fg", "--part-7-fg", "text-part-7-fg"],
    ],
  },
  {
    title: "파트 8 (violet · 서버)",
    tokens: [
      ["part/8/bg", "--part-8-bg", "bg-part-8-bg"],
      ["part/8/border", "--part-8-border", "border-part-8-border"],
      ["part/8/border-subtle", "--part-8-border-subtle", "border-part-8-border-subtle"],
      ["part/8/fg", "--part-8-fg", "text-part-8-fg"],
    ],
  },
] as const;

const textStyles = [
  { figma: "title/xl", cssVar: "--text-title-xl", className: "text-title-xl", value: "24 / 32 · 600 · -2%" },
  { figma: "title/lg", cssVar: "--text-title-lg", className: "text-title-lg", value: "20 / 28 · 600 · -2%" },
  { figma: "title/md", cssVar: "--text-title-md", className: "text-title-md", value: "16 / 24 · 600 · -1%" },
  { figma: "title/sm", cssVar: "--text-title-sm", className: "text-title-sm", value: "14 / 20 · 600 · -1%" },
  { figma: "body/lg", cssVar: "--text-body-lg", className: "text-body-lg", value: "16 / 26 · 400 · -1%" },
  { figma: "body/md", cssVar: "--text-body-md", className: "text-body-md", value: "14 / 22 · 400 · -1%" },
  { figma: "label/lg", cssVar: "--text-label-lg", className: "text-label-lg", value: "16 / 24 · 500 · -1%" },
  { figma: "label/md", cssVar: "--text-label-md", className: "text-label-md", value: "14 / 20 · 500 · -1%" },
  { figma: "label/sm", cssVar: "--text-label-sm", className: "text-label-sm", value: "12 / 16 · 500 · -1%" },
  { figma: "label/sm-strong", cssVar: "--text-label-sm-strong", className: "text-label-sm-strong", value: "12 / 16 · 600 · -1%" },
] as const;

// Tailwind 간격 단위 4px를 그대로 쓴다. Figma 숫자(px) ÷ 4 = 클래스 숫자
const spacings = [
  { figma: "spacing/2", cssVar: "--spacing × 0.5", className: "w-0.5", usage: "p-0.5, gap-0.5", value: "2px" },
  { figma: "spacing/4", cssVar: "--spacing × 1", className: "w-1", usage: "p-1, gap-1", value: "4px" },
  { figma: "spacing/6", cssVar: "--spacing × 1.5", className: "w-1.5", usage: "p-1.5, gap-1.5", value: "6px" },
  { figma: "spacing/8", cssVar: "--spacing × 2", className: "w-2", usage: "p-2, gap-2", value: "8px" },
  { figma: "spacing/12", cssVar: "--spacing × 3", className: "w-3", usage: "p-3, gap-3", value: "12px" },
  { figma: "spacing/16", cssVar: "--spacing × 4", className: "w-4", usage: "p-4, gap-4", value: "16px" },
  { figma: "spacing/20", cssVar: "--spacing × 5", className: "w-5", usage: "p-5, gap-5", value: "20px" },
  { figma: "spacing/24", cssVar: "--spacing × 6", className: "w-6", usage: "p-6, gap-6", value: "24px" },
  { figma: "spacing/32", cssVar: "--spacing × 8", className: "w-8", usage: "p-8, gap-8", value: "32px" },
  { figma: "spacing/40", cssVar: "--spacing × 10", className: "w-10", usage: "p-10, gap-10", value: "40px" },
] as const;

const radii = [
  { figma: "radius/sm", cssVar: "--radius-sm", className: "rounded-sm", value: "4px" },
  { figma: "radius/md", cssVar: "--radius-md", className: "rounded-md", value: "6px" },
  { figma: "radius/lg", cssVar: "--radius-lg", className: "rounded-lg", value: "8px" },
  { figma: "radius/xl", cssVar: "--radius-xl", className: "rounded-xl", value: "12px" },
  { figma: "radius/full", cssVar: "--radius-full", className: "rounded-full", value: "999px" },
] as const;

const shadows = [
  { figma: "shadow/floating", cssVar: "--shadow-floating", className: "shadow-floating", value: "0 4 16 · 검정 40%" },
  { figma: "shadow/modal", cssVar: "--shadow-modal", className: "shadow-modal", value: "0 8 32 · 검정 40%" },
  { figma: "shadow/drag", cssVar: "--shadow-drag", className: "shadow-drag", value: "0 2 6 + 0 16 40 -4 · 검정 40%" },
] as const;

export default function TokensPage() {
  return (
    <main className="flex w-full flex-col gap-10 px-6 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-title-xl text-text-primary">디자인 토큰</h1>
        <p className="text-body-lg text-text-secondary">
          개발 확인용 페이지예요. 2026-12-25에 확정한 값(docs/design.md)이에요. 칸마다 Figma
          이름 · CSS 변수 · Tailwind 클래스 · 값을 보여 줘요. 색 값은 브라우저에 실제로 적용된
          값을 읽어 오고, 나머지 값은 design.md를 옮겨 적은 거예요.
        </p>
      </header>

      <section aria-labelledby="colors" className="flex flex-col gap-6">
        <h2 id="colors" className="text-title-lg text-text-primary">
          색 (Semantic 78개)
        </h2>
        {colorGroups.map((group) => (
          <div key={group.title} className="flex flex-col gap-3">
            <h3 className="text-title-md text-text-secondary">{group.title}</h3>
            <ul className="grid grid-cols-4 gap-3">
              {group.tokens.map(([figma, cssVar, twClass]) => (
                <ColorSwatch key={figma} figma={figma} cssVar={cssVar} twClass={twClass} />
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="type" className="flex flex-col gap-6">
        <h2 id="type" className="text-title-lg text-text-primary">
          글자 스타일 (Pretendard Variable · 크기 / 줄 간격 · 굵기 · 자간)
        </h2>
        <ul className="flex flex-col gap-4">
          {textStyles.map((style) => (
            <li
              key={style.figma}
              className="flex items-center gap-6 border-b border-border-subtle pb-4"
            >
              <TokenLabel {...style} className="w-80 shrink-0" twClass={style.className} />
              <span className={`${style.className} text-text-primary`}>
                요청이 어디서 멈춰 있는지 보여요 Request 123
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="spacing" className="flex flex-col gap-6">
        <h2 id="spacing" className="text-title-lg text-text-primary">
          간격 (Tailwind 4px 단위 그대로)
        </h2>
        <ul className="flex flex-col gap-3">
          {spacings.map((space) => (
            <li key={space.figma} className="flex items-center gap-6">
              <TokenLabel {...space} className="w-80 shrink-0" twClass={space.usage} />
              <span aria-hidden="true" className={`${space.className} h-4 bg-bg-brand`} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="radius" className="flex flex-col gap-6">
        <h2 id="radius" className="text-title-lg text-text-primary">
          모서리
        </h2>
        <ul className="grid grid-cols-5 gap-6">
          {radii.map((radius) => (
            <li key={radius.figma} className="flex flex-col gap-2">
              <span
                aria-hidden="true"
                className={`${radius.className} size-24 border border-border-strong bg-bg-muted`}
              />
              <TokenLabel {...radius} className="" twClass={radius.className} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="shadow" className="flex flex-col gap-6">
        <h2 id="shadow" className="text-title-lg text-text-primary">
          그림자 (본문 위에 뜨는 것에만)
        </h2>
        <ul className="grid grid-cols-3 gap-10">
          {shadows.map((shadow) => (
            <li
              key={shadow.figma}
              className={`${shadow.className} rounded-lg bg-bg-elevated p-6`}
            >
              <TokenLabel {...shadow} className="" twClass={shadow.className} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function TokenLabel({
  figma,
  cssVar,
  twClass,
  value,
  className,
}: {
  figma: string;
  cssVar: string;
  twClass: string;
  value: string;
  className: string;
}) {
  return (
    <div className={className}>
      <p className="text-title-sm text-text-primary">{figma}</p>
      <p className="text-label-sm text-text-tertiary">
        {cssVar} · {twClass}
      </p>
      <p className="text-label-sm text-text-secondary">{value}</p>
    </div>
  );
}
