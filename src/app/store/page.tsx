import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function StorePage() {
  return (
    <div className="w-full bg-slate-50">
      {/* 히어로 섹션 */}
      <section className="relative bg-slate-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/wp-content/uploads/2023/08/concept-small-business-sevice-woman-saleswoman-apron-counter-with-cashbox-working-clothes-shop-touchscreen-pos-scaled.jpg"
          alt="매장 포스기 계산 환경"
          fill
          className="object-cover opacity-80"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20 text-center">
          <span className="rounded-full bg-[#046bd2] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
            소상공인 매장 가입 결합할인
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl leading-tight">
            U+ 우리가게패키지
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg">
            매장 운영에 필수적인 초고속 인터넷, 단골 관리 전화, 화재/도난 방지 안심 CCTV를 한데 묶어 결합하고 파격적인 요금 할인 혜택을 누리세요.
          </p>
        </div>
      </section>

      {/* 1. 패키지 요금 테이블 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-bold text-[#046bd2]">초특가 요금 요약</span>
          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            가게 규모와 서비스 맞춤형 패키지 3종
          </h2>
          <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
            따로따로 가입하시는 것보다 묶어서 결합 신청 시 최대 62%의 매월 통신 비용이 파격 할인됩니다.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              name: '실속 패키지',
              desc: '카드 결제 포스기와 고객 전화 문의 응대만 필요한 소규모 개인 매장에 적합한 구성',
              features: ['100M 기가와이파이 인터넷', '단골 발신 표시 인터넷 전화 1대', '인터넷 고장 시 즉시 LTE망 백업 전환'],
              price: '27,500원',
            },
            {
              name: '안심 패키지',
              desc: '도난/화재 예방을 위해 철저한 보안 모니터링이 필요한 요식업, 카페, 옷가게 추천 구성',
              features: ['500M 고속 인터넷 + 와이파이', '인터넷 전화 1대', '지능형 CCTV 1대 (Full-HD, 야간감지)', '에스원 긴급 무상 출동 서비스 연 24회'],
              price: '40,700원',
              popular: true,
            },
            {
              name: '올인원 패키지',
              desc: '내방 고객이 대기하며 즐길 수 있는 고화질 TV 방송 채널 시청까지 한 번에 풀세트 구성',
              features: ['1G 초고속 인터넷 + 와이파이', '인터넷 전화 1대', '지능형 CCTV 2대', 'U+ IPTV 비즈니스 베이직 채널', '디지털 웰컴 보드 서비스 제공'],
              price: '52,800원',
            },
          ].map((pack, i) => (
            <div
              key={i}
              className={`relative flex flex-col justify-between rounded-3xl bg-white p-8 shadow-md border-2 ${
                pack.popular ? 'border-[#046bd2] scale-105' : 'border-slate-100'
              }`}
            >
              {pack.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#046bd2] px-4 py-1 text-xs font-bold text-white uppercase tracking-wider">
                  인기 패키지
                </span>
              )}
              
              <div>
                <h3 className="text-2xl font-black text-slate-900">{pack.name}</h3>
                <p className="mt-3 text-sm text-slate-500 leading-normal">{pack.desc}</p>
                
                <ul className="mt-6 space-y-2 border-t border-slate-100 pt-6">
                  {pack.features.map((feat, idx) => (
                    <li key={idx} className="text-sm font-semibold text-slate-700 flex gap-2">
                      <span className="text-[#046bd2]">&bull;</span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <span className="text-xs text-slate-400 block mb-1">월 요금 (3년 약정, 부가세 포함)</span>
                <span className="text-3xl font-black text-slate-950 block">
                  {pack.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. 사장님 광장 무료 제휴 혜택 */}
      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-bold text-emerald-600">가입 혜택 스페셜 서비스</span>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              120만원 상당 사장님 광장 무료 제공
            </h2>
            <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
              우리가게패키지 가입 사장님들께 매장 필수 서비스를 최대 1년간 무료로 사용하실 수 있는 단독 특별 혜택을 선사합니다.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: '세무 / 노무 지원', desc: '종합소득세, 부가세 신고 및 급여 계산, 근로계약서 양식 등 노무 대리 1년 무료 제공' },
              { title: '방역 및 해충 방제', desc: '세스코 또는 방역 전문 대기업의 정기 매장 소독/해충 차단 솔루션 3개월 무상 지원' },
              { title: '매장 전문 딥 크리닝', desc: '에어컨 필터 세척, 주방 후드 기름때 제거, 바닥 광택 청소 무료 바우처 제공' },
              { title: '블로그 홍보 체험단', desc: '파워 블로거 및 인플루언서 10인 매장 방문 시식/이용 후기 홍보글 대행 무료 지원' },
            ].map((benefit, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-4 font-bold text-lg">
                  {i + 1}
                </div>
                <h4 className="font-bold text-slate-950 text-[15px]">{benefit.title}</h4>
                <p className="mt-2 text-xs leading-normal text-slate-500">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 상담문의 양식 */}
      <section className="bg-white py-12">
        <ContactForm />
      </section>
    </div>
  );
}
