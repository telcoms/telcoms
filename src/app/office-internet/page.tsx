import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function OfficeInternet() {
  return (
    <div className="w-full bg-slate-50">
      {/* 히어로 섹션 */}
      <section className="relative bg-slate-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/wp-content/uploads/2023/08/side-view-cropped-unrecognizable-business-people-working-common-desk-scaled.jpg"
          alt="사무실 기업통신 환경"
          fill
          className="object-cover opacity-80"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20 text-center">
          <span className="rounded-full bg-[#046bd2] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
            사무실 전용 초고속 통신
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl leading-tight">
            기업용 인터넷 & 와이파이 설계
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg">
            속도 보장 1:1 전용선부터 가성비 최고 오피스넷, 음영 없는 기가 와이파이오피스까지 고객사 환경에 최적인 솔루션을 제안합니다.
          </p>
        </div>
      </section>

      {/* 1. 비즈온 섹션 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="bizon">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="text-sm font-bold text-[#046bd2]">U+ 비즈온</span>
            <h2 className="mt-2 text-3xl font-black text-slate-900 leading-tight">
              품질 보장형 프리미엄 전용회선
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed break-keep">
              다른 사무실과 속도를 공유하여 나누어 쓰지 않는 "1:1 대칭형 단독 회선"입니다. 양자내성암호(PQC) VPN 보안이 기본 탑재되어, 해킹과 개인정보 유출을 완벽 방지하는 가장 안전한 최고 등급 인터넷입니다.
            </p>
            
            <div className="mt-8 space-y-4">
              {[
                { title: '맞춤형 속도 초이스', desc: '업무 환경에 맞춰 100M ~ 1G까지 업/다운로드 최적 속도를 선택' },
                { title: '1:1 최고 품질 보장', desc: '속도 저하 없는 완벽한 대역폭 보증으로 본지사 연동 및 안정적인 서버 운영 가능' },
                { title: '철통 보안 강화', desc: '양자내성암호 VPN 장비로 네트워크 구간 전체를 원천 보호' },
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#046bd2]/10 text-xs font-bold text-[#046bd2]">
                    {index + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-xl bg-slate-100 p-4 text-sm font-bold text-slate-700">
              💡 이용요금: 가입 현황에 따른 맞춤 할인 적용으로, 상담 신청 시 무상 현장 방문 후 요금을 제안해 드립니다.
            </div>
          </div>
          
          <div className="relative h-[320px] rounded-3xl overflow-hidden shadow-xl sm:h-[400px] bg-slate-100 border border-slate-200/50">
            <Image
              src="/wp-content/uploads/2023/08/20230613-092827-864-7xgMobO4-e1691986613258.png"
              alt="비즈온 전용선"
              fill
              className="object-contain p-4"
            />
          </div>
        </div>
      </section>

      {/* 2. 오피스넷 섹션 */}
      <section className="bg-slate-100 py-16" id="officenet">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-bold text-[#046bd2]">U+ 오피스넷</span>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              PC 대수 무제한 가성비 최강 인터넷
            </h2>
            <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
              가정용 인터넷처럼 연결 PC 수가 늘어날 때 추가 요금 청구서(인증수 제한 팝업)가 뜨지 않고, 무제한 대수로 인터넷을 마음껏 사용할 수 있는 가성비 요금제입니다.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              { speed: '100M 오피스넷', desc: '이메일, 간단한 사무 웹서핑 위주의 5인 미만 소규모 소호 사무실에 적합', price: '유동IP 27,500원', fixed: '고정IP 38,500원' },
              { speed: '500M 오피스넷', desc: '클라우드 파일 공유, ERP 시스템 이용이 많고 안정성이 필요한 일반 중소사무실 추천', price: '유동IP 38,500원', fixed: '고정IP 49,500원' },
              { speed: '1G 오피스넷', desc: '대용량 그래픽 파일, 동영상 스트리밍 분석, 사내 서버나 나스(NAS) 구동 필수인 대역폭 필수 고객사', price: '유동IP 44,000원', fixed: '고정IP 55,000원' },
            ].map((plan, index) => (
              <div key={index} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div>
                  <h3 className="text-xl font-black text-slate-900">{plan.speed}</h3>
                  <p className="text-xs text-slate-400 mt-1">3년 약정 결합 기준 (DPS 결합, 부가세 포함)</p>
                  <p className="mt-4 text-sm text-slate-500 leading-relaxed">{plan.desc}</p>
                </div>
                
                <div className="mt-8 border-t border-slate-100 pt-6 space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium">유동 IP 기본회선:</span>
                    <span className="text-lg font-black text-[#046bd2]">{plan.price}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium">고정 IP 보안회선:</span>
                    <span className="text-base font-bold text-slate-800">{plan.fixed}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 와이파이오피스 섹션 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="wifioffice">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative h-[320px] rounded-3xl overflow-hidden shadow-xl sm:h-[400px] bg-slate-100 border border-slate-200/50 order-last lg:order-first">
            <Image
              src="/wp-content/uploads/2023/08/4-e1691989010682.jpg"
              alt="와이파이 오피스 AP 기기"
              fill
              className="object-contain p-4"
            />
          </div>
          
          <div>
            <span className="text-sm font-bold text-[#046bd2]">U+ 와이파이오피스</span>
            <h2 className="mt-2 text-3xl font-black text-slate-900 leading-tight">
              이동 중에도 끊김 없는 스마트 오피스 구축
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              사무실 내부를 이동해도 주파수가 충돌하거나 와이파이가 끊기지 않습니다. LG유플러스 전담 관제센터가 24시간 장비를 실시간 모니터링하여 오류 발생 시 즉각 대처하며 기기 고장 시 평생 무상 교체를 보장합니다.
            </p>

            {/* 요금표 테이블 */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-150 bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-slate-50 font-bold text-slate-800 border-b border-slate-150">
                  <tr>
                    <th className="p-4">주요 기기명</th>
                    <th className="p-4 text-right">3년 약정 (부가세 포함)</th>
                    <th className="p-4 text-right">5년 약정 (설치비 무료)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="p-4 font-bold text-slate-900">천장형 와이파이 AP (1대당)</td>
                    <td className="p-4 text-right text-slate-500">19,800원</td>
                    <td className="p-4 text-right font-bold text-[#046bd2]">16,500원</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">PoE 전원 공급 스위치</td>
                    <td className="p-4 text-right text-slate-500">4,400원</td>
                    <td className="p-4 text-right font-bold text-[#046bd2]">3,300원</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">AP 중앙 컨트롤러</td>
                    <td className="p-4 text-right text-slate-500">33,000원</td>
                    <td className="p-4 text-right font-bold text-[#046bd2]">27,500원</td>
                  </tr>
                </tbody>
              </table>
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
