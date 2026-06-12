'use client';

export default function FloatingKakao() {
  return (
    <a
      href="https://open.kakao.com/o/sZnlzimg"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-16 items-center justify-center gap-3 rounded-full bg-[#FEE500] px-6 text-[#191919] shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-yellow-500/20 active:scale-95"
      title="카카오톡 실시간 상담 문의"
    >
      {/* 카카오톡 말풍선 아이콘 (SVG) - 2배에 가깝게 확대 */}
      <svg
        className="h-8 w-8"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 3c-5.523 0-10 3.702-10 8.27 0 2.925 1.83 5.502 4.582 7.025l-1.163 4.267c-.12.438.397.79.782.535l5.056-3.328c.243.023.49.041.743.041 5.523 0 10-3.702 10-8.27 0-4.568-4.477-8.27-10-8.27z" />
      </svg>
      {/* 우측 카카오톡 상담 강조 텍스트 */}
      <span className="text-base font-black tracking-tight text-[#191919] sm:text-lg">
        카카오톡 상담
      </span>
    </a>
  );
}
