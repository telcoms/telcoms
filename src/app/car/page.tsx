import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function CarPage() {
  return (
    <div className="w-full bg-slate-50">
      {/* 히어로 섹션 */}
      <section className="relative bg-slate-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/wp-content/uploads/2023/08/truck-highway-road-with-container-import-export-logistic-transport-scaled.jpg"
          alt="운송 트럭 고속도로 주행"
          fill
          className="object-cover opacity-80"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20 text-center">
          <span className="rounded-full bg-[#046bd2] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
            법인 차량 통합 관리 솔루션
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl leading-tight">
            U+ 실시간 차량관제 서비스
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg">
            업무용 법인 차량의 실시간 위치와 운행 경로를 한눈에 파악하여, 국세청 세무 신고용 양식을 자동으로 작성해 주는 최적의 관리 시스템입니다.
          </p>
        </div>
      </section>

      {/* 1. 차량관제 장점 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="text-sm font-bold text-[#046bd2]">주요 핵심 기능</span>
            <h2 className="mt-2 text-3xl font-black text-slate-900 leading-tight">
              운행일지 수동 기입의 불편함은 이제 끝!
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              차량에 시공 없이 시거잭 방식이나 퓨즈 박스 방식의 고성능 GPS 단말기를 간편히 꽂기만 하면 즉시 연동됩니다. 매일 운행한 코스가 초정밀 2M 오차 한도로 자동 수집되며, 국세청 세무 경비 처리를 위한 운행일지가 클릭 한 번에 다운로드됩니다.
            </p>

            <div className="mt-8 space-y-6">
              {[
                { title: '세금 감면용 일지 자동 작성', desc: '출발/도착 주소와 주행거리가 자동으로 기록되어 국세청 제출용 일지 자동 빌드' },
                { title: 'eTAS 자동 운행 전송', desc: '교통안전공단 eTAS 시스템에 의무 제출해야 하는 DTG(디지털운행기록계) 운행 기록을 통신이 알아서 즉시 전송' },
                { title: '초정밀 실시간 관제 시스템', desc: '현재 움직이는 모든 차량의 실시간 위치, 속도, 시동 유무 상태를 PC 및 스마트폰으로 파악' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[320px] rounded-3xl overflow-hidden shadow-xl sm:h-[400px]">
            <Image
              src="/wp-content/uploads/2023/08/several-vans-trucks-parked-parking-lot-rent-scaled.jpg"
              alt="법인 배차 주차장"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. 도입 효과 및 추천 대상 */}
      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-900 sm:text-4xl">
              단 한 달 만에 체감하는 도입 시너지
            </h2>
            <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
              차량 사용의 사적인 이용율을 낮추고, 유류비와 소모품 비용을 대폭 절감하여 유휴 자산을 고효율화합니다.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: '회사 차량 경비 절감', items: ['• 사적 용도 사용에 따른 불필요한 유류비 절감', '• 실제 운행 데이터에 기초한 합리적 유류대 환급', '• 소모품 교체 주기 알림으로 정비비 세이브'] },
              { title: '예약 배차 시스템 혁신', items: ['• 사내 차량 예약 및 승인 절차를 모바일로 간소화', '• 외근/영업 직원들의 차량 사용 일정 충돌 방지', '• 실시간 공차 파악으로 빠른 긴급 외근 대처'] },
              { title: '난폭 운전 예방과 직원 안전', items: ['• 급출발, 급제동, 과속, 장시간 공회전 경보 알림', '• 운전 습관 점검 지수 제공으로 연비 개선 유도', '• 정밀 사고 분석 데이터로 보험금 할증 방지'] },
            ].map((card, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200/50">
                <h3 className="text-lg font-black text-slate-900 mb-4">{card.title}</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {card.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 요금 및 서비스 규정 */}
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <span className="text-sm font-bold text-[#046bd2]">가입 프로모션 단독 혜택</span>
        <h3 className="mt-2 text-3xl font-black text-slate-900 leading-tight">
          대당 합리적인 정액 요금 안내
        </h3>
        
        <div className="mt-8 rounded-3xl border-2 border-[#046bd2] bg-white p-8 shadow-md">
          <p className="text-sm text-slate-400">승용차 / 화물차 / 수입차 (1대당 월 비용)</p>
          <span className="block mt-4 text-4xl font-black text-[#046bd2] sm:text-5xl">
            월 13,200원
          </span>
          <p className="text-xs text-slate-400 mt-2">(3년 약정 결합 기준, 부가세 포함)</p>
          
          <div className="mt-6 border-t border-slate-100 pt-6 grid grid-cols-2 gap-4 text-left text-sm text-slate-600 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <span className="block font-bold text-slate-800">단말기 가격</span>
              <span className="block text-emerald-600 font-extrabold mt-1">0원 전액무료</span>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <span className="block font-bold text-slate-800">출장 설치비</span>
              <span className="block text-emerald-600 font-extrabold mt-1">0원 전액무료</span>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <span className="block font-bold text-slate-800">3년 A/S</span>
              <span className="block text-emerald-600 font-extrabold mt-1">무상 보증 지원</span>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <span className="block font-bold text-slate-800">관제 앱/PC</span>
              <span className="block text-emerald-600 font-extrabold mt-1">프로그램 제공</span>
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
