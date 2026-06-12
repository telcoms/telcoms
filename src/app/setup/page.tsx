import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function SetupPage() {
  const cases = [
    {
      title: '강남구 소재 컨설팅 업체 랜공사 후기',
      date: '2024년 5월 9일',
      author: '텔컴스 기술팀',
      desc: '새로운 강남 사무실 입주 시점에 맞추어 기가급 인터넷 속도 공급과 책상별 원활한 내부 통신 유지를 원하셨던 컨설팅 회사입니다. 몰드를 바닥과 벽면에 단단히 시공하여 눈에 보이지 않도록 깔끔하게 선로 정리를 완료했습니다.',
      detail: '안녕하세요. 기업통신 해결사 텔컴스입니다. 금번 후기는 강남에 위치한 컨설팅 신축 인테리어 완료 후 입주 현장입니다. 인테리어가 이미 완성되어 선로가 노출될 수밖에 없는 불리한 조건이었으나, 텔컴스만의 미세 벽 틈 매립 및 고강도 바닥 몰드를 사용하여 발에 걸리거나 노출되는 부분을 최소화했습니다.',
      img: '/wp-content/uploads/2024/05/KakaoTalk_20230612_174456944_03.jpg',
    },
    {
      title: '끊김없는 무선인터넷을 위한 Easy Mesh 공사!',
      date: '2023년 8월 3일',
      author: '텔컴스 기술팀',
      desc: '어린이집 내부 교무실과 여러 보육실을 오가며 태블릿을 활용해 교육 일지를 작성할 때 자주 인터넷이 끊겨 어려움을 토로하셨던 원장님의 상담 건입니다. 무선 커버리지를 최적화하는 Easy Mesh AP로 교체 시공했습니다.',
      detail: '어린이집 선생님의 고민, 끊김 없는 무선와이파이를 온 건물에서 사용하고 싶어요! 통신해방 텔컴스가 해결해 드립니다. 여러 개의 AP를 설치했을 때 이동하면서 접속이 끊기는 현상을 방지하고자, 통합 컨트롤러 연동 Easy Mesh 로밍 시스템을 적용하여 구석진 화장실과 조리실까지 데드존을 완전히 제거했습니다.',
      img: '/wp-content/uploads/2023/08/다운로드.png',
    },
    {
      title: '인테리어가 완료된 사무실! 구내공사 및 와이파이 설치를 해보았어요. 강남구에 위치한 의료정보원 랜공사는 역시 텔컴스!',
      date: '2023년 8월 2일',
      author: '텔컴스 기술팀',
      desc: '인테리어 마감 후 벽면 타공이나 훼손 없이 깔끔한 유선 랜 배선 및 무선 AP 마운트 설치를 고민하시던 의료정보원 고객사입니다. 전장 케이블 트레이 포설을 통해 매끄러운 네트워크 배선을 달성했습니다.',
      detail: '인테리어를 완료하신 상태에서 뒤늦게 구내 배선 필요성을 느끼고 랜공사를 의뢰하신 건입니다. 벽을 뚫는 대신 조명 등기구와 천장 환풍기 배관 틈새를 정밀 탐색하여 선로를 인입시켰고, 허브 랙 장비 내부 정돈 및 포트 네이밍 텍 작업을 통해 향후 장애 점검도 매우 편리하게 만들어 드렸습니다.',
      img: '/wp-content/uploads/2023/08/다운로드-2.png',
    },
    {
      title: '대학교에서 외부인에게 학내망IP를 줄이라는 공문을 받았어요. 어떻게 해야 하나요?',
      date: '2023년 8월 2일',
      author: '텔컴스 기술팀',
      desc: '대학교 연구실 및 동아리방 건물 내부에서 임의로 설치한 와이파이 공유기로 인해 보안이 취약한 외부인의 학내망 IP 대역 도용 및 해킹 위험 공문이 내려온 상황입니다. 가상 네트워크망(VLAN) 셋업으로 해결했습니다.',
      detail: '학내망IP 보안 규정 준수 조치 건입니다. 기존의 단일 통합 게이트웨이 아래에 묶여 있던 무선 AP망을 별도의 VLAN 서브넷으로 분리하고, 방화벽 규칙을 적용하여 일반 무선 와이파이를 쓰는 학생이 대학 내부 주요 전산망 서버에는 절대 침투하거나 접근할 수 없도록 이중 필터링 보안 설정을 조치해 드렸습니다.',
      img: '/wp-content/uploads/2023/08/다운로드-1.png',
    },
  ];

  return (
    <div className="w-full bg-slate-50">
      {/* 히어로 섹션 */}
      <section className="relative bg-slate-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/wp-content/uploads/2023/08/global-business-network-businessman-touching-global-network-data-exchanges-big-data-scaled.jpg"
          alt="시공 기술 도면 및 네트워크 허브"
          fill
          className="object-cover opacity-80"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20 text-center">
          <span className="rounded-full bg-[#046bd2] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
            10년 이상 신뢰 시공 실적
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl leading-tight">
            완벽하고 투명한 시공 사례 목록
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg">
            사무실 랜선 포설, 무선 메쉬 와이파이, 대학망 보안 분리 시공까지 직접 완성한 현장 스케치를 전해드립니다.
          </p>
        </div>
      </section>

      {/* 시공 포트폴리오 리스트 */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {cases.map((c, i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-md border border-slate-100 lg:flex-row"
            >
              {/* 왼쪽: 시공 사진 */}
              <div className="relative h-60 w-full shrink-0 bg-slate-200 lg:h-auto lg:w-[360px]">
                <Image src={c.img} alt={c.title} fill className="object-cover" />
              </div>
              
              {/* 오른쪽: 상세 설명 */}
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold">
                    <span>{c.date}</span>
                    <span>&bull;</span>
                    <span className="text-[#046bd2]">{c.author}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-black text-slate-900 leading-tight">
                    {c.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {c.desc}
                  </p>
                  
                  <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-xs leading-normal text-slate-500 border border-slate-100">
                    <strong className="block text-[#046bd2] mb-1 font-bold">엔지니어 상세 시공 코멘트:</strong>
                    {c.detail}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 상담문의 양식 */}
      <section className="bg-slate-100 py-12">
        <ContactForm />
      </section>
    </div>
  );
}
