import { createCn } from "cn/config"

// 클래스를 합칠 때 토큰 이름을 알려 준다. 글자 색(text-text-primary)과
// 글자 스타일(text-title-xl)이 둘 다 text-로 시작해서, 알려 주지 않으면 하나가 지워진다.
// globals.css의 글자 스타일·굵기·그림자 이름이 바뀌면 여기도 고친다.
export const cn = createCn({
  extend: {
    theme: {
      text: [
        "title-xl",
        "title-lg",
        "title-md",
        "title-sm",
        "body-lg",
        "body-md",
        "label-lg",
        "label-md",
        "label-sm",
        "label-sm-strong",
      ],
      "font-weight": ["regular", "medium", "semibold"],
      shadow: ["floating", "modal", "drag"],
    },
  },
})
