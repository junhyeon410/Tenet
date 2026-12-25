# Tenet

> 파트끼리 주고받는 요청이 어디서 멈춰 있는지 보이고, 끝나면 내 기여와 팀의 맥락이 남는 짧은 프로젝트 팀용 도구

## 실행 방법

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

## 환경 변수

`.env.example`을 `.env.local`로 복사해 값을 채웁니다. `.env.local`은 git에 올라가지 않습니다.

| 이름 | 용도 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 프로젝트 URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase 공개(anon) 키 |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase 서버 전용 키 (브라우저 노출 금지) |
| `ANTHROPIC_API_KEY` | Anthropic API 키 (2차부터 사용) |
| `VOYAGE_API_KEY` | Voyage AI API 키 (2차부터 사용) |

## 기술 스택

Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Pretendard (npm `pretendard`)

## 디자인 토큰

- 값: `docs/design.md` · 대응: `/dev/tokens`
- 코드: `src/app/globals.css`
- 확인 페이지: http://localhost:3000/dev/tokens

## 기획 문서

`docs/README.md`에 문서 목록과 읽는 순서가 있습니다. 기준은 `docs/PRD_팀맥락_v8.md`입니다.

## 화면

| 주소 | 화면 | 상태 |
| --- | --- | --- |
| `/login` | S-01 로그인. 첫 주소(`/`)도 여기로 온다 | 구글에 연결하기 전이라 누르면 로그인한 것으로 친다. 확인 필요 |
| `/start` | S-03 팀 만들기(정보, 파트, 초대) | 저장하지 않고, 끝나면 예시 팀으로 간다. 확인 필요 |
| `/join/a1b2c3` | S-02 초대 참여 | 예시 코드 하나만 열리고 나머지는 만료 화면. 휴대폰에서는 PC 안내. 확인 필요 |
| `/install` | S-04 앱 설치 | [설치]는 앱 아이콘(로고)이 정해진 뒤 연결. 확인 필요 |
| `/timeline` | S-10 타임라인 | 예시 데이터로 화면만. 업무 상세·만들기(P-01), 요청 보내기(P-03), 요청 상세(P-02), 알림(P-06) 패널 포함, 고친 내용은 새로고침하면 사라짐. 확인 필요 |
| `/timeline?view=board` | S-11 보드(요청 열) | 예시 데이터. 카드 끌어서 옮기기, 파트·사람 필터 포함. 업무 열은 1-C. 확인 필요 |
| `/dev/tokens` | 디자인 토큰 확인용 | |
| `/dev/requests` | 요청 상세, 알림, 가입 흐름을 상태별로 바로 열어 보는 확인용 목록 | 예시 데이터 |

## 폴더 구조

- `src/app`: 주소마다 화면 하나
- `src/components`: Figma 컴포넌트와 이름이 같은 부품. `ui`는 버튼 같은 기본 부품, `timeline`은 타임라인 부품, `task`는 업무 패널 부품, `request`는 요청 패널 부품, `board`는 보드 부품, `notification`은 알림 부품, `entry`는 로그인부터 앱 설치까지의 부품
- `src/lib`: 날짜와 자리 계산. `mock`은 예시 데이터

## 현재 진행

1차 화면을 하나씩 Figma로 디자인하고 바로 구현하는 중입니다.

- 끝난 것: 프로젝트 초기 설정(U01), Vercel 배포(U02), 디자인 토큰 코드화(U03, 2026-12-25 확정 값으로 바꿈. 확인 필요)
- 지금: 타임라인 화면(S-10), 업무 패널(P-01), 요청 보내기 패널(P-03), 요청 상세 패널(P-02), 보드의 요청 열(S-11), 앱 안 알림(P-06)과 알림 동의 창, 가입 흐름(S-01~S-04). 확인 필요
- 다음: 브랜드 컨셉과 로고, 앱 설치 연결
