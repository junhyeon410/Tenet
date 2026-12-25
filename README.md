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

## 현재 진행

1차를 와이어프레임 → 토큰 → 컴포넌트 → 코드 순서로 새로 만드는 중입니다.

- 끝난 것: 프로젝트 초기 설정(U01), Vercel 배포(U02), 디자인 토큰 코드화(U03, 2026-12-25 확정 값으로 바꿈. 확인 필요)
- 지금: 1차 와이어프레임
- 다음: 공통 컴포넌트 → 1-A(로그인·팀·초대) 구현과 배포
