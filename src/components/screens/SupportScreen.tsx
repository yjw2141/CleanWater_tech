import React from 'react';
import { BRAND_ASSETS, FAQS, REGIONAL_HUBS } from '../../data/roData';
import { AuditSubmission } from '../../types';
import { AuditFormSection } from '../AuditFormSection';

interface SupportScreenProps {
  onSubmitAudit: (submission: Omit<AuditSubmission, 'id' | 'submittedAt'>) => void;
  onScrollToAudit: () => void;
}

export const SupportScreen: React.FC<SupportScreenProps> = ({
  onSubmitAudit,
  onScrollToAudit,
}) => {
  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-surface-container-lowest py-space-xl border-b border-outline-variant/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs block">
            고객지원 · 24/7 DISPATCH &amp; ENGINEERING DESK
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
            <div className="max-w-3xl">
              <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight mb-space-sm">
                전국 거점 긴급 출동 및 엔지니어 기술지원 센터
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                생산 라인 중단 위기 시 권역별 거점 센터에서 전문 기술진과 이동식 모바일 RO 유닛을
                즉시 파견합니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-space-sm shrink-0">
              <a
                href={BRAND_ASSETS.phoneTel}
                className="inline-flex items-center justify-center px-5 py-3 bg-primary text-on-primary font-title-sm text-title-sm rounded-lg hover:bg-primary-container transition-colors shadow-sm tabular-nums"
              >
                <span className="material-symbols-outlined text-[18px] mr-2">phone_in_talk</span>
                긴급 핫라인 {BRAND_ASSETS.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={onScrollToAudit}
                className="inline-flex items-center justify-center px-5 py-3 bg-surface-container text-on-surface font-title-sm text-title-sm rounded-lg hover:bg-surface-variant transition-colors cursor-pointer"
              >
                무료 진단 신청
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Dispatch Hubs */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="mb-space-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-xs">
              권역별 24/7 엔지니어링 대응 거점
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              모든 거점 센터에 긴급 CIP 순환 펌프, 예비 8040 멤브레인, 계측 센서 스페어 파트를
              상시 비치하고 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-space-xl">
            {REGIONAL_HUBS.map((hub) => (
              <div
                key={hub.region}
                className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-outline-variant/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-space-sm">
                    <span className="font-label-sm text-label-sm text-primary font-bold">
                      {hub.region}
                    </span>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {hub.responseSla}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                    {hub.centerName}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                    관할 권역: {hub.coverage}
                  </p>
                </div>
                <div className="pt-space-sm border-t border-outline-variant/20 flex items-center justify-between text-xs">
                  <span className="text-on-surface font-medium">{hub.leadEngineer}</span>
                  <span className="font-mono text-primary font-bold tabular-nums">
                    모바일 RO {hub.mobileUnits}대 대기
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="bg-surface-container-lowest rounded-2xl p-space-lg lg:p-space-xl shadow-sm">
            <h3 className="font-headline-md text-headline-md text-on-surface font-bold mb-space-md">
              자주 묻는 기술 및 운영 질문
            </h3>
            <div className="space-y-space-sm">
              {FAQS.map((faq) => (
                <details
                  key={faq.id}
                  open={faq.defaultOpen}
                  className="group bg-surface rounded-xl p-space-md [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h4 className="font-title-md text-title-md text-on-surface font-semibold pr-space-sm">
                      {faq.question}
                    </h4>
                    <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform shrink-0">
                      expand_more
                    </span>
                  </summary>
                  <div className="mt-space-sm pt-space-sm border-t border-outline-variant/20 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AuditFormSection onSubmitAudit={onSubmitAudit} />
    </div>
  );
};
