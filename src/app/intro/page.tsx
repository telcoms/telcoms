import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function IntroPage() {
  return (
    <div className="w-full bg-slate-50">
      {/* 히어로 섹션 */}
      <section className="relative bg-slate-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/wp-content/uploads/2023/08/man-touching-circle-global-networking-connection-social-media-data-exchanges-scaled.jpg"
          alt="글로벌 네트워킹 배경"
          fill
          className="object-cover opacity-80"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20 text-center">
          <span className="rounded-full bg-[#046bd2] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
            10년의 노하우, 신뢰의 파트너
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl leading-tight">
            네트워크 공사 전문가 ‘텔컴스’
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg">
            2013년 법인 설립 이래, 풍부한 시공 노하우와 숙련된 기술력을 바탕으로 고객사 업무 인프라의 완성도를 책임져 왔습니다.
          </p>
        </div>
      </section>

      {/* 1. 수치로 보는 실적 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 text-center">
          {[
            { num: '10년+', label: '네트워크 공사 경력', desc: '풍부한 경력의 네트워크 엔지니어 직영 시공' },
            { num: '10,000건+', label: '누적 통신 컨설팅', desc: '중소기업부터 관공서까지 맞춤형 기획 설계' },
            { num: '100%', label: '고객 만족 서비스', desc: '끝까지 책임지는 사후 유지보수 케어' },
          ].map((item, i) => (
            <div key={i} className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
              <span className="block text-4xl font-black text-[#046bd2] sm:text-5xl">{item.num}</span>
              <h3 className="mt-2 text-base font-bold text-slate-900">{item.label}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-normal">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. 업종별 특화 노하우 */}
      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-900 sm:text-4xl">
              모든 업종의 통신 환경 대응 가능
            </h2>
            <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
              공장, 사무실, 학원, 병원 등 각 업종별로 다르게 요구되는 네트워크 규칙과 보안 사항을 완벽하게 간파하고 있습니다.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: '넓은 시공 공간',
                desc: '공장 건물, 대형 물류창고, 제조/유통업 현장 등 넓은 음영 지역에 메시 와이파이 인프라를 깔끔하게 설계합니다.',
                img: '/wp-content/uploads/2023/08/02.png',
              },
              {
                title: '다수 전화기 사용',
                desc: '보험회사, 여행사, 아웃바운드 텔레마케팅 센터 등 수십~수백 대의 키폰 전화를 밀집하여 구성 및 정돈합니다.',
                img: '/wp-content/uploads/2023/08/01.png',
              },
              {
                title: '보안/안전 중심',
                desc: '어린이집, 유치원, 방과후 학원가 등 보안과 소방 안전이 까다로운 환경에 최적화된 CCTV 및 전용망을 설치합니다.',
                img: '/wp-content/uploads/2023/08/00.png',
              },
              {
                title: '특수 하드웨어 연동',
                desc: '요양원, 병동 내부 병실 등 수십 대의 동시 스마트 TV 회선 연결과 쾌적한 전산망 구축을 완성합니다.',
                img: '/wp-content/uploads/2023/08/iot-internet-things-concept-person-controls-equipment-safety-through-tablet.jpg',
              },
            ].map((card, i) => (
              <div key={i} className="flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-200/50">
                <div className="relative h-44 w-full bg-slate-200">
                  <Image src={card.img} alt={card.title} fill className="object-cover" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-base font-bold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 flex-grow">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 대표 인사말 */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl md:p-12">
          <span className="text-xs font-bold text-[#046bd2] tracking-widest uppercase">CEO Message</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">주식회사 텔컴스 대표 김형진 인사말</h2>
          
          <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-600">
            <p>안녕하세요. 주식회사 텔컴스 대표 김형진입니다.</p>
            <p>개인 일반사업자로 출발하여 지난 2013년 법인이 처음 설립된 후, 저희는 끊임없이 고객 감동과 안정적인 통신 품질 실현이라는 한길만을 걸으며 열심히 달려왔습니다.</p>
            <p>10년이 넘는 긴 시간 동안 구축해 온 풍부한 현장 네트워크 공사 노하우와 다각적인 통신서비스 설계 실적은 어떤 복잡한 고객사를 마주하더라도 누구보다 완벽하고 실속 있는 해결 방안을 제시할 수 있는 텔컴스만의 독보적인 저력이 되었습니다.</p>
            <p>저희 텔컴스가 오늘날까지 단단하게 성장할 수 있었던 것은 한 번 맺은 연을 소중히 여겨주신 수많은 파트너 사장님들의 신뢰 덕분이었습니다. 그 값진 신뢰를 잃지 않고 늘 처음과 같은 정직함과 정밀한 시공으로 보답하는 텔컴스가 되도록 온 임직원이 늘 함께 달리겠습니다.</p>
            <p className="font-bold text-slate-900 pt-4">주식회사 텔컴스 대표이사 김형진 올림</p>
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
