'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menus = [
    { name: '구축사례', path: '/setup' },
    { name: '무선인터넷', path: '/wifi' },
    { name: '차량관제', path: '/car' },
    { name: '오피스인터넷', path: '/office-internet' },
    { name: '매장인터넷', path: '/store' },
    { name: '전국대표번호', path: '/number' },
    { name: '기업용전화', path: '/company' },
    { name: '회사소개', path: '/intro' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md shadow-sm">
      {/* 1단: 로고 및 대형 배너 (전화번호 및 네이버 블로그) */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        
        {/* 로고와 대형 배너들을 묶는 왼쪽 영역 */}
        <div className="flex items-center gap-5 lg:gap-8">
          {/* 로고 영역 */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/wp-content/uploads/2023/08/텔컴스telcoms_좌우조합.png"
              alt="기업통신 전문가 텔컴스 로고"
              width={160}
              height={45}
              priority
              className="h-auto w-auto max-h-11 object-contain"
            />
          </Link>

          {/* 데스크톱 전용: 블로그 배너 & 전화번호 배너 (로고 옆에 나란히 배치) */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4 ml-[280px]">
            {/* 네이버 블로그 배너 (크기 2배) */}
            <a
              href="https://blog.naver.com/lgubiz"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-full bg-[#1EC800] px-6 py-3 text-base lg:text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-[#19ab00] hover:scale-105 active:scale-100 shrink-0"
              title="텔컴스 네이버 블로그"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[11px] font-black text-[#1EC800] transition-colors duration-200 group-hover:bg-slate-50">
                Blog
              </span>
              <span>텔컴스 네이버 블로그 보기</span>
            </a>

            {/* 상담 번호 배너 (크기 2배) */}
            <a
              href="tel:02-6319-9000"
              className="flex items-center gap-2.5 rounded-full bg-[#046bd2] px-6 py-3 text-lg lg:text-xl font-extrabold text-white shadow-md transition-all duration-200 hover:bg-[#035bb8] hover:scale-105 active:scale-100 shrink-0"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 01-7.108-7.108c-.145-.44.02-1.02.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.11-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              02-6319-9000
            </a>
          </div>
        </div>

        {/* 모바일 햄버거 메뉴 버튼 & 전화 연결 버튼 */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="tel:02-6319-9000"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#046bd2]/10 text-[#046bd2]"
            title="전화 연결"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 01-7.108-7.108c-.145-.44.02-1.02.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.11-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
              />
            </svg>
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none"
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
          >
            <span className="sr-only">메뉴 열기</span>
            {isOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>

      </div>

      {/* 2단: 데스크톱 메뉴 영역 (아래쪽으로 내리고 가로선 및 배경색 처리) */}
      <nav className="hidden md:flex border-t border-slate-100 bg-slate-50/50 py-3.5 justify-center items-center gap-8 lg:gap-12">
        {menus.map((menu) => (
          <Link
            key={menu.path}
            href={menu.path}
            className="text-[15px] lg:text-[16px] font-bold text-slate-700 transition-colors duration-200 hover:text-[#046bd2]"
          >
            {menu.name}
          </Link>
        ))}
      </nav>

      {/* 모바일 서랍 메뉴 */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white" id="mobile-menu">
          <div className="space-y-1 px-4 py-3">
            {menus.map((menu) => (
              <Link
                key={menu.path}
                href={menu.path}
                onClick={() => setIsOpen(false)}
                className="block rounded-md px-3 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#046bd2]"
              >
                {menu.name}
              </Link>
            ))}
            <div className="border-t border-slate-100 pt-3 flex items-center justify-between px-3">
              <a
                href="https://blog.naver.com/lgubiz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-slate-600"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1EC800] text-xs font-bold text-white">B</span>
                네이버 블로그 바로가기
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
