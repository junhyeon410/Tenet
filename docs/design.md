<!--
작성 안내
- 이 파일은 토큰 값과 코드 규칙만 정한다. 모양(레이아웃·컴포넌트·상태)은 Figma를 따른다 (10/7 준현)
- 2026-12-25 준현이 고른 B안(노션식 다크 정리)으로 값 전체를 다시 씀. 근거는 docs/43-token-proposal.md, 이전 판은 design-system/design-md-before-1225.md
- 값은 Figma Semantic 컬렉션의 "Dark (Notion)" 모드와 같다. 색은 Semantic 이름(`bg/canvas`)으로 부르고, 코드에서는 CSS 변수(`--bg-canvas`)와 클래스(`bg-bg-canvas`)로 쓴다. "shadcn 별명" 칸은 그 변수를 가리키는 별명이다. hex는 확인용
- 바꾸면 decisions.md에 기록하고 Figma 변수도 같이 고친다
- 옛 이름(`fg/*`, `brand/bg`, `space/*`)에서 새 이름으로의 대응은 docs/35-token-rename-map.md (이름만 유효, 값은 옛것)
- 이름 규칙은 docs/16-naming.md
-->

# Tenet — Style Reference

> 파트끼리 주고받는 요청이 어디서 멈춰 있는지 보이는 짧은 프로젝트 팀용 도구. 차분한, 또렷한, 믿을 수 있는.

