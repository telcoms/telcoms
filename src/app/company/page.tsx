import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function CompanyPage() {
  return (
    <div className="w-full bg-slate-50">
      {/* 히어로 섹션 */}
      <section className="relative bg-slate-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/wp-content/uploads/2023/08/female-office-worker-making-phone-call.jpg"
          alt="사무실에서 미소 짓는 전화 상담 직원"
          fill
          className="object-cover opacity-80"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20 text-center">
          <span className="rounded-full bg-[#046bd2] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
            초기 가입 단말 비용 전액 지원
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl leading-tight">
            U+ 기업 인터넷 키폰전화
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg">
            쓰시던 전화번호 변경 없이 그대로 사용하며, 값비싼 키폰 교환 장비 설치 없이 랜선 꽂아 저렴하게 이용하는 합리적인 사무실 전화망을 구성하세요.
          </p>
        </div>
      </section>

      {/* 1. 특장점 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="text-sm font-bold text-[#046bd2]">업무용 키폰 전화 특장점</span>
            <h2 className="mt-2 text-3xl font-black text-slate-900 leading-tight">
              통화 효율은 끌어올리고 통신 요금은 다운!
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              자리비움 시 스마트폰으로 자동 착신전환, 부재중 안내 멘트 발송, 통화 녹음 및 관리자 사이트 내 문자 대량 전송 등 일반 유선전화에서는 불가능한 수많은 부가서비스를 추가 비용 없이(또는 실비로) 사용할 수 있습니다.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { title: '사무실 키폰 장치 불필요', desc: '고가의 키폰 주장치가 전혀 필요 없고, 랜선에 전화기만 꽂아 바로 돌려주기/당겨받기 내선 통화 가능' },
                { title: 'U+ 가입자 간 통화 100% 무료', desc: '국내 1위 U+ 기업인터넷전화 가입자 500만 회선 상호 간의 통화요금은 무조건 0원 무제한 무료' },
                { title: '일반 전화 대비 최대 30% 저렴', desc: '기본료 자체가 매우 낮고, 유선/휴대폰 발신 통화 요금이 일반 집전화 요금제에 비해 월등히 저렴' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#046bd2]/10 text-xs font-bold text-[#046bd2]">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-lg font-black text-slate-950 mb-6">합리적인 요금제 구성 (부가세 포함, 3년 약정)</h3>
            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-2">
              {[
                { name: '일반형 요금제', desc: '걸려오는 전화를 받는 목적의 소호 매장 전용', price: '2,200원 / 월' },
                { name: '고급형 (센트릭스)', desc: '사무실용 기본 키폰 기능 탑재', price: '3,300원 / 월' },
                { name: '자유통화 3 (25분 제공)', desc: '기본 음성 무료 통화 제공량 포함', price: '5,500원 / 월' },
                { name: '자유통화 4 (50분 제공)', desc: '소량 발신 사무실 추천 (가장 추천)', price: '6,600원 / 월' },
                { name: '자유통화 6 (100분 제공)', desc: '적당한 수준의 영업 전화 사무실', price: '8,800원 / 월' },
                { name: '자유통화 8 (150분 제공)', desc: '무료 통화 150분 제공', price: '11,000원 / 월' },
                { name: '자유통화 10 (250분 제공)', desc: '무료 통화 250분 제공', price: '13,200원 / 월' },
                { name: '자유통화 20 (550분 제공)', desc: '최신 LCD 단말기 무료, ARS, 녹취 10건 포함', price: '22,000원 / 월' },
                { name: '자유통화 30 (850분 제공)', desc: '충분한 통화량 필요 시 권장', price: '35,200원 / 월' },
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center py-2.5 border-b border-slate-100 last:border-0 text-sm">
                  <div>
                    <span className="font-bold text-slate-800">{row.name}</span>
                    <p className="text-xs text-slate-400 mt-0.5">{row.desc}</p>
                  </div>
                  <span className="font-black text-[#046bd2] text-sm shrink-0 ml-4">{row.price}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-6 border-t border-slate-150 pt-4 text-[11px] text-slate-400 leading-normal">
              * 통화 요율: 국내 시내외 3분당 41.8원 / 휴대폰 발신 10초당 12.87원 / 국제전화 1분당 55원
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
