# Tenet

> 한 줄 소개: (작성 예정)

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
| `ANTHROPIC_API_KEY` | Anthropic API 키 |
| `VOYAGE_API_KEY` | Voyage AI API 키 |

## 기술 스택

Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Pretendard (npm `pretendard`)

## 디자인 토큰

- 값: `docs/design.md` · 이름 대응표(Figma ↔ CSS 변수 ↔ Tailwind): `docs/tokens.md`
- 코드: `src/app/globals.css`
- 확인 페이지: http://localhost:3000/dev/tokens

## 현재 진행

- **U01** — 프로젝트 초기 설정
- **U02** — Vercel 배포
- **U03** — 디자인 토큰 코드화 (진행 중)
