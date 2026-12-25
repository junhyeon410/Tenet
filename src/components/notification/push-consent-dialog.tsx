import { useRef } from "react"
import { AlertDialog } from "@base-ui/react/alert-dialog"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"

const OCCASIONS = ["새 요청이 왔을 때", "내 요청이 수락·거절·전달됐을 때", "마감 하루 전"]

/** 가입하고 처음 들어왔을 때 뜨는 알림 동의 창. 바깥을 눌러도 닫히지 않고, Esc는 [나중에]와 같다 */
export function PushConsentDialog({
  isWaiting,
  onAccept,
  onLater,
}: {
  /** 브라우저 허용 창이 떠 있는 동안 */
  isWaiting: boolean
  onAccept: () => void
  onLater: () => void
}) {
  const popup = useRef<HTMLDivElement>(null)
  return (
    <AlertDialog.Root open onOpenChange={(isOpen) => !isOpen && onLater()}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-20 bg-bg-overlay" />
        <AlertDialog.Popup
          ref={popup}
          // 버튼이 아니라 창에서 시작해야 무심코 Enter를 눌러 동의하지 않는다
          initialFocus={popup}
          className="fixed top-1/2 left-1/2 z-20 flex max-h-[calc(100vh-2rem)] w-100 -translate-1/2 flex-col gap-6 overflow-y-auto rounded-xl border border-border-subtle bg-bg-elevated px-6 pt-8 pb-6 shadow-modal outline-none"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-bg-emphasis">
              <Icon name="bell" className="size-5" />
            </span>
            <div className="flex flex-col gap-1">
              <AlertDialog.Title className="text-title-lg">
                {isWaiting ? "브라우저에서 [허용]을 눌러 주세요" : "Tenet 알림을 받을까요?"}
              </AlertDialog.Title>
              <AlertDialog.Description className="text-body-md text-text-secondary">
                {isWaiting ? "왼쪽 위에 뜬 창에서 허용하면 끝나요" : "창을 닫아 두어도 컴퓨터 화면에 표시돼요"}
              </AlertDialog.Description>
            </div>
          </div>
          {!isWaiting && (
            <ul className="flex flex-col gap-3 rounded-lg bg-bg-control p-4">
              {OCCASIONS.map((occasion) => (
                <li key={occasion} className="flex items-center gap-2 text-body-md">
                  <Icon name="success" className="text-icon-secondary" />
                  {occasion}
                </li>
              ))}
            </ul>
          )}
          <div className="flex gap-2">
            <Button size="large" className="flex-1" onClick={onLater}>
              나중에
            </Button>
            {!isWaiting && (
              <Button variant="primary" size="large" className="flex-1" onClick={onAccept}>
                동의하고 받기
              </Button>
            )}
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
