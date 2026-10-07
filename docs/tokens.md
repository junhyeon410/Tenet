# 디자인 토큰 대응표

Figma 변수 이름 ↔ CSS 변수 ↔ Tailwind 클래스. 값은 `docs/design.md`, 코드는 `src/app/globals.css`.
눈으로 확인: 개발 서버에서 `/dev/tokens`

## 규칙

- CSS 변수: Figma 이름 그대로 (`bg/canvas` → `--bg-canvas`, `brand/bg` → `--brand-bg`). Semantic 변수는 Primitive를 가리킨다
- shadcn 변수는 Semantic 변수를 가리키는 별명이다 (`--primary: var(--brand-bg)`)
- **화면 코드의 색 클래스는 Figma 이름 클래스만 쓴다**: Figma 이름의 `/`를 `-`로 바꾸고 앞에 `bg-` / `text-` / `border-` 등을 붙인다
  - 예: `bg/canvas` → `bg-bg-canvas`, `fg/primary` → `text-fg-primary`, `border/subtle` → `border-border-subtle`
  - 같은 색을 다른 속성에도 쓸 수 있다 (예: 아이콘 색 `text-brand-border`, 포커스 링 `outline-border-focus`)
- shadcn 이름 클래스(`bg-background` 등)는 shadcn 부품용이다. 화면 코드에서는 쓰지 않는다
- Tailwind 기본 색·글자 크기·굵기·모서리는 지웠다. 이 표에 있는 클래스만 쓸 수 있다
- 간격은 Tailwind 기본(4px 단위)을 그대로 쓴다. 단 4·8·12·16·24·32·48만 쓴다
- Primitive(`grey/30`, `brand/80` 등)는 CSS 변수(`--grey-30`)로만 있고 클래스는 없다

## 색 — Semantic (30개)

### 바탕

| Figma | CSS 변수 | 화면 코드 클래스 | shadcn 별명 (변수 · 클래스) |
|---|---|---|---|
| `bg/base` | `--bg-base` | `bg-bg-base` | `--sidebar` · `bg-sidebar` |
| `bg/canvas` | `--bg-canvas` | `bg-bg-canvas` | `--background` · `bg-background` |
| `bg/surface` | `--bg-surface` | `bg-bg-surface` | `--card` · `bg-card` |
| `bg/raised` | `--bg-raised` | `bg-bg-raised` | `--popover` · `bg-popover` |
| `bg/hover` | `--bg-hover` | `bg-bg-hover` | `--accent` · `bg-accent` |
| `bg/pressed` | `--bg-pressed` | `bg-bg-pressed` | — |
| `bg/disabled` | `--bg-disabled` | `bg-bg-disabled` | — |
| `bg/selected` | `--bg-selected` | `bg-bg-selected` | — |
| `bg/scrim` | `--bg-scrim` | `bg-bg-scrim` | — |

### 글자·아이콘

| Figma | CSS 변수 | 화면 코드 클래스 | shadcn 별명 (변수 · 클래스) |
|---|---|---|---|
| `fg/primary` | `--fg-primary` | `text-fg-primary` | `--foreground` · `text-foreground` |
| `fg/secondary` | `--fg-secondary` | `text-fg-secondary` | — |
| `fg/tertiary` | `--fg-tertiary` | `text-fg-tertiary` | `--muted-foreground` · `text-muted-foreground` |
| `fg/disabled` | `--fg-disabled` | `text-fg-disabled` | — |
| `fg/on-brand` | `--fg-on-brand` | `text-fg-on-brand` | `--primary-foreground` · `text-primary-foreground` |
| `fg/link` | `--fg-link` | `text-fg-link` | — |

### 테두리

| Figma | CSS 변수 | 화면 코드 클래스 | shadcn 별명 (변수 · 클래스) |
|---|---|---|---|
| `border/subtle` | `--border-subtle` | `border-border-subtle` | `--border` · `border-border` |
| `border/default` | `--border-default` | `border-border-default` | `--input` · `border-input` |
| `border/strong` | `--border-strong` | `border-border-strong` | — |
| `border/focus` | `--border-focus` | `border-border-focus` | `--ring` · `border-ring`, `ring-ring`, `outline-ring` |

### 브랜드

