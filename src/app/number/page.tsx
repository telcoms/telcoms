import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function NumberPage() {
  return (
    <div className="w-full bg-slate-50">
      {/* 히어로 섹션 */}
      <section className="relative bg-slate-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/wp-content/uploads/2023/08/happy-young-asian-couple-realtor-agent-scaled.jpg"
          alt="상담원 직원들의 밝은 통화 모습"
          fill
          className="object-cover opacity-80"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20 text-center">
          <span className="rounded-full bg-[#046bd2] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
            지점 통합 단일 대표번호
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl leading-tight">
            U+ 전국대표번호 서비스
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg">
            전국 여러 지점에 분산된 전화번호나 콜센터를 외우기 쉽고 인지도가 높은 단 하나의 1544 / 1644 / 1800 번호로 통일하여 고객 응대를 고효율화합니다.
          </p>
        </div>
      </section>

      {/* 1. 특장점 및 도입 효과 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="text-sm font-bold text-[#046bd2]">도입 장점 및 효과</span>
            <h2 className="mt-2 text-3xl font-black text-slate-900 leading-tight">
              고객 신뢰도를 높여주는 기업의 대표 얼굴
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              업계 1위 수준의 방대한 번호 자원(53,000개 번호 보유)으로 원하시는 배열의 좋은 번호를 선점할 수 있습니다. 지사를 이전하거나 주소가 변경되어도 번호는 평생 그대로 유지됩니다.
            </p>

            <div className="mt-8 space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-2.5">
                <span className="text-[#046bd2] font-extrabold">✓</span>
                <p className="break-keep">
                  <strong className="font-extrabold text-[#046bd2]">브랜드 인지도 상승</strong> 쉬운 번호 사용으로 텔레마케팅 광고 노출 효과 및 신뢰도 극대화
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-[#046bd2] font-extrabold">✓</span>
                <p className="break-keep">
                  <strong className="font-extrabold text-[#046bd2]">성우 녹음 없는 ARS 설정</strong> 기계 합성음(TTS)이 아닌 성우 같은 자연스러운 문장 음성 변환 인사말 기능 무료
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-[#046bd2] font-extrabold">✓</span>
                <p className="break-keep">
                  <strong className="font-extrabold text-[#046bd2]">이중화 무중단 라우팅</strong> LG유플러스 고유의 백업국사 이중화 시스템으로 재난/재해 시에도 다른 지점으로 자동 착신전환 우회
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-lg font-black text-slate-950 mb-6">등급별 이용요금 (부가세 포함, 월 비용)</h3>
            <div className="space-y-4">
              {[
                { grade: '5등급 번호', desc: '일반적인 소규모 사업장, 스타트업에서 부담 없이 쓰는 번호', price: '월 22,000원' },
                { grade: '4등급 번호', desc: '대칭이 좋거나 기억하기 수월한 대표번호 배열', price: '월 55,000원' },
                { grade: '3등급 번호', desc: '프랜차이즈, 쇼핑몰 고객센터에서 자주 찾는 단골 번호', price: '월 110,000원' },
                { grade: '2등급 번호', desc: '외우기 매우 쉽고 직관적인 골드 등급 번호', price: '월 165,000원' },
                { grade: '1등급 번호', desc: '포털급 사이트, 대기업 고객센터 전용의 초프리미엄 최상위 번호', price: '월 330,000원' },
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0 text-sm">
                  <div>
                    <span className="font-bold text-slate-800">{row.grade}</span>
                    <p className="text-xs text-slate-400 mt-0.5">{row.desc}</p>
                  </div>
                  <span className="font-black text-[#046bd2] text-base shrink-0 ml-4">{row.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 상담문의 양식 */}
      <section className="bg-slate-100 py-12">
        <ContactForm />
      </section>
    </div>
  );
}
