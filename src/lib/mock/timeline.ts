import type { Part, Plan } from "@/lib/timeline"

// ⚠️ 전부 예시 데이터(mock). DB를 연결하면 이 파일을 지운다.
// 이름과 업무는 Figma 타임라인 시안과 같다. 아바타는 사진 없이 이름 첫 글자로 통일했다(12/26 준현).

/** 시안과 똑같이 보이도록 오늘을 12월 9일로 고정했다. DB를 연결할 때 실제 날짜로 바꾼다 */
export const MOCK_TODAY = "2026-12-09"

export const mockTeam = { name: "SOPT 앱잼 · 팀 Tenet", initial: "S" }
export const mockMe = { name: "준현", role: "디자인 · 파트장" }
/** 지금 시각(오전 11:24)도 시안에 맞춰 고정했다. 자정부터 센 분 */
export const MOCK_NOW = 684

export const mockPlans: Plan[] = [
  { id: "p1", kind: "sprint", title: "1차 스프린트", start: "2026-12-07", end: "2026-12-18" },
  { id: "p2", kind: "sprint", title: "2차 스프린트", start: "2026-12-21", end: "2026-12-31" },
  { id: "p3", kind: "milestone", title: "중간 발표", start: "2026-12-18", end: "2026-12-18" },
  { id: "p4", kind: "milestone", title: "최종 제출", start: "2026-12-30", end: "2026-12-30" },
  { id: "p5", kind: "part", partId: "plan", title: "기능 정책 확정", start: "2026-12-07", end: "2026-12-11" },
  { id: "p6", kind: "part", partId: "design", title: "핵심 화면 디자인", start: "2026-12-07", end: "2026-12-16" },
  { id: "p7", kind: "part", partId: "server", title: "API 1차", start: "2026-12-08", end: "2026-12-18" },
  { id: "p8", kind: "part", partId: "design", title: "QA 반영", start: "2026-12-21", end: "2026-12-24" },
  { id: "p9", kind: "part", partId: "ios", title: "버그 수정, 스토어 제출", start: "2026-12-21", end: "2026-12-29" },
]

export const mockParts: Part[] = [
  {
    id: "design",
    name: "디자인",
    color: 2,
    members: [
      {
        id: "junhyun",
        name: "준현",
        isMe: true,
        items: [
          { id: "t1", type: "task", title: "홈 화면 시안 2차", start: "2026-12-07", end: "2026-12-09", status: "inProgress" },
          {
            id: "t2",
            type: "task",
            title: "프로필 화면 디자인",
            start: "2026-12-10",
            end: "2026-12-12",
            memo: "프로필 사진은 원형, 한 줄 소개는 선택",
          },
          { id: "t3", type: "task", title: "디자인 QA", start: "2026-12-14", end: "2026-12-16" },
        ],
      },
      {
        id: "haeun",
        name: "하은",
        items: [
          { id: "t4", type: "task", title: "컴포넌트 정리", start: "2026-12-07", end: "2026-12-07", status: "done" },
          { id: "t5", type: "task", title: "온보딩 화면 디자인", start: "2026-12-08", end: "2026-12-11", status: "inProgress" },
        ],
      },
    ],
  },
  {
    id: "plan",
    name: "기획",
    color: 1,
    members: [
      {
        id: "minji",
        name: "민지",
        items: [
          { id: "t6", type: "task", title: "결제 정책 확정", start: "2026-12-07", end: "2026-12-09", status: "inProgress" },
          { id: "t7", type: "task", title: "온보딩 기획서 v2", start: "2026-12-10", end: "2026-12-12" },
        ],
      },
      {
        id: "seoyeon",
        name: "서연",
        items: [
          { id: "t8", type: "task", title: "알림 정책 정리", start: "2026-12-07", end: "2026-12-08", status: "done" },
          { id: "t9", type: "task", title: "QA 시나리오 작성", start: "2026-12-11", end: "2026-12-15" },
        ],
      },
    ],
  },
  {
    id: "ios",
    name: "iOS",
    color: 6,
    members: [
      {
        id: "jihoon",
        name: "지훈",
        items: [
          { id: "t10", type: "task", title: "로그인 구현", start: "2026-12-07", end: "2026-12-07", status: "done" },
          { id: "t11", type: "task", title: "푸시 알림 연동", start: "2026-12-08", end: "2026-12-09", status: "inProgress" },
          { id: "a1", type: "absence", title: "시험", start: "2026-12-10", end: "2026-12-11" },
          { id: "t12", type: "task", title: "푸시 알림 테스트", start: "2026-12-14", end: "2026-12-15" },
          { id: "t13", type: "task", title: "프로필 화면 구현", start: "2026-12-16", end: "2026-12-18" },
        ],
      },
      {
        id: "doyun",
        name: "도윤",
        items: [
          { id: "t14", type: "task", title: "홈 화면 레이아웃", start: "2026-12-09", end: "2026-12-12" },
          { id: "t15", type: "task", title: "온보딩 화면 구현", start: "2026-12-14", end: "2026-12-17" },
          { id: "t18", type: "task", title: "스토어 제출 준비", start: "2026-12-14", end: "2026-12-16" },
        ],
      },
    ],
  },
  {
    id: "android",
    name: "안드로이드",
    color: 3,
    members: [
      {
        id: "yerin",
        name: "예린",
        items: [
          { id: "t16", type: "task", title: "로그인 화면 구현", start: "2026-12-07", end: "2026-12-10" },
          { id: "t19", type: "task", title: "앱 시작 화면 구현", start: "2026-12-14", end: "2026-12-15" },
        ],
      },
    ],
  },
  {
    id: "server",
    name: "서버",
    color: 8,
    members: [
      {
        id: "hyunwoo",
        name: "현우",
        items: [
          { id: "t17", type: "task", title: "이미지 업로드 API", start: "2026-12-08", end: "2026-12-11" },
        ],
      },
      {
        id: "taemin",
        name: "태민",
        items: [
        ],
      },
    ],
  },
]

/** 시안처럼 처음에 접어 두는 파트 */
export const mockClosedParts = ["android", "server"]
