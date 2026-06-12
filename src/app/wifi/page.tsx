import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function WifiPage() {
  return (
    <div className="w-full bg-slate-50">
      {/* 히어로 섹션 */}
      <section className="relative bg-slate-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/wp-content/uploads/2023/08/power-plant-with-blue-sky-scaled.jpg"
          alt="야외 스마트 팩토리 환경"
          fill
          className="object-cover opacity-80"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20 text-center">
          <span className="rounded-full bg-[#046bd2] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
            인터넷 공사 불가능 지역 해결책
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl leading-tight">
            선 없는 고속 무선 인터넷 (LTE 라우터)
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg">
            유선 인터넷망 구축이 어려운 곳에서도 전기 전원선만 연결하면 즉시 초고속 무선인터넷과 고품질 와이파이가 사용 가능해집니다.
          </p>
        </div>
      </section>

      {/* 1. 모바일 오피스넷 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-bold text-[#046bd2]">U+ 모바일 오피스넷</span>
          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            추가 요금 걱정 없는 정액제 데이터 무제한
          </h2>
          <p className="mt-3 text-slate-500 max-w-3xl mx-auto break-keep">
            공장, 창고, 건설 현장 등 유선 인터넷 설치가 복잡한 환경에 최적화된 산업용 고성능 LTE 인터넷입니다.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 items-center">
          <div>
            <h3 className="text-2xl font-black text-slate-900">모바일오피스넷이 추천되는 고객군</h3>
            <ul className="mt-6 space-y-4">
              {[
                { title: '넓은 물리 공간', text: '일반 공장, 물류 보세 창고, 분산된 설비 단지' },
                { title: '야외 활동 중심', desc: '건설 현장 가설 사무실, 축산 농장, 태양광 발전소, 글램핑/캠핑장' },
                { title: '이동식 매체', desc: '여객선, 임시 이벤트 행사장, 푸드 트럭, 선박 및 차량' },
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <svg className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <h5 className="font-bold text-slate-800">{item.title}</h5>
                    <p className="text-sm text-slate-500">{item.text || item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h4 className="font-black text-slate-950 text-base mb-4">대표 요금표 (3년 약정, 부가세 포함)</h4>
            <div className="space-y-3">
              {[
                { name: 'loT LTE MOF', desc: '기본 일 500MB 제공 (초과 시 4Mbps)', price: '27,500원' },
                { name: 'loT LTE MOF 385', desc: '기본 일 1GB 제공 (초과 시 4Mbps)', price: '31,500원' },
                { name: 'loT LTE MOF 539', desc: '기본 일 2GB 제공 (초과 시 4Mbps)', price: '39,200원' },
                { name: 'loT LTE MOF 990', desc: '기본 일 5GB 제공 (속도 제약 없음, 초과 시 5Mbps)', price: '63,000원' },
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center py-2.5 border-b border-slate-100 last:border-0 text-sm">
                  <div>
                    <span className="font-bold text-slate-800">{row.name}</span>
                    <p className="text-xs text-slate-400 mt-0.5">{row.desc}</p>
                  </div>
                  <span className="font-black text-[#046bd2] text-lg">{row.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. 모바일 라우터 */}
      <section className="bg-slate-150 py-16 border-y border-slate-200/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm order-last lg:order-first">
              <h4 className="font-black text-slate-950 text-base mb-4">라우터 휴대용 요금 (부가세 포함)</h4>
              <div className="space-y-3">
                {[
                  { name: '스마트기기 데이터 10GB', desc: '월 10GB 기본 제공 (기본량 소진 시 차단)', price: '16,500원' },
                  { name: '스마트기기 데이터 20GB', desc: '월 20GB 기본 제공 (기본량 소진 시 차단)', price: '24,750원' },
                  { name: '스마트기기 걱정없는 25GB', desc: '월 25GB 제공 + 다 쓰면 하루 2GB(3Mbps) 무제한', price: '65,890원' },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between items-center py-2.5 border-b border-slate-100 last:border-0 text-sm">
                    <div>
                      <span className="font-bold text-slate-800">{row.name}</span>
                      <p className="text-xs text-slate-400 mt-0.5">{row.desc}</p>
                    </div>
                    <span className="font-black text-slate-900 text-base">{row.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-sm font-bold text-[#046bd2]">U+ 모바일 라우터</span>
              <h3 className="mt-2 text-3xl font-black text-slate-900 leading-tight">
                주머니 속 작은 와이파이 기기
              </h3>
              <p className="mt-4 text-slate-600 leading-relaxed break-keep">
                출장이 많은 영업직군, 외부 현장 취재 기사, 또는 노트북/태블릿을 외부에서 안전하게 연동해 일해야 하는 금융/보험 설계사 분들께 추천하는 휴대용 배터리 충전식 와이파이 라우터입니다.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-slate-500">
                <li>• 라우터 1대로 최대 10대의 스마트기기 동시 링크 지원</li>
                <li>• 보안 취약한 카페 공공 와이파이 대신 해킹 우려 없는 LTE 통신망 사용</li>
                <li>• 손안에 쏙 들어오는 가벼운 크기로 뛰어난 휴대성 보장</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 3. 결제 라우터 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="text-sm font-bold text-[#046bd2]">U+ 결제 라우터</span>
            <h3 className="mt-2 text-3xl font-black text-slate-900 leading-tight">
              카드 결제기 및 POS 시스템 전용
            </h3>
            <p className="mt-4 text-slate-600 leading-relaxed break-keep">
              자판기, 주차 사전 정산기, 매장 POS 등 대용량 동영상이나 이미지 전송 없이 오직 "카드 결제 승인 데이터"만 필요한 비즈니스 장비에 물려 쓰는 초저가형 라우터입니다. 결제 승인에 쓰이는 데이터량은 차감되지 않고 무제한 전송됩니다.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              인터넷 선을 길게 끌고 와 매장 미관을 해치지 않고, 간단한 전원 소켓 연결만으로 포스기 카드 긁기 및 전송 통신망을 세팅할 수 있습니다.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h4 className="font-black text-slate-950 text-base mb-4">결제 전용 요금제 (3년 약정, 부가세 포함)</h4>
            <div className="space-y-3">
              {[
                { name: 'loT LTE 50', desc: '월 40MB 제공 (결제승인 외 간단 보고용)', price: '5,500원' },
                { name: 'loT LTE 65', desc: '월 140MB 제공', price: '7,150원' },
                { name: 'loT LTE 90', desc: '월 600MB 제공', price: '9,900원' },
                { name: 'loT LTE 100', desc: '월 1GB 제공 (키오스크 연동 권장)', price: '11,000원' },
                { name: 'loT LTE 120', desc: '월 1.4GB 제공', price: '13,200원' },
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center py-2.5 border-b border-slate-100 last:border-0 text-sm">
                  <div>
                    <span className="font-bold text-slate-800">{row.name}</span>
                    <p className="text-xs text-slate-400 mt-0.5">{row.desc}</p>
                  </div>
                  <span className="font-black text-[#046bd2] text-base">{row.price}</span>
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
