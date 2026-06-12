'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    time: '언제나 가능',
    agree: false,
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('성함을 입력해 주세요.');
      return;
    }
    if (!formData.phone.trim()) {
      alert('연락처를 입력해 주세요.');
      return;
    }
    if (!formData.agree) {
      alert('고객정보 개인정보 동의는 필수 항목입니다.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

      if (!accessKey) {
        console.log('--- [Web3Forms 테스트 모드] ---');
        console.log('NEXT_PUBLIC_WEB3FORMS_KEY 환경변수가 설정되지 않았습니다.');
        console.log('상담 신청 데이터:', formData);
        console.log('------------------------------');

        // 사용자 경험을 위해 가짜 지연을 줍니다.
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setStatus('success');
        setFormData({
          name: '',
          phone: '',
          address: '',
          time: '언제나 가능',
          agree: false,
        });
        return;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[텔컴스 상담신청] ${formData.name} 고객님의 상담 예약 신청입니다.`,
          from_name: '텔컴스 홈페이지',
          name: formData.name,
          phone: formData.phone,
          address: formData.address || '입력 안 함',
          time: formData.time,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        setFormData({
          name: '',
          phone: '',
          address: '',
          time: '언제나 가능',
          agree: false,
        });
      } else {
        setStatus('error');
        setErrorMessage(result.message || '오류가 발생했습니다.');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage('네트워크 상태를 확인해 주세요.');
    }
  };

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-12" id="contact">
      <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full bg-[#046bd2]/10 px-3 py-1 text-xs font-bold text-[#046bd2]">
            빠른 맞춤 상담
          </span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
            기업통신 전문가 상담 예약하기
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            사무실 구조와 원하시는 상품에 맞춘 최적의 설계안을 무상 제안해 드립니다.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 성함 */}
          <div>
            <label htmlFor="name" className="block text-sm font-bold text-slate-700">
              성함 <span className="text-[#046bd2]">*</span>
            </label>
            <input
              type="text"
              name="name"
              id="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="상담을 받으실 분의 성함을 입력하세요"
              className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-[#046bd2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#046bd2]/20"
            />
          </div>

          {/* 연락처 */}
          <div>
            <label htmlFor="phone" className="block text-sm font-bold text-slate-700">
              연락처 <span className="text-[#046bd2]">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              id="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="예시: 010-1234-5678"
              className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-[#046bd2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#046bd2]/20"
            />
          </div>

          {/* 설치 주소 */}
          <div>
            <label htmlFor="address" className="block text-sm font-bold text-slate-700">
              설치 주소 (선택)
            </label>
            <input
              type="text"
              name="address"
              id="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="시공 또는 개통할 주소를 입력해 주세요"
              className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-[#046bd2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#046bd2]/20"
            />
          </div>

          {/* 희망 상담 시간 */}
          <div>
            <label htmlFor="time" className="block text-sm font-bold text-slate-700">
              희망 상담 시간
            </label>
            <select
              name="time"
              id="time"
              value={formData.time}
              onChange={handleChange}
              className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 focus:border-[#046bd2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#046bd2]/20"
            >
              <option value="언제나 가능">언제나 가능</option>
              <option value="오전 (09:00 ~ 12:00)">오전 (09:00 ~ 12:00)</option>
              <option value="오후 (13:00 ~ 18:00)">오후 (13:00 ~ 18:00)</option>
              <option value="점심시간 (12:00 ~ 13:00)">점심시간 (12:00 ~ 13:00)</option>
            </select>
          </div>

          {/* 개인정보 처리 동의 */}
          <div className="flex items-start">
            <div className="flex h-5 items-center">
              <input
                id="agree"
                name="agree"
                type="checkbox"
                checked={formData.agree}
                onChange={handleChange}
                className="h-5 w-5 rounded border-slate-300 text-[#046bd2] focus:ring-[#046bd2]"
              />
            </div>
            <div className="ml-3 text-sm">
              <label htmlFor="agree" className="font-semibold text-slate-600">
                개인정보 수집 및 상담 활용 동의 <span className="text-[#046bd2]">(필수)</span>
              </label>
              <p className="text-slate-500 text-xs mt-0.5 leading-normal">
                텔컴스는 문의하신 상담 접수 및 가입 안내 목적 이외에 고객님의 소중한 개인정보를 임의로 배포하거나 다른 용도로 사용하지 않습니다.
              </p>
            </div>
          </div>

          {/* 알림 메시지 */}
          {status === 'success' && (
            <div className="rounded-xl bg-emerald-50 p-4 text-center text-sm font-bold text-emerald-800">
              상담 신청이 완료되었습니다! 확인 후 신속하게 연락드리겠습니다.
            </div>
          )}
          {status === 'error' && (
            <div className="rounded-xl bg-rose-50 p-4 text-center text-sm font-bold text-rose-800">
              {errorMessage || '신청 중 오류가 발생했습니다. 다시 시도해 주세요.'}
            </div>
          )}

          {/* 제출 버튼 */}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full flex items-center justify-center rounded-xl bg-[#046bd2] px-6 py-4 text-base font-bold text-white transition-all duration-200 hover:bg-[#045cb4] active:scale-[0.99] disabled:bg-slate-400"
          >
            {status === 'loading' ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                상담 예약 접수 중...
              </span>
            ) : (
              '전문가에게 상담 문의 신청하기'
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
