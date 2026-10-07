# Tenet — Style Reference

> 팀 문서·회의록에서 결정을 모아 무엇이 지금 유효한지 구분해 주고, 그 기록으로 AI가 답하는 팀 서비스. 차분한, 또렷한, 믿을 수 있는.

**Theme:** dark (다크 하나만. 라이트 테마와 전환 기능은 만들지 않는다)
**Platform:** desktop 1440×900 (PWA). 모바일 화면은 만들지 않는다
**Brand:** 오렌지 #EA6036 (`brand/border`)
**모양의 기준:** 레이아웃·컴포넌트·상태 배지·hover 등 상태의 모양은 Figma 디자인(https://www.figma.com/design/DJPKBzoIPkwkPZtPqcBRpu/Design)을 따른다. 이 파일은 토큰 값과 코드 규칙만 정한다

---

## 1. Colors — 바탕·글자·테두리

화면과 코드는 아래 Semantic 이름만 쓴다. Primitive(`grey/30`, `brand/80`)를 직접 쓰지 않는다.
코드에서는 같은 이름의 CSS 변수(`--bg-canvas`)와 클래스(`bg-bg-canvas`)로 쓴다. 표의 "shadcn 별명" 칸은 그 변수를 가리키는 shadcn 별명이다.

바탕 (아래 레이어에서 위로 올라올수록 밝다)

| 토큰 | 값 | shadcn 별명 |
|---|---|---|
| `bg/base` | #1F1F1F | `--sidebar` |
| `bg/canvas` | #242424 | `--background` |
| `bg/surface` | #292929 | `--card` |
| `bg/raised` | #333333 | `--popover` |
| `bg/hover` | #383838 | `--accent` |
| `bg/pressed` | #2E2E2E | |
| `bg/disabled` | #141414 | |
| `bg/selected` | #452413 | |
| `bg/scrim` | 검정 60% | |

글자·아이콘

| 토큰 | 값 | shadcn 별명 |
|---|---|---|
| `fg/primary` | #FFFFFF | `--foreground` |
| `fg/secondary` | #D6D6D6 | |
| `fg/tertiary` | #ADADAD | `--muted-foreground` |
| `fg/disabled` | #5C5C5C | |
| `fg/on-brand` | #FFFFFF | `--primary-foreground` |
| `fg/link` | #F58E6B | |

테두리

| 토큰 | 값 | shadcn 별명 |
|---|---|---|
| `border/subtle` | #3D3D3D | `--border` |
| `border/default` | #666666 | `--input` |
| `border/strong` | #ADADAD | |
| `border/focus` | #FFFFFF | `--ring` |

## 2. Colors — 브랜드·오류·투표

| 토큰 | 값 | shadcn 별명 |
|---|---|---|
| `brand/bg` | #C44A1F | `--primary` |
| `brand/bg-hover` | #AA4722 | |
| `brand/bg-pressed` | #934121 | |
| `brand/border` | #EA6036 | |
| `danger/fg` | #FF7172 | |
| `danger/bg` | #451E1D | |
| `danger/solid` | #CE2739 | `--destructive` |
| `vote/1` ~ `vote/4` | #562C17 / #7D3B1F / #AA4722 / #EA6036 | |

- 투표 단계는 가능 인원 비율로 고른다: 1~25% `vote/1`, 26~50% `vote/2`, 51~75% `vote/3`, 76~100% `vote/4`
- #EA6036(`brand/border`, `vote/4`) 위에는 흰 글자를 올리지 않는다(3.37:1로 미달). `vote/4` 위 글자는 #242424(4.6:1), `vote/1~3` 위는 `fg/on-brand`
- 경고·성공용 노랑·초록은 Primitive에만 있고 쓰지 않는다

## 3. Typography

- Font: Pretendard Variable (fallback: system-ui, sans-serif). 한글이 기본이다
- 크기·줄 간격·굵기는 Figma 변수(`font/size/16` 등)와 글자 스타일 5개에 묶여 있다

| 스타일 | 크기 / 줄 간격 | 굵기 |
|---|---|---|
| `title` | 24 / 32 | 600 |
| `heading` | 18 / 24 | 600 |
| `subtitle` | 16 / 24 | 600 |
| `body` | 16 / 24 | 400 |
| `caption` | 13 / 20 | 400 |

- 굵기는 400과 600만. 크기는 24·18·16·13 네 종류만. 12px 이하는 쓰지 않는다. 자간은 폰트 기본값

## 4. Spacing

- 간격은 `space/4·8·12·16·24·32·48`만 쓴다. 10, 14, 18, 20 같은 중간값은 쓰지 않는다
- 예외: 구분선과 테두리 1px만

## 5. Radius

| 토큰 | 값 |
|---|---|
| `radius/4` | 4 |
| `radius/8` | 8 |
| `radius/12` | 12 |
| `radius/16` | 16 |
| `radius/24` | 24 |
| `radius/full` | 999 |

- 원형은 `radius/full`을 쓴다. 크기의 절반을 계산해 넣지 않는다

## 6. Elevation

- 그림자를 쓰지 않는다. 깊이는 바탕색 밝기로만 표현한다: `bg/base` → `bg/canvas` → `bg/surface` → `bg/raised`

## 7. 상태와 접근성 (코드 규칙)

컴포넌트 상태의 모양은 Figma 컴포넌트의 `state` 속성(default / hover / pressed / focus / disabled)을 따른다. 아래는 Figma에 담기지 않아 코드가 지켜야 하는 것이다.

- focus: 키보드로 이동할 때 항상 보인다(:focus-visible). 마우스 클릭에는 보이지 않아도 된다
- disabled: 투명도만으로 처리하지 않는다. 커서 not-allowed
- 상태는 색만으로 알리지 않는다. 오류 문장에는 항상 경고 아이콘을 붙인다(오류 글자가 링크 색과 비슷해 보일 수 있다)
- 누르는 것은 모두 44×44px 이상, 키보드로 조작할 수 있다
- 드래그로 하는 일은 모두 클릭·키보드로도 할 수 있다(WCAG 2.5.7)
- 아이콘만 있는 버튼에는 aria-label을 단다
- 글자 대비는 WCAG AA(본문 4.5:1) 이상. 1·2장의 글자 색 조합은 모두 통과한다

화면 상태: 모든 화면은 `default` / `loading` / `empty` / `error`를 만든다
- 에러가 나도 사용자가 입력한 내용은 지우지 않는다. 에러에는 [다시 시도]를 둔다
- 가짜 데이터는 화면에 "예시 데이터"로 표시한다
- AI 답변에는 항상 출처가 붙는다. 출처가 없으면 답 대신 [담당자에게 묻기]

## 8. Icons

- 아이콘 세트는 lucide 하나만(shadcn/ui 기본). 선 굵기 2px(기본값)
- 이모지는 쓰지 않는다

## 9. 코드에서 지킬 것

- 색은 Semantic 토큰으로만 쓴다. hex·px 값을 화면 코드에 직접 넣지 않는다
- 이 파일과 Figma 변수에 없는 색, 글자 크기, 굵기, 간격, 모서리 값을 새로 만들지 않는다. 필요하면 먼저 묻는다
- 그림자, 그라데이션, 블러를 넣지 않는다
- 순수 검정 #000000 바탕 금지 (`bg/scrim` 제외)
