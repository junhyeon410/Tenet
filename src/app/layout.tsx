import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Pretendard 가변 글꼴 (npm pretendard, OFL-1.1). 굵기는 400·500·600만 쓴다
const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tenet",
  description: "요청이 어디서 멈춰 있는지 보이는 팀 타임라인",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
