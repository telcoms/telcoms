import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingKakao from "@/components/FloatingKakao";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "기업통신 전문가 텔컴스 | 사무실인터넷 · 키폰전화 · 구내공사",
  description: "10년 이상 구내 공사 노하우! 사무실 전용 인터넷, 기업 인터넷 키폰 전화, 무선 라우터, 차량 관제 및 깔끔한 구내 랜공사까지 한 번에 컨설팅해 드리는 기업통신 전문가 텔컴스입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full scroll-smooth">
      <body className={`${notoSansKr.className} min-h-full flex flex-col bg-slate-50 text-slate-900 antialiased`}>
        <Header />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
        <FloatingKakao />
      </body>
    </html>
  );
}
