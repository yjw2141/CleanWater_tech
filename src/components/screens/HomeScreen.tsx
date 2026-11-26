import React, { useState } from 'react';
import {
  BRAND_ASSETS,
  CASE_STUDIES,
  CERTIFICATIONS,
  FAQS,
  PROCESS_STAGES,
  SERVICES,
  TELEMETRY_SITES,
  TESTIMONIALS,
} from '../../data/roData';
import { AuditSubmission, ModalType, PageRoute } from '../../types';
import { AuditFormSection } from '../AuditFormSection';

interface HomeScreenProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (modal: ModalType) => void;
  onSubmitAudit: (submission: Omit<AuditSubmission, 'id' | 'submittedAt'>) => void;
  onScrollToAudit: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigate,
  onOpenModal,
  onSubmitAudit,
  onScrollToAudit,
}) => {
  const [selectedSiteIdx, setSelectedSiteIdx] = useState(0);
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(3); // Default highlight 04. 막 분리 공정
  const activeSite = TELEMETRY_SITES[selectedSiteIdx];
  const activeStage = PROCESS_STAGES[selectedStageIdx];
  const featuredCases = CASE_STUDIES.slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-space-xl lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,123,185,0.08),rgba(255,255,255,0))] pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            {/* Hero Left Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-space-xs px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm mb-space-md shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                <span className="w-2 h-2 rounded-full bg-primary -ml-3" />
                <span>정밀 역삼투압(RO) 막 분리 &amp; 스마트 유지관리 솔루션</span>
              </div>

              <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight mb-space-md max-w-2xl">
                무중단 공정을 보장하는 <br className="hidden sm:inline" />
                <span className="text-primary">산업용 RO 설비 구축</span> 및 전문 유지보수
              </h1>

              <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-lg max-w-xl">
                반도체, 바이오, 발전소 및 식품제조 공정을 위한 초순수·순수 RO 멤브레인 맞춤 설계부터
                24/7 원격 수질 모니터링, 막 세정(CIP), 부품 교체까지 원스톱 책임 엔지니어링을
                제공합니다.
              </p>

              {/* Primary CTA actions */}
              <div className="flex flex-wrap items-center gap-space-md mb-space-lg w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onScrollToAudit}
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-primary text-on-primary font-title-sm text-title-sm rounded-lg hover:bg-primary-container transition-all shadow-md hover:shadow-lg cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px] mr-2">analytics</span>
                  무료 현장 수질 진단 신청
                </button>
                <a
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-surface-container text-on-surface font-title-sm text-title-sm rounded-lg hover:bg-surface-variant transition-colors tabular-nums"
                  href={BRAND_ASSETS.phoneTel}
                >
                  <span className="material-symbols-outlined text-[18px] mr-2 text-primary">
                    call
                  </span>
                  엔지니어 직통 상담: {BRAND_ASSETS.phoneDisplay}
                </a>
              </div>

              {/* Quick Trust Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md w-full pt-space-md border-t border-outline-variant/30">
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
                  <span className="material-symbols-outlined text-tertiary text-[20px]">
                    verified_user
                  </span>
                  <span>24시간 긴급 대응 체계</span>
                </div>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    water_drop
                  </span>
                  <span>TDS/유량 회수율 99.8% 보증</span>
                </div>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
                  <span className="material-symbols-outlined text-tertiary text-[20px]">
                    build_circle
                  </span>
                  <span>정기 막오염(Fouling) 예방</span>
                </div>
              </div>
            </div>

            {/* Hero Right Column / Minimal KPI Telemetry Card */}
            <div className="lg:col-span-5 flex flex-col gap-space-md mt-space-lg lg:mt-0">
              <div className="relative bg-surface rounded-xl p-space-lg shadow-xl overflow-hidden border border-outline-variant/25">
                {/* Header of card */}
                <div className="flex items-center justify-between pb-space-sm border-b border-outline-variant/20 mb-space-md">
                  <div className="flex items-center gap-space-xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-label-sm text-label-sm text-on-surface font-semibold uppercase tracking-wider">
                      RO Skid 원격 관제 라이브
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm text-tertiary font-mono">
                    {activeSite.code}
                  </span>
                </div>

                {/* Live site switcher */}
                <div className="flex items-center gap-1 p-1 bg-surface-container-low rounded-lg mb-space-md">
                  {TELEMETRY_SITES.map((site, idx) => (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => setSelectedSiteIdx(idx)}
                      className={`flex-1 px-2 py-1.5 rounded text-[11px] font-semibold transition-colors cursor-pointer truncate ${
                        selectedSiteIdx === idx
                          ? 'bg-surface-container-lowest text-primary shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {site.location}
                    </button>
                  ))}
                </div>

                {/* Big Metric Badge */}
                <div className="bg-surface-container-lowest p-space-md rounded-lg mb-space-md shadow-sm">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    평균 플랜트 가동 신뢰도 · {activeSite.name}
                  </span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="font-metric-display text-metric-display text-primary tracking-tight tabular-nums">
                      {activeSite.uptime}
                    </span>
                    <span className="font-label-sm text-label-sm text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                      {activeSite.statusLabel}
                    </span>
                  </div>
                </div>

                {/* Telemetry Spec Rows */}
                <div className="space-y-space-xs mb-space-md">
                  <div className="flex justify-between items-center py-2 px-3 bg-surface-container-low rounded">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      설계 처리 유량
                    </span>
                    <span className="font-title-sm text-title-sm text-on-surface font-mono tabular-nums">
                      {activeSite.flowRate}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 px-3 bg-surface-container-low rounded">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      염분 및 무기물 제거율 (TDS)
                    </span>
                    <span className="font-title-sm text-title-sm text-on-surface font-mono tabular-nums">
                      {activeSite.tdsRejection}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 px-3 bg-surface-container-low rounded">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      평균 차압 (Differential ΔP)
                    </span>
                    <span className="font-title-sm text-title-sm text-primary font-mono tabular-nums">
                      {activeSite.differentialPressure}
                    </span>
                  </div>
                </div>

                {/* Client Proof Mini Strip */}
                <div className="pt-space-sm border-t border-outline-variant/20 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('maintenance-om')}
                    className="flex items-center gap-space-xs text-on-surface hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      monitoring
                    </span>
                    <span className="font-label-md text-label-md font-medium">
                      상세 원격 관제 대시보드 보기
                    </span>
                  </button>
                  <span className="font-title-sm text-title-sm text-primary font-bold tabular-nums">
                    120+ 플랜트
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CERTIFICATIONS / PARTNERS TICKER */}
      <section className="w-full bg-surface-container-low py-space-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="flex flex-col md:flex-row items-center justify-between gap-space-md">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold shrink-0">
              국제 표준 및 기술 규격 인증
            </span>
            <div className="flex flex-wrap items-center gap-space-md md:gap-space-lg justify-center">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.label}
                  className="flex items-center gap-1.5 px-3 py-1 rounded bg-surface-container-lowest shadow-sm"
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      cert.accent === 'primary' ? 'text-primary' : 'text-tertiary'
                    }`}
                  >
                    {cert.icon}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                    {cert.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. KEY METRICS & ABOUT SECTION */}
      <section className="w-full bg-surface-container-lowest py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="flex flex-col items-start max-w-3xl mb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs">
              RO 엔지니어링 역량
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-sm">
              단 한 번의 공정 정지도 허용하지 않는 수질 관리 솔루션
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              역삼투(RO) 멤브레인의 스케일링, 무기물 침전 및 바이오파울링을 원천 차단하는 종합
              사전 예방 정비 프로그램(Predictive Care)으로 필터 수명을 최대 40% 연장하고 연간
              운영비용(OPEX)을 획기적으로 절감합니다.
            </p>
          </div>

          {/* 3-Column Minimalist KPI Data Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-space-xl">
            <div className="bg-surface p-space-lg rounded-xl shadow-sm">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                누적 플랜트 운영
              </span>
              <div className="font-headline-xl text-headline-xl text-primary font-bold my-space-xs tracking-tight tabular-nums">
                450+
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                구축 및 24/7 정기 유지관리 중인 산업용 역삼투압 순수·초순수 플랜트
              </p>
            </div>
            <div className="bg-surface p-space-lg rounded-xl shadow-sm">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                염분 배제율
              </span>
              <div className="font-headline-xl text-headline-xl text-tertiary font-bold my-space-xs tracking-tight tabular-nums">
                99.8%
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                장기 운전 시에도 안정적으로 유지되는 멤브레인 탈염률 및 전자급 순도 보장
              </p>
            </div>
            <div className="bg-surface p-space-lg rounded-xl shadow-sm">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                비용 절감 효과
              </span>
              <div className="font-headline-xl text-headline-xl text-primary-container font-bold my-space-xs tracking-tight tabular-nums">
                35%
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                정밀 화학 세정(CIP)과 에너지 회수 장치(ERD) 최적화를 통한 소비전력 및 약품비 절감
              </p>
            </div>
          </div>

          {/* Technical Process Flow Diagram Box */}
          <div className="bg-surface-container-low rounded-xl p-space-lg">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-space-md mb-space-md border-b border-outline-variant/30 gap-space-xs">
              <div>
                <h3 className="font-title-md text-title-md text-on-surface font-bold">
                  표준 다단 RO 공정 흐름 및 실시간 진단 포인트
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  원수부터 초순수(UPW) 생산까지 단계별 압력(P), 유량(Q), 전도도(Cond.) 센서 연계
                  (각 단계를 클릭해 상세 기준을 확인하세요)
                </p>
              </div>
              <span className="px-3 py-1 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm font-semibold whitespace-nowrap">
                5-Stage Filtration Flow
              </span>
            </div>

            {/* Flow nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
              {PROCESS_STAGES.map((stage, idx) => {
                const isSelected = selectedStageIdx === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setSelectedStageIdx(idx)}
                    className={`text-left bg-surface-container-lowest p-space-md rounded-lg shadow-sm transition-all cursor-pointer border ${
                      isSelected
                        ? 'border-primary ring-2 ring-primary/15'
                        : 'border-transparent hover:border-outline-variant/60'
                    }`}
                  >
                    <span
                      className={`font-label-sm text-label-sm font-semibold ${
                        stage.accent === 'primary'
                          ? 'text-primary'
                          : stage.accent === 'tertiary'
                          ? 'text-tertiary'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div className="font-title-sm text-title-sm text-on-surface font-semibold mt-1">
                      {stage.title}
                    </div>
                    <div
                      className={`text-xs mt-2 font-mono ${
                        stage.accent === 'primary'
                          ? 'text-primary'
                          : stage.accent === 'tertiary'
                          ? 'text-tertiary'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {stage.metric}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Inspection Strip */}
            <div className="mt-space-md bg-surface-container-lowest rounded-lg p-space-md border border-outline-variant/30 flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-1">
                  <span>{activeStage.step}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStage.subtitle}</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {activeStage.details}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-1.5 shrink-0">
                <span className="font-mono text-xs text-on-surface font-semibold">
                  {activeStage.targetSpec}
                </span>
                <span className="text-[11px] text-on-surface-variant">
                  계측 포인트: {activeStage.sensors.join(' · ')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES GRID */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="text-center max-w-2xl mx-auto mb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs block">
              전문 서비스 영역
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-sm">
              원수 특성에 맞춘 최적의 역삼투압(RO) 엔지니어링
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              기획, 공정 설계, 시공부터 일상적인 운전 모니터링과 긴급 장애 복구까지 종합 수처리
              수명주기를 전담합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onNavigate(service.targetRoute)}
                className="text-left bg-surface-container-lowest p-space-lg rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center mb-space-md">
                    <span
                      className={`material-symbols-outlined text-[28px] ${
                        service.accent === 'primary' ? 'text-primary' : 'text-tertiary'
                      }`}
                    >
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                    {service.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-space-md">
                    {service.description}
                  </p>
                </div>
                <div className="pt-space-sm border-t border-outline-variant/20 flex items-center justify-between w-full">
                  <span
                    className={`font-label-sm text-label-sm font-semibold ${
                      service.accent === 'primary' ? 'text-primary' : 'text-tertiary'
                    }`}
                  >
                    {service.linkLabel}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1 ${
                      service.accent === 'primary' ? 'text-primary' : 'text-tertiary'
                    }`}
                  >
                    arrow_forward
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RECENT RESULTS & PROVEN DEFENSE */}
      <section className="w-full bg-surface-container-lowest py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md mb-space-xl">
            <div className="max-w-3xl">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs block">
                실제 현장 개선 사례
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-sm">
                정밀 데이터로 증명하는 RO 플랜트 복원 및 정상화 실적
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                심각한 차압 상승, 수질 불량, 막 오염 문제를 엔지니어링 진단과 화학 세정으로
                완벽히 해결한 실제 수행 사례입니다.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('case-studies')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-title-sm text-title-sm transition-colors shrink-0 cursor-pointer"
            >
              <span>전체 진단 사례 보기</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-space-lg">
            {featuredCases.map((item) => (
              <div
                key={item.id}
                className="bg-surface rounded-xl overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div className="p-space-lg">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 font-label-sm text-label-sm font-semibold mb-space-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    {item.badge}
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                    {item.client}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                    {item.issue}
                  </p>
                  <div className="bg-surface-container-low p-space-sm rounded-lg space-y-1 mb-space-md">
                    <div className="flex justify-between text-xs gap-2">
                      <span className="text-on-surface-variant font-medium shrink-0">조치 내용:</span>
                      <span className="text-on-surface font-semibold text-right">{item.action}</span>
                    </div>
                    <div className="flex justify-between text-xs gap-2">
                      <span className="text-on-surface-variant font-medium shrink-0">개선 효과:</span>
                      <span className="text-primary font-bold text-right">{item.savings}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-low px-space-lg py-space-sm border-t border-outline-variant/20 flex items-center justify-between text-xs font-mono text-on-surface-variant">
                  <span>{item.bottomMetric}</span>
                  <span className="text-emerald-700 font-semibold">{item.bottomStatus}</span>
                </div>
              </div>
            ))}
          </div>

          {/* 100% Quality Assurance Guarantee Banner */}
          <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col sm:flex-row items-center justify-between gap-space-md shadow-sm">
            <div className="flex items-center gap-space-sm">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-on-primary text-[20px]">
                  verified
                </span>
              </div>
              <div>
                <h4 className="font-title-sm text-title-sm text-on-surface font-bold">
                  1년 무상 품질 및 수질 규격 보증제
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  CleanWaterTech의 모든 O&amp;M 정기 유지보수 및 세정 계약 건은 계약 기간 내 처리수질
                  규격 미달 시 무상 재조치를 보증합니다.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('warranty')}
              className="inline-flex items-center shrink-0 px-4 py-2 bg-surface-container-lowest text-primary hover:bg-surface text-xs font-semibold rounded shadow-sm cursor-pointer"
            >
              보증 약관 확인하기
            </button>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="text-center max-w-2xl mx-auto mb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs block">
              신뢰의 핵심 이유
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-sm">
              왜 국내 유수의 플랜트가 CleanWaterTech를 선택할까요?
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              숙련된 수처리 기술사와 검증된 친환경 엔지니어링 기술로 고객사의 생산 안전성을
              최우선으로 지킵니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center mb-space-md">
                <span className="material-symbols-outlined text-primary text-[28px]">speed</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                신속한 현장 긴급 출동 체계
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                전국 거점 엔지니어링 센터를 운영하여 수질 사고나 차압 급상승 시 24시간 내 긴급 현장
                출동을 지원합니다.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center mb-space-md">
                <span className="material-symbols-outlined text-tertiary text-[28px]">spa</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                국제 공인 친환경 약품 &amp; CIP
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                식품, 제약, 음용수 규격(NSF/ANSI)에 부합하는 무독성 생분해성 세정제와 스케일
                방지제를 적용하여 환경 부하와 작업 안전 위험을 최소화합니다.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center mb-space-md">
                <span className="material-symbols-outlined text-primary text-[28px]">
                  engineering
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                36년+ 경력의 수처리 기술사 전담
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                모든 현장 진단 및 O&amp;M 계획 수립에 평균 15년 이상의 플랜트 경력을 보유한
                상하수도기술사 및 화공기술사진이 1:1 전담 배정됩니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="w-full bg-surface-container-lowest py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="text-center max-w-2xl mx-auto mb-space-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 font-label-sm text-label-sm font-semibold mb-space-xs">
              <span className="material-symbols-outlined text-amber-600 text-[16px]">star</span>
              4.9 / 5.0 고객 만족도 — 120+ 플랜트 평가
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-sm">
              현장 공정 총괄 책임자들의 생생한 평가
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              CleanWaterTech의 예방 정비 솔루션 도입 후 생산성과 유지관리 비용에서 실질적인 변화를
              체감하고 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-surface p-space-lg rounded-xl shadow-sm flex flex-col justify-between"
              >
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-space-md">
                  {t.quote}
                </p>
                <div className="flex items-center gap-space-xs pt-space-sm border-t border-outline-variant/20">
                  <div
                    className={`w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-xs ${
                      t.accent === 'primary' ? 'text-primary' : 'text-tertiary'
                    }`}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <div className="font-title-sm text-title-sm text-on-surface font-semibold">
                      {t.name}
                    </div>
                    <div className="text-xs text-on-surface-variant">{t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs">
                자주 묻는 질문
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-sm">
                궁금하신 점이 <br className="hidden lg:inline" />
                있으신가요?
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                RO 설비 운영, 멤브레인 세정 주기, 유지보수 계약 체계 등 기술 담당자분들이 자주
                문의하시는 핵심 내용입니다.
              </p>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm w-full">
                <span className="font-title-sm text-title-sm text-on-surface font-semibold block mb-1">
                  엔지니어와의 직접 기술 상담이 필요하신가요?
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-sm">
                  전문 수처리 엔지니어가 플랜트 현장 도면과 수질 데이터를 바탕으로 무료 검토를
                  진행해 드립니다.
                </p>
                <a
                  className="inline-flex items-center justify-center w-full py-2.5 bg-primary text-on-primary font-title-sm text-title-sm rounded hover:bg-primary-container transition-colors tabular-nums"
                  href={BRAND_ASSETS.phoneTel}
                >
                  <span className="material-symbols-outlined text-[18px] mr-2">phone_in_talk</span>
                  {BRAND_ASSETS.phoneDisplay} 기술지원팀 연결
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-space-sm">
              {FAQS.map((faq) => (
                <details
                  key={faq.id}
                  open={faq.defaultOpen}
                  className="group bg-surface-container-lowest rounded-xl shadow-sm p-space-md [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="font-title-md text-title-md text-on-surface font-semibold pr-space-sm">
                      {faq.question}
                    </h3>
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

      {/* 9. AUDIT FORM */}
      <AuditFormSection onSubmitAudit={onSubmitAudit} />
    </div>
  );
};
