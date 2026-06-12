import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-400 border-t border-slate-800 py-10 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* 하단 모노톤 로고 또는 회사명 */}
          <div>
            <Image
              src="/wp-content/uploads/2023/08/텔컴스telcoms_좌우조합.png"
              alt="텔컴스 로고"
              width={140}
              height={38}
              className="brightness-0 invert opacity-60 mb-2 h-auto w-auto object-contain"
            />
            <p className="text-sm text-slate-500">
              10년 이상의 노하우를 가진 기업 통신 설비 네트워크 전문 파트너
            </p>
          </div>

          {/* 간편 연락처 */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm">
            <div>
              <span className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">상담/문의</span>
              <a href="tel:02-6319-9000" className="text-lg font-bold text-white hover:text-[#046bd2] transition-colors">
                02-6319-9000
              </a>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">상담 가능 시간</span>
              <span className="text-white font-medium">평일 09:00 ~ 18:00 (주말/공휴일 휴무)</span>
            </div>
          </div>

        </div>

        {/* 법적 고지 및 사업자 상세 정보 */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13px] leading-relaxed">
          <div className="space-y-1 md:space-y-0.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span><strong className="font-bold text-slate-300">상호명</strong> : 주식회사 텔컴스 (Telcoms Inc.)</span>
              <span className="hidden md:inline text-slate-700">|</span>
              <span><strong className="font-bold text-slate-300">대표자</strong> : 김형진</span>
              <span className="hidden md:inline text-slate-700">|</span>
              <span><strong className="font-bold text-slate-300">사업자등록번호</strong> : 119-86-68569</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span><strong className="font-bold text-slate-300">주소</strong> : 경기도 광명시 범안로 996번길 6 광명티아모IT타워 1303호</span>
              <span className="hidden md:inline text-slate-700">|</span>
              <span><strong className="font-bold text-slate-300">정보관리책임자</strong> : 김형진</span>
            </div>
          </div>

          {/* 카피라이트 */}
          <div className="text-slate-500 text-xs">
            &copy; 2013 Telcoms Inc. All Rights Reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
