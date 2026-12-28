import type { TeamRequest } from "@/lib/request"

// ⚠️ 전부 예시 데이터(mock). DB를 연결하면 이 파일을 지운다. 내용은 Figma 요청 상세 시안과 같다.

const appIcon: TeamRequest = {
  id: "q1",
  title: "앱 아이콘 최종 파일",
  taskId: "t18",
  fromId: "doyun",
  toPartId: "design",
  toMemberId: "junhyun",
  due: "2026-12-10",
  memo: "1024px PNG로 부탁드려요. 배경 있는 버전과 투명 버전이 둘 다 필요하고, 원본 피그마 링크도 같이 주세요.",
  status: "requested",
  sentAt: "어제 오후 3:10",
  messages: [
    { id: "m1", authorId: "doyun", at: "어제 오후 3:12", body: "배경 있는 버전이랑 투명 버전 둘 다 필요해요" },
  ],
}

const profileCopy: TeamRequest = {
  id: "s1",
  title: "프로필 항목 문구",
  taskId: "t2",
  fromId: "junhyun",
  toPartId: "plan",
  toMemberId: "minji",
  due: "2026-12-09",
  status: "requested",
  sentAt: "방금",
  messages: [],
}

const onboardingCopy: TeamRequest = {
  id: "r2",
  title: "온보딩 문구 확정",
  taskId: "t5",
  fromId: "junhyun",
  toPartId: "plan",
  toMemberId: "minji",
  due: "2026-12-09",
  memo: "온보딩 3장에 들어갈 제목과 설명 문구예요. 한 장에 두 줄까지 들어가요.",
  status: "delivered",
  sentAt: "월요일 오전 10:00",
  acceptedOn: "2026-12-07",
  delivery: { at: "오늘 오전 10:20", link: "https://www.notion.so/", memo: "온보딩 문구 v3" },
  messages: [
    { id: "m2", authorId: "minji", at: "어제 오후 5:40", body: "3번째 장은 두 줄로 줄여도 괜찮을까요?" },
    { id: "m3", authorId: "junhyun", at: "어제 오후 5:52", body: "네, 두 줄이면 화면에 딱 맞아요" },
  ],
}

const splashImage: TeamRequest = {
  id: "q2",
  title: "스플래시 이미지",
  taskId: "t19",
  fromId: "yerin",
  toPartId: "design",
  due: "2026-12-11",
  status: "requested",
  sentAt: "오늘 오전 9:28",
  messages: [{ id: "m4", authorId: "yerin", at: "오늘 오전 9:30", body: "다크 모드용도 같이 있으면 좋아요" }],
}

export const mockRequests: TeamRequest[] = [
  appIcon,
  splashImage,
  profileCopy,
  onboardingCopy,
  {
    id: "r1",
    title: "알림 권한 화면 시안",
    taskId: "t11",
    fromId: "jihoon",
    toPartId: "design",
    toMemberId: "haeun",
    due: "2026-12-12",
    status: "accepted",
    sentAt: "어제 오후 6:20",
    acceptedOn: "2026-12-09",
    messages: [],
  },
  {
    id: "r3",
    title: "로그인 에러 문구",
    taskId: "t10",
    fromId: "jihoon",
    toPartId: "plan",
    toMemberId: "seoyeon",
    due: "2026-12-08",
    status: "confirmed",
    sentAt: "월요일 오전 11:00",
    acceptedOn: "2026-12-07",
    delivery: { at: "어제 오후 2:00", link: "https://www.notion.so/", memo: "로그인 에러 문구" },
    confirmedAt: "어제 오후 4:30",
    messages: [],
  },
  {
    id: "r4",
    title: "푸시 인증 키 전달",
    taskId: "t11",
    fromId: "jihoon",
    toPartId: "server",
    toMemberId: "taemin",
    due: "2026-12-08",
    status: "accepted",
    sentAt: "월요일 오전 11:30",
    acceptedOn: "2026-12-07",
    messages: [],
  },
  {
    id: "r5",
    title: "예상 사용자 수 정리",
    taskId: "t17",
    fromId: "hyunwoo",
    toPartId: "plan",
    toMemberId: "seoyeon",
    due: "2026-12-11",
    status: "requested",
    sentAt: "오늘 오전 10:05",
    proposal: { byId: "seoyeon", at: "오늘 오전 11:15", due: "2026-12-14", reason: "QA 시나리오 먼저 쓰고 할게요" },
    messages: [],
  },
]

const acceptedIcon: TeamRequest = { ...appIcon, status: "accepted", acceptedOn: "2026-12-09" }

/** 상태마다 화면을 바로 열어 보기 위한 예시. /dev/requests에서 고른다 */
export const mockRequestExamples: Record<string, { label: string; request: TeamRequest }> = {
  "received-requested": { label: "받은 요청 · 요청됨", request: appIcon },
  "received-part": { label: "받은 요청 · 파트로 받음", request: splashImage },
  "received-undecided": { label: "받은 요청 · 마감일 미정", request: { ...appIcon, due: undefined } },
  "received-urgent": {
    label: "받은 요청 · 긴급",
    request: { ...appIcon, due: "2026-12-09", isUrgent: true, sentAt: "오늘 오전 11:05" },
  },
  "received-accepted": {
    label: "받은 요청 · 수락",
    request: {
      ...acceptedIcon,
      messages: [
        ...appIcon.messages,
        { id: "m5", authorId: "junhyun", at: "오늘 오전 11:20", body: "둘 다 드릴게요" },
      ],
    },
  },
  "received-overdue": {
    label: "받은 요청 · 마감 지남",
    request: { ...acceptedIcon, due: "2026-12-08", acceptedOn: "2026-12-07" },
  },
  "received-revising": {
    label: "받은 요청 · 수정 요청",
    request: {
      ...acceptedIcon,
      status: "revising",
      delivery: { at: "오늘 오전 11:40", link: "https://www.figma.com/", memo: "앱 아이콘 v1" },
      revision: { at: "오늘 오후 1:05", reason: "모서리 여백을 조금 더 주세요" },
    },
  },
  "sent-requested": { label: "보낸 요청 · 요청됨", request: profileCopy },
  "sent-adjusting": {
    label: "보낸 요청 · 날짜 조정",
    request: {
      ...profileCopy,
      proposal: {
        byId: "minji",
        at: "오늘 오후 2:10",
        due: "2026-12-10",
        reason: "결제 정책 먼저 끝내고 바로 할게요",
      },
      messages: [{ id: "m6", authorId: "minji", at: "오늘 오후 2:10", body: "오전 중에는 드릴 수 있어요" }],
    },
  },
  "sent-delivered": { label: "보낸 요청 · 전달됨", request: onboardingCopy },
  "sent-confirmed": {
    label: "보낸 요청 · 확인 완료",
    request: { ...onboardingCopy, status: "confirmed", confirmedAt: "오늘 오후 3:40" },
  },
  "sent-declined": {
    label: "보낸 요청 · 거절됨",
    request: {
      ...profileCopy,
      status: "declined",
      decline: { byId: "minji", at: "오늘 오후 2:10", reason: "이 문구는 서연이 정리하고 있어요" },
    },
  },
}
