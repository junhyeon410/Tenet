import type { Todo } from "@/lib/day"
import { MOCK_TODAY } from "@/lib/mock/timeline"

// ⚠️ 전부 예시 데이터(mock). DB를 연결하면 이 파일을 지운다. 내용은 Figma 타임라인 · 일 시안과 같다.
const at = (start: number, end: number) => ({ start: start * 60, end: end * 60 })

export const mockTodos: Todo[] = [
  { id: "d1", memberId: "junhyun", title: "홈 상단 배너", time: at(10, 12) },
  { id: "d2", memberId: "junhyun", title: "카드 목록 정리", time: at(14, 16) },
  { id: "d3", memberId: "junhyun", title: "파트 회의", time: at(17, 18), isMeeting: true },
  { id: "d4", memberId: "junhyun", title: "온보딩 문구 확인", note: "민지 · 기획 요청 · 오늘까지" },
  { id: "d5", memberId: "junhyun", title: "알림 아이콘 정리" },
  { id: "d6", memberId: "haeun", title: "온보딩 화면 디자인", time: at(9.5, 12) },
  { id: "d7", memberId: "haeun", title: "온보딩 화면 디자인", time: at(13, 15) },
  { id: "d8", memberId: "haeun", title: "파트 회의", time: at(17, 18), isMeeting: true },
  { id: "d9", memberId: "minji", title: "결제 정책 확정", time: at(10, 13) },
  { id: "d10", memberId: "jihoon", title: "푸시 알림 연동", time: at(13, 17) },
  { id: "d11", memberId: "doyun", title: "홈 화면 레이아웃", time: at(10, 13) },
  { id: "d12", memberId: "yerin", title: "로그인 화면 구현", time: at(11, 13) },
  { id: "d13", memberId: "yerin", title: "로그인 화면 구현", time: at(14, 17) },
  { id: "d14", memberId: "hyunwoo", title: "이미지 업로드 API", time: at(14, 18) },
].map((todo) => ({ ...todo, date: MOCK_TODAY }))
