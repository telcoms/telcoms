'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: '중견기업 전용 인터넷\n‘비즈온’ 출시',
      desc: '인터넷 업로드/다운로드 속도를 선택해 합리적인 요금으로,\n보안까지 강화한 기업 전용 인터넷!',
      link: '/office-internet#bizon',
      image: '/wp-content/uploads/2023/08/backt.jpg',
    },
    {
      title: '기능은 프리미엄, 비용은 합리적인\n‘와이파이오피스’',
      desc: '넓은 공간 어디에서나, 사용량이 증가해도\n언제나 끊김없이 이용할 수 있는 오피스넷 전용 와이파이',
      link: '/office-internet#wifioffice',
      image: '/wp-content/uploads/2023/08/side-view-cropped-unrecognizable-business-people-working-common-desk-scaled.jpg',
    },
    {
      title: '법인 차량 관리 솔루션\n‘실시간 차량 관제’',
      desc: '별도 장비 구축 없이 회사 차량 현황을 파악하고,\n국세청 양식에 맞는 운행일지가 자동 작성되는 차량 관리 서비스',
      link: '/car',
      image: '/wp-content/uploads/2023/08/several-vans-trucks-parked-parking-lot-rent-scaled.jpg',
    },
  ];

  // 5초마다 슬라이드 자동 전환
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const cases = [
    {
      title: '강남구 소재 컨설팅 업체 랜공사 후기',
      date: '2024년 5월 9일',
      desc: '강남 사무실 랜공사 후기. 랜공사로 고민이 많으셨던 고객사님께 텔컴스만의 몰드 시공 기법으로 깔끔하고 끊김 없는 기가인터넷 인프라를 구축해 드렸습니다.',
      img: '/wp-content/uploads/2024/05/KakaoTalk_20230612_174456944_03.jpg',
      link: '/setup',
    },
    {
      title: '끊김없는 무선인터넷을 위한 Easy Mesh 공사!',
      date: '2023년 8월 3일',
      desc: '선생님들이 항상 끊김 문제로 불편을 겪으시던 어린이집 현장입니다. 공유기 간 무선 그물망을 형성하는 Easy Mesh 공사로 데드존을 완벽 차단했습니다.',
      img: '/wp-content/uploads/2023/08/다운로드.png',
      link: '/setup',
    },
    {
      title: '인테리어가 완료된 사무실 구내공사 및 와이파이 설치',
      date: '2023년 8월 2일',
      desc: '이미 인테리어가 끝나 몰드가 보일까 걱정하셨던 강남 의료정보원 사무실입니다. 텔컴스만의 미관 손상 없는 벽체 매립 기술로 깔끔하게 완공했습니다.',
      img: '/wp-content/uploads/2023/08/다운로드-2.png',
      link: '/setup',
    },
    {
      title: '대학교 외부인용 학내망 IP 분리 및 공문 조치 공사',
      date: '2023년 8월 2일',
      desc: '일반 학생 및 외부인 접속용 무선AP 망을 학내 보안망과 완전히 분리하는 공문 해결 조치 건입니다. L2 스위치 가상망(VLAN) 설정을 통해 완벽 대처했습니다.',
      img: '/wp-content/uploads/2023/08/다운로드-1.png',
      link: '/setup',
    },
  ];

  return (
    <div className="w-full">
      {/* 1. 히어로 비주얼 이미지 슬라이더 */}
      <section className="relative h-[480px] w-full overflow-hidden bg-slate-900 sm:h-[600px]">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* 배경 이미지 */}
            <div className="absolute inset-0 bg-black/55 z-10" />
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              className="object-cover object-center"
            />
            {/* 콘텐츠 텍스트 */}
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <h1 className="whitespace-pre-line text-3xl font-black tracking-tight text-white sm:text-5xl md:text-6xl leading-tight">
                    {slide.title}
                  </h1>
                  <p className="mt-4 whitespace-pre-line text-base text-slate-200 sm:text-xl md:text-2xl leading-normal">
                    {slide.desc}
                  </p>
                  <div className="mt-8">
                    <Link
                      href={slide.link}
                      className="inline-block rounded-xl bg-[#046bd2] px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all duration-200 hover:bg-[#045cb4] hover:scale-105 active:scale-100"
                    >
                      서비스 자세히 보기 &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* 슬라이드 좌우 화살표 */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2.5 text-white backdrop-blur-sm transition-all hover:bg-white/40 active:scale-90"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2.5 text-white backdrop-blur-sm transition-all hover:bg-white/40 active:scale-90"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        {/* 하단 페이지네이션 점 */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-8 bg-[#046bd2]' : 'w-2.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. 핵심 서비스 퀵 링크 배너 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-900 sm:text-4xl">
            신속하고 완벽한 기업 통신 서비스
          </h2>
          <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
            상담 신청 한 번으로 인터넷 설치, 구내 공사, 기업용 전화 개통까지 한 번에 신속하게 해결해 드립니다.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {[
            { title: '사무실 인터넷', path: '/office-internet', desc: 'PC 무제한 가성비 회선' },
            { title: '키폰 인터넷전화', path: '/company', desc: '업무 효율 극대화 비즈폰' },
            { title: '무선 LTE라우터', path: '/wifi', desc: '공사 없는 즉시 연결 인터넷' },
            { title: '구축 시공 사례', path: '/setup', desc: '깔끔한 전문 랜공사 후기' },
          ].map((item, index) => (
            <Link
              key={index}
              href={item.path}
              className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#046bd2]/30 hover:shadow-md"
            >
              <div>
                <h3 className="text-lg font-black text-slate-900">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
              </div>
              <span className="mt-6 text-sm font-bold text-[#046bd2] flex items-center gap-1">
                자세히 보기 <span className="text-xs">&rarr;</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. 최근 구축 사례 (블로그 스타일) */}
      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-black text-slate-900 sm:text-4xl">
                생생한 구내 네트워크 시공 사례
              </h2>
              <p className="mt-2 text-slate-500">
                10년 이상의 전문 기술로 완성한 깨끗하고 완성도 높은 시공 결과입니다.
              </p>
            </div>
            <Link
              href="/setup"
              className="mt-4 sm:mt-0 text-sm font-bold text-[#046bd2] hover:underline flex items-center gap-1"
            >
              모든 사례 보러가기 &rarr;
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {cases.map((c, index) => (
              <article
                key={index}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-44 w-full bg-slate-200">
                  <Image src={c.img} alt={c.title} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400">{c.date}</span>
                    <h3 className="mt-1 text-[15px] font-bold leading-snug text-slate-900 line-clamp-2">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-xs leading-normal text-slate-500 line-clamp-3">
                      {c.desc}
                    </p>
                  </div>
                  <Link
                    href={c.link}
                    className="mt-4 inline-block text-xs font-bold text-[#046bd2] hover:underline"
                  >
                    자세히 보기 &raquo;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 고객 상담문의 양식 */}
      <section className="bg-white py-12">
        <ContactForm />
      </section>
    </div>
  );
}