**Theme:** dark (다크 하나만. 라이트 테마와 전환 기능은 만들지 않는다)
**Platform:** desktop 1440×900 (PWA). 모바일은 4차
**Brand:** 오렌지 #EA6036 (`border/brand`)
**모양의 기준:** [Figma 디자인](https://www.figma.com/design/DJPKBzoIPkwkPZtPqcBRpu/Design)

---

## 1. Colors — 바탕·글자·테두리

화면과 코드는 아래 Semantic 이름만 쓴다. Primitive(`neutral/90`, `brand/80`)를 직접 쓰지 않는다. 아이콘도 `icon/*`을 쓴다.

바탕 (위로 올라올수록 밝다)

| 토큰 | 값 | shadcn 별명 | 쓰는 곳 |
|---|---|---|---|
| `bg/canvas` | #191919 | `--background`, `--card` | 본문, 파트 카드 |
| `bg/subtle` | #191919 | | 본문과 같은 값 |
| `bg/muted` | #202020 | `--sidebar` | 팀 레일, 사이드바, 파트 머리줄, 주말 |
| `bg/elevated` | #252525 | `--popover` | 패널, 메뉴, 모달, 요청 블록 |
| `bg/control` | #2C2C2C | `--secondary` | 보조 버튼, 입력창, 타임라인의 계획 막대 |
| `bg/control-hover` · `-pressed` | #333333 · #3A3A3A | | |
| `bg/emphasis` | #383838 | | 칩, 개수 배지, 캘린더의 팀 전체 계획 막대 |
| `bg/segment-selected` | #4A4A4A | | 세그먼트에서 선택된 칸 |
| `bg/hover` · `bg/pressed` | 흰색 5.5% · 8% | `--accent` = `bg/hover` | 목록·메뉴 |
| `bg/selected` | 흰색 8% | | 선택된 메뉴. 파랑을 쓰지 않는다(파트 색과 헷갈림) |
| `bg/disabled` | 흰색 3% | | |
| `bg/overlay` | #0F0F0F 60% | | 모달 뒤 |

글자·아이콘

| 토큰 | 값 | shadcn 별명 | `bg/canvas` 위 대비 |
|---|---|---|---|
| `text/primary` | #D4D4D4 | `--foreground` | 11.9:1 |
| `text/secondary` | #ABABAB | | 7.7:1 |
| `text/tertiary` | #9B9B9B | `--muted-foreground` | 6.3:1 |
| `text/disabled` | #5A5A5A | | 비활성만 |
| `text/on-brand` | #FFFFFF | `--primary-foreground` | |
| `text/brand` | #F58E6B | | 7.5:1 |
| `icon/primary` · `secondary` · `disabled` | #D4D4D4 · #9B9B9B · #5A5A5A | | |
| `icon/brand` · `danger` · `warning` | #EA6036 · #FF7A66 · #E3B04B | | |

- `text/tertiary`를 `bg/emphasis` 위에 쓰지 않는다(4.2:1로 미달). 칩 글자는 `text/primary`
- `text/muted`(#7F7F7F)는 본문 위에서 4.4:1로 미달이라 쓰지 않는다

테두리

| 토큰 | 값 | shadcn 별명 | 쓰는 곳 |
|---|---|---|---|
| `border/subtle` | #2A2A2A | `--border` | 구분선, 날짜 선 |
| `border/default` | #333333 | | 카드 |
| `border/strong` | #4A4A4A | | 강조한 구분선 |
| `border/field` | #787878 | `--input` | 입력창, 체크박스, 요청 블록. 3:1 이상이 필요한 곳 |
| `border/focus` | #F17750 | `--ring` | 키보드 포커스 |
| `border/danger` | #FF7A66 | | 오류가 난 입력창 |

## 2. Colors — 브랜드·상태·파트

| 토큰 | 값 | shadcn 별명 | 쓰는 곳 |
|---|---|---|---|
| `bg/brand` · `-hover` · `-pressed` | #C44A1F · #AA4722 · #934121 | `--primary` | 주 버튼, 오늘 날짜 |
| `border/brand` | #EA6036 | | 오늘 선, 로고 |
| `bg/brand-subtle` + `text/brand` | #EA6036 20% + #F58E6B | | 팀 칸(첫 글자는 `label/md`) |
| `bg/warning-subtle` + `text/warning` | #362B17 + #E3B04B | | 요청됨 |
| `bg/info-subtle` + `text/info` | #1F3242 + #6F9CE0 | | 수락 |
| `bg/success-subtle` + `text/success` | #263A2D + #6DBA87 | | 확인 완료 |
| `bg/danger-subtle` + `text/danger` | #4A2722 + #FF7A66 | | 오류 |
| `bg/danger` | #CE2739 | `--destructive` | 삭제 버튼 |

- #EA6036 위에는 흰 글자를 올리지 않는다(3.37:1로 미달). 흰 글자는 `bg/brand` 위에

파트 색 (`part/1~8`). `bg`는 불투명 채움, `border`와 `fg`는 같은 값으로 왼쪽 막대와 제목에 쓴다. `border-subtle`은 `border`의 32%

| 번호 | 색 | bg | border · fg | 기본 파트 |
|---|---|---|---|---|
| 1 | pink | #4F2637 | #F082B0 | 기획 |
| 2 | yellow | #423302 | #CEA51E | 디자인 |
| 3 | green | #203E1E | #73C16B | 안드로이드 |
| 4 | teal | #014031 | #04C7A0 | |
| 5 | sky | #013D47 | #07BEDE | |
| 6 | blue | #1D3656 | #6CAEFF | iOS |
| 7 | indigo | #313055 | #A19EFF | |
| 8 | violet | #422A4C | #CB8DEA | 서버 |

- 파트가 8개를 넘으면 1번부터 다시 쓴다. 파트 색 옆에는 항상 파트 이름을 같이 둔다
- 완료된 업무: 채움과 막대 50%, 글자 `text/tertiary`
- 마우스를 올린 블록: 채움 위에 `bg/pressed`를 겹치고 글자는 `text/primary`로 바꾼다. 파트 색 글자를 그대로 두면 4.0~4.4:1로 미달이다
- 완료된 요청의 칩 글자는 `text/secondary`(5.1:1). `text/tertiary`는 미달

아바타 색 (`avatar/1~9`). 구글 사진이 없는 사람의 첫 글자 바탕이고, 글자는 `text/on-brand`다(12/28)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|
| #4A6FA5 | #AD4E7E | #8E5AA8 | #2F7778 | #866012 | #3E7D5A | #5C6BC0 | #B4583A | #66692B |

## 3. Typography

- Font: Pretendard Variable (fallback: system-ui, sans-serif). Figma 글자 스타일과 같다

| 스타일 | 크기 / 줄 간격 | 굵기 | 자간 |
|---|---|---|---|
| `title/xl` | 24 / 32 | 600 | -2% |
| `title/lg` | 20 / 28 | 600 | -2% |
| `title/md` | 16 / 24 | 600 | -1% |
| `title/sm` | 14 / 20 | 600 | -1% |
| `body/lg` | 16 / 26 | 400 | -1% |
| `body/md` | 14 / 22 | 400 | -1% |
| `label/lg` | 16 / 24 | 500 | -1% |
| `label/md` | 14 / 20 | 500 | -1% |
| `label/sm` | 12 / 16 | 500 | -1% |
| `label/sm-strong` | 12 / 16 | 600 | -1% |

- 굵기는 400·500·600, 크기는 24·20·16·14·12만. 12px보다 작게 쓰지 않는다

## 4. Spacing

- 간격은 `spacing/2·4·6·8·12·16·20·24·32·40`만 쓴다. 10, 14, 18은 쓰지 않는다
- 예외: 구분선과 테두리 1px, 블록 왼쪽 막대 3px

## 5. Radius

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `radius/sm` | 4 | 타임라인 블록 |
| `radius/md` | 6 | 버튼, 입력창, 메뉴 항목 |
| `radius/lg` | 8 | 카드 |
| `radius/xl` | 12 | 모달, 상세 패널 |
| `radius/full` | 999 | 칩, 배지, 아바타 |

## 6. Elevation

- 깊이는 바탕색 밝기로 먼저 표현한다. 그림자는 본문 위에 뜨는 것에만 쓴다: 메뉴·패널 `shadow/floating`(0 4 16), 모달 `shadow/modal`(0 8 32), 끌고 있는 블록 `shadow/drag`(0 2 6 + 0 16 40 -4). 색은 모두 `shadow/color`(검정 40%)
- 카드와 버튼에는 그림자를 넣지 않는다

## 7. 상태와 접근성 (코드 규칙)

컴포넌트 상태의 모양은 Figma 컴포넌트의 `state` 속성(default / hover / pressed / focus / disabled)을 따른다. 아래는 Figma에 담기지 않아 코드가 지켜야 하는 것이다.

- focus: 키보드로 이동할 때 항상 보인다(:focus-visible). 마우스 클릭에는 보이지 않아도 된다
- disabled: 투명도만으로 처리하지 않는다. 커서 not-allowed
- 상태는 색만으로 알리지 않는다. 오류 문장에는 항상 경고 아이콘을 붙인다(오류 글자가 링크 색과 비슷해 보일 수 있다)
- 누르는 것은 모두 44×44px 이상, 키보드로 조작할 수 있다
- 드래그로 하는 일은 모두 클릭·키보드로도 할 수 있다(WCAG 2.5.7)
- 아이콘만 있는 버튼에는 aria-label을 단다
- 글자 대비는 WCAG AA(본문 4.5:1) 이상. 1·2장에서 쓰지 말라고 한 조합만 피하면 된다

화면 상태: 모든 화면은 `default` / `loading` / `empty` / `error`를 만든다
- 에러가 나도 사용자가 입력한 내용은 지우지 않는다. 에러에는 [다시 시도]를 둔다
- 가짜 데이터는 화면에 "예시 데이터"로 표시한다
- AI 답변에는 항상 출처가 붙는다. 출처가 없으면 답 대신 [담당자에게 묻기]

## 8. Icons

- 아이콘은 직접 그린 Tenet 세트로 간다. 스타일은 작업 중(2026-11-26 기준 Figma L (5) Asset "Icons · Line 5차": 선 1.25, 끝 자르기, 위 모서리 열림). 확정되면 이 줄을 고친다
- 화면 코드는 `src/components/icon.tsx`의 Tenet 아이콘을 쓴다(2026-12-26, 타임라인에 쓰인 10개부터). 필요한 아이콘은 Figma에서 옮겨 더하고, lucide와 섞지 않는다
- 이모지는 쓰지 않는다

## 9. 코드에서 지킬 것

- 색은 Semantic 토큰으로만 쓴다. hex·px 값을 화면 코드에 직접 넣지 않는다
- 이 파일과 Figma 변수에 없는 색, 글자 크기, 굵기, 간격, 모서리 값을 새로 만들지 않는다. 필요하면 먼저 묻는다
- 그라데이션, 블러를 넣지 않는다. 그림자는 6장에 적은 곳에만
- 순수 검정 #000000 바탕 금지

## 10. 확정 범위 (2026-12-25, 타임라인 화면 기준)

타임라인 기본·마우스 올림·선택 화면이 실제로 쓴 값을 세어 나눴다. "확정"은 다음 화면에서 이유 없이 바꾸지 않는다는 뜻이다.

| | 확정 | 아직 화면에서 확인 안 함 |
|---|---|---|
| 색 | 바탕·글자·아이콘·테두리, 브랜드, 파트 1·2·3·6·8(지금 5개 파트) | 상태 색(요청됨·수락·확인 완료·오류), `bg/overlay`, 입력창, 파트 4·5·7 |
| 글자 | `title/xl·lg·sm`, `label/md·sm·sm-strong` | `title/md`, `body/lg·md`, `label/lg` |
| 간격 | 2·4·6·8·12, 화면 좌우 여백 24 | 16·20·32·40 |
| 모서리 | 4·6·8·full | 12(모달) |
| 그림자 | | 전부(패널, 메뉴, 모달이 나오면) |

예외: 파트 색 네모(10px)의 모서리는 2px.
