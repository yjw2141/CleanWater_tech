import React, { useState } from 'react';
import { CASE_STUDIES } from '../../data/roData';
import { AuditSubmission, CaseStudy } from '../../types';
import { AuditFormSection } from '../AuditFormSection';

interface CaseStudiesScreenProps {
  onSubmitAudit: (submission: Omit<AuditSubmission, 'id' | 'submittedAt'>) => void;
  onScrollToAudit: () => void;
}

const INDUSTRIES = ['전체', '반도체·전자', '제약·바이오', '발전·해수담수화', '식품·정밀화학'] as const;

export const CaseStudiesScreen: React.FC<CaseStudiesScreenProps> = ({
  onSubmitAudit,
  onScrollToAudit,
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('전체');
  const [activeCase, setActiveCase] = useState<CaseStudy>(CASE_STUDIES[0]);

  const filtered =
    selectedIndustry === '전체'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.industry === selectedIndustry);

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-surface-container-lowest py-space-xl border-b border-outline-variant/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs block">
            수질 진단 사례 · VERIFIED FIELD REPORTS
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
            <div className="max-w-3xl">
              <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight mb-space-sm">
                현장 데이터로 검증된 RO 플랜트 복원 및 효율 개선 실적
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                반도체 초순수, GMP 제약 정제수, 해수담수화 및 식품 제조 플랜트에서 실제 수행한 막
                오염 복원·에너지 절감 리포트를 확인하세요.
              </p>
            </div>
            <button
              type="button"
              onClick={onScrollToAudit}
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-on-primary font-title-sm text-title-sm rounded-lg hover:bg-primary-container transition-colors shadow-sm shrink-0 cursor-pointer"
            >
              우리 공장 수질 진단 신청
            </button>
          </div>
        </div>
      </section>

      {/* Filter & Case Grid */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-surface-container-low rounded-xl w-fit mb-space-lg">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedIndustry === ind
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mb-space-xl">
            {filtered.map((item) => {
              const isSelected = activeCase.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveCase(item)}
                  className={`bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col justify-between cursor-pointer transition-all border ${
                    isSelected
                      ? 'border-primary ring-2 ring-primary/15'
                      : 'border-transparent hover:border-outline-variant/60'
                  }`}
                >
                  <div className="p-space-lg">
                    <div className="flex items-center justify-between gap-2 mb-space-sm">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 font-label-sm text-label-sm font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        {item.badge}
                      </span>
                      <span className="text-xs text-on-surface-variant font-medium">
                        {item.industry}
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                      {item.client}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                      {item.issue}
                    </p>
                    <div className="bg-surface-container-low p-space-sm rounded-lg space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-on-surface-variant font-medium">조치 내용:</span>
                        <span className="text-on-surface font-semibold">{item.action}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-on-surface-variant font-medium">경제적 효과:</span>
                        <span className="text-primary font-bold">{item.savings}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-surface-container-low px-space-lg py-space-sm border-t border-outline-variant/20 flex items-center justify-between text-xs font-mono text-on-surface-variant">
                    <span>{item.bottomMetric}</span>
                    <span className="text-primary font-semibold">상세 리포트 보기 ↓</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Case Engineering Report Detail */}
          <div className="bg-surface-container-lowest rounded-2xl p-space-lg lg:p-space-xl shadow-md border border-outline-variant/30">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-space-md mb-space-md border-b border-outline-variant/20">
              <div>
                <span className="text-xs font-semibold text-primary block mb-1">
                  선택된 상세 엔지니어링 리포트 · {activeCase.industry}
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                  {activeCase.client} — {activeCase.badge}
                </h3>
              </div>
              <span className="px-3 py-1 rounded bg-emerald-50 text-emerald-800 text-xs font-bold self-start">
                {activeCase.bottomStatus}
              </span>
            </div>

            <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg leading-relaxed">
              {activeCase.engineeringSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="bg-surface p-space-md rounded-xl">
                <span className="text-xs font-bold text-error block mb-space-sm">
                  조치 전 (Before Diagnosis)
                </span>
                <div className="space-y-2">
                  {activeCase.beforeStats.map((st) => (
                    <div
                      key={st.label}
                      className="flex items-center justify-between text-xs py-1.5 border-b border-outline-variant/20 last:border-b-0"
                    >
                      <span className="text-on-surface-variant">{st.label}</span>
                      <span className="font-mono font-semibold text-on-surface tabular-nums">
                        {st.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container-low p-space-md rounded-xl">
                <span className="text-xs font-bold text-primary block mb-space-sm">
                  조치 후 (After Restoration)
                </span>
                <div className="space-y-2">
                  {activeCase.afterStats.map((st) => (
                    <div
                      key={st.label}
                      className="flex items-center justify-between text-xs py-1.5 border-b border-outline-variant/20 last:border-b-0"
                    >
                      <span className="text-on-surface-variant">{st.label}</span>
                      <span className="font-mono font-bold text-primary tabular-nums">
                        {st.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AuditFormSection onSubmitAudit={onSubmitAudit} />
    </div>
  );
};
