// 디자인에는 있지만 아직 기능이나 화면이 없는 곳. 눌리지 않게 하고 이유를 알려 준다.
// 기능을 만들면 이 표시를 떼면 된다. 남은 곳은 NOT_READY로 검색
export const NOT_READY = {
  "aria-disabled": true,
  title: "아직 준비 중이에요",
} as const
