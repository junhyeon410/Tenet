// ⚠️ 예시(mock). 실제로 보내거나 저장하지 않고, 화면에만 남는다. DB를 연결하면 진짜 저장으로 바꾼다.
// 인터넷이 끊겨 있으면 실패해서, 실패 화면은 그때 볼 수 있다
export async function mockSendRequest() {
  if (!navigator.onLine) throw new Error("offline")
}