| Figma | CSS 변수 | 화면 코드 클래스 | shadcn 별명 (변수 · 클래스) |
|---|---|---|---|
| `brand/bg` | `--brand-bg` | `bg-brand-bg` | `--primary` · `bg-primary` |
| `brand/bg-hover` | `--brand-bg-hover` | `bg-brand-bg-hover` | — |
| `brand/bg-pressed` | `--brand-bg-pressed` | `bg-brand-bg-pressed` | — |
| `brand/border` | `--brand-border` | `border-brand-border` | — |

### 오류

| Figma | CSS 변수 | 화면 코드 클래스 | shadcn 별명 (변수 · 클래스) |
|---|---|---|---|
| `danger/fg` | `--danger-fg` | `text-danger-fg` | — |
| `danger/bg` | `--danger-bg` | `bg-danger-bg` | — |
| `danger/solid` | `--danger-solid` | `bg-danger-solid` | `--destructive` · `bg-destructive` |

### 투표

| Figma | CSS 변수 | 화면 코드 클래스 | shadcn 별명 (변수 · 클래스) |
|---|---|---|---|
| `vote/1` | `--vote-1` | `bg-vote-1` | — |
| `vote/2` | `--vote-2` | `bg-vote-2` | — |
| `vote/3` | `--vote-3` | `bg-vote-3` | — |
| `vote/4` | `--vote-4` | `bg-vote-4` | — |

### shadcn 별명 중 Figma에 짝이 없는 것 (U03에서 연결)

shadcn 부품이 쓰는 이름이라 남겨 둔다. 화면 코드에서는 쓰지 않는다.

| shadcn 변수 | 가리키는 변수 |
|---|---|
| `--card-foreground`, `--popover-foreground`, `--secondary-foreground`, `--accent-foreground`, `--sidebar-accent-foreground` | `--fg-primary` |
| `--sidebar-foreground` | `--fg-secondary` |
| `--secondary`, `--muted` | `--bg-surface` |
| `--sidebar-primary` / `--sidebar-primary-foreground` | `--brand-bg` / `--fg-on-brand` |
| `--sidebar-accent` | `--bg-hover` |
| `--sidebar-border` / `--sidebar-ring` | `--border-subtle` / `--border-focus` |

## 글자

| Figma 글자 스타일 | 크기 / 줄 간격 / 굵기 | Tailwind 클래스 |
|---|---|---|
| `title` | 24 / 32 / 600 | `text-title` |
| `heading` | 18 / 24 / 600 | `text-heading` |
| `subtitle` | 16 / 24 / 600 | `text-subtitle` |
| `body` | 16 / 24 / 400 | `text-body` |
| `caption` | 13 / 20 / 400 | `text-caption` |

| Figma 변수 | CSS 변수 | Tailwind 클래스 |
|---|---|---|
| `font/family` | `--font-pretendard` (next/font) | `font-sans` (기본값) |
| `font/weight/regular` | `--font-weight-regular` | `font-regular` |
| `font/weight/semibold` | `--font-weight-semibold` | `font-semibold` |
| `font/size/24·18·16·13` | `--font-size-24` 등 | 없음 (글자 스타일 클래스로 쓴다) |
| `font/line-height/32·24·20` | `--font-line-height-32` 등 | 없음 (글자 스타일 클래스로 쓴다) |

## 간격

| Figma | Tailwind (4px 단위) | 예 |
|---|---|---|
| `space/4` | `1` | `p-1`, `gap-1` |
| `space/8` | `2` | `p-2`, `gap-2` |
| `space/12` | `3` | `p-3`, `gap-3` |
| `space/16` | `4` | `p-4`, `gap-4` |
| `space/24` | `6` | `p-6`, `gap-6` |
| `space/32` | `8` | `p-8`, `gap-8` |
| `space/48` | `12` | `p-12`, `gap-12` |

## 모서리

| Figma | CSS 변수 | Tailwind 클래스 |
|---|---|---|
| `radius/4` | `--radius-4` | `rounded-4` |
| `radius/8` | `--radius-8` | `rounded-8` |
| `radius/12` | `--radius-12` | `rounded-12` |
| `radius/16` | `--radius-16` | `rounded-16` |
| `radius/24` | `--radius-24` | `rounded-24` |
| `radius/full` | `--radius-full` | `rounded-full` |
