import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/roData';
import { AuditSubmission } from '../types';

interface AuditFormSectionProps {
  onSubmitAudit: (submission: Omit<AuditSubmission, 'id' | 'submittedAt'>) => void;
  defaultSystemType?: string;
}

const SYSTEM_OPTIONS = [
  { value: 'upw', label: '산업용 순수/초순수 RO (반도체/전자/화학)' },
  { value: 'pharma', label: '식품 및 바이오 제약용 정제수(PW/WFI)' },
  { value: 'swro', label: '해수담수화(SWRO) 및 보일러 용수' },
  { value: 'commercial', label: '일반 상업/빌딩용 지하수 여과 및 연수' },
  { value: 'reuse', label: '산업 폐수 재이용 RO 플랜트' },
];

export const AuditFormSection: React.FC<AuditFormSectionProps> = ({
  onSubmitAudit,
  defaultSystemType = 'upw',
}) => {
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [systemType, setSystemType] = useState(defaultSystemType);
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 9) {
      setErrorMsg('유효한 연락처(전화번호 9자리 이상)를 입력해 주세요.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('올바른 회사 이메일 형식을 입력해 주세요.');
      return;
    }

    const selectedOption =
      SYSTEM_OPTIONS.find((opt) => opt.value === systemType)?.label ?? systemType;

    onSubmitAudit({
      company: company.trim(),
      contactName: contactName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      systemType: selectedOption,
      details: details.trim() || '정기 수질 및 차압 정밀 진단 요청',
    });

    setSubmitted(true);
  };

  const handleReset = () => {
    setCompany('');
    setContactName('');
    setPhone('');
    setEmail('');
    setDetails('');
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <section className="w-full bg-surface-container-low py-space-xl lg:py-24" id="audit-form">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
        <div className="bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Form Left Column: Benefits & Trust */}
            <div className="lg:col-span-5 p-space-lg lg:p-space-xl bg-surface flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm font-semibold mb-space-sm">
                  <span className="material-symbols-outlined text-[16px]">science</span>
                  엔지니어링 무료 기술 서비스
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-sm">
                  귀사 플랜트의 수질 상태와 RO 설비 효율을 무료로 진단해 드립니다
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                  현장 수질 분석(TDS, SDI, 경도), 멤브레인 막 오염도 측정, 에너지 효율 진단 리포트를
                  무상으로 제공합니다.
                </p>
                <div className="space-y-space-sm mb-space-lg">
                  <div className="flex items-center gap-space-sm text-on-surface font-title-sm text-title-sm">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      check_circle
                    </span>
                    <span>상하수도기술사진의 현장 방문 맞춤 수질 진단</span>
                  </div>
                  <div className="flex items-center gap-space-sm text-on-surface font-title-sm text-title-sm">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      check_circle
                    </span>
                    <span>CIP 화학 세정 주기 및 전력 절감 리포트 제공</span>
                  </div>
                  <div className="flex items-center gap-space-sm text-on-surface font-title-sm text-title-sm">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      check_circle
                    </span>
                    <span>노후 부품 교체 견적 및 성능 개선안 100% 무료 산출</span>
                  </div>
                </div>
              </div>

              {/* Direct Hotline Callout */}
              <div className="pt-space-md border-t border-outline-variant/30 flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs text-on-surface-variant block">
                    신속한 일정 조율 유선 문의
                  </span>
                  <a
                    className="font-title-md text-title-md text-primary font-bold tabular-nums"
                    href={BRAND_ASSETS.phoneTel}
                  >
                    {BRAND_ASSETS.phoneDisplay}
                  </a>
                </div>
                <span className="text-xs px-2.5 py-1 bg-surface-container-high rounded text-on-surface-variant font-semibold whitespace-nowrap">
                  평일 08:30 ~ 18:30
                </span>
              </div>
            </div>

            {/* Form Right Column */}
            <div className="lg:col-span-7 p-space-lg lg:p-space-xl flex flex-col justify-center">
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-1">
                현장 정밀 수질 진단 신청서
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
                필요한 정보를 기재해 주시면, 관할 지역 수처리 전문 엔지니어가 2시간 내 유선으로 상세
                일정을 안내해 드립니다.
              </p>

              <form
                className={`space-y-space-md transition-opacity ${
                  submitted ? 'opacity-50 pointer-events-none' : ''
                }`}
                onSubmit={handleSubmit}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface font-semibold mb-1">
                      회사명 / 사업장 위치 <span className="text-error">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="예: (주)한국첨단소재 화성사업장"
                      className="w-full h-10 px-3 rounded border border-outline-variant/60 focus:border-primary focus:outline-none text-body-md text-on-surface bg-surface-container-lowest placeholder:text-outline-variant"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface font-semibold mb-1">
                      담당자 성함 및 직함 <span className="text-error">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="예: 김민수 공정팀장"
                      className="w-full h-10 px-3 rounded border border-outline-variant/60 focus:border-primary focus:outline-none text-body-md text-on-surface bg-surface-container-lowest placeholder:text-outline-variant"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface font-semibold mb-1">
                      연락처 (휴대전화) <span className="text-error">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full h-10 px-3 rounded border border-outline-variant/60 focus:border-primary focus:outline-none text-body-md text-on-surface bg-surface-container-lowest placeholder:text-outline-variant"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface font-semibold mb-1">
                      회사 이메일 <span className="text-error">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="engineer@company.co.kr"
                      className="w-full h-10 px-3 rounded border border-outline-variant/60 focus:border-primary focus:outline-none text-body-md text-on-surface bg-surface-container-lowest placeholder:text-outline-variant"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-label-md text-label-md text-on-surface font-semibold mb-1">
                    설비 형태 및 적용 분야 <span className="text-error">*</span>
                  </label>
                  <select
                    value={systemType}
                    onChange={(e) => setSystemType(e.target.value)}
                    className="w-full h-10 px-3 rounded border border-outline-variant/60 focus:border-primary focus:outline-none text-body-md text-on-surface bg-surface-container-lowest"
                  >
                    {SYSTEM_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-label-md text-label-md text-on-surface font-semibold mb-1">
                    일일 처리 유량 또는 현재 겪고 계신 문제점
                  </label>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="예: 일 500톤 사용 중이나 최근 1개월 간 1st Pass 차압이 1.0 bar 상승하여 생산 수량이 15% 줄었습니다. 빠른 현장 점검 요청합니다."
                    className="w-full p-3 rounded border border-outline-variant/60 focus:border-primary focus:outline-none text-body-md text-on-surface bg-surface-container-lowest placeholder:text-outline-variant"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-error-container text-on-error-container text-body-sm font-medium">
                    {errorMsg}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-primary text-on-primary font-title-sm text-title-sm rounded-lg hover:bg-primary-container transition-all shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] mr-2">send</span>
                    무료 현장 수질 진단 신청서 제출하기
                  </button>
                  <p className="text-center text-xs text-on-surface-variant mt-2">
                    * 제출하신 기업 정보는 수질 진단 일정 조율 및 기술 보고서 제공 목적으로만 안전하게
                    사용됩니다.
                  </p>
                </div>
              </form>

              {submitted && (
                <div className="mt-4 p-4 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-center font-body-sm text-body-sm">
                  <span className="font-bold block text-sm mb-1">
                    신청서가 성공적으로 접수되었습니다.
                  </span>
                  담당 수처리 엔지니어가 검토 후 남겨주신 연락처로 2시간 내 연락드리겠습니다.
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3 py-1.5 rounded bg-white border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 cursor-pointer"
                    >
                      추가 진단 신청 작성하기
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
