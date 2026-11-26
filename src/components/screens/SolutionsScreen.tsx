import React, { useState } from 'react';
import { SOLUTION_SYSTEMS } from '../../data/roData';
import { AuditSubmission } from '../../types';
import { AuditFormSection } from '../AuditFormSection';

interface SolutionsScreenProps {
  onSubmitAudit: (submission: Omit<AuditSubmission, 'id' | 'submittedAt'>) => void;
  onScrollToAudit: () => void;
}

export const SolutionsScreen: React.FC<SolutionsScreenProps> = ({
  onSubmitAudit,
  onScrollToAudit,
}) => {
  const [dailyFlow, setDailyFlow] = useState<number>(500);
  const [feedTds, setFeedTds] = useState<number>(350);
  const [sector, setSector] = useState<'upw' | 'pharma' | 'swro' | 'reuse'>('upw');

  // Engineering sizing calculation
  const recovery = sector === 'swro' ? 0.45 : sector === 'reuse' ? 0.82 : 0.78;
  const hourlyPermeate = dailyFlow / 20; // 20h operation/day baseline
  const hourlyFeed = hourlyPermeate / recovery;
  const fluxLmh = sector === 'swro' ? 14 : sector === 'reuse' ? 16 : 20;
  const activeAreaPerElement = 37.2; // m2 for 8040 element
  const requiredElements = Math.max(
    4,
    Math.ceil((hourlyPermeate * 1000) / (fluxLmh * activeAreaPerElement))
  );
  const vesselsCount = Math.ceil(requiredElements / 6);
  const operatingPressureBar =
    sector === 'swro'
      ? Math.round(52 + feedTds / 3000)
      : Math.round(11 + feedTds / 120 + (sector === 'upw' ? 3 : 0));
  const estimatedPowerKw = ((hourlyFeed * operatingPressureBar) / (36 * 0.78)).toFixed(1);

  return (
    <div className="flex flex-col w-full">
      {/* Page Hero */}
      <section className="w-full bg-surface-container-lowest py-space-xl border-b border-outline-variant/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs block">
            RO 설비 솔루션 · TURNKEY &amp; RETROFIT
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
            <div className="max-w-3xl">
              <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight mb-space-sm">
                공정 요구 수질에 최적화된 산업용 RO 플랜트 아키텍처
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                초순수 2-Pass RO+EDI, 제약 GMP 열수살균 스키드, PX 에너지 회수 해수담수화까지
                원수 성상과 공장 공간에 맞춘 모듈형 턴키 엔지니어링을 제공합니다.
              </p>
            </div>
            <button
              type="button"
              onClick={onScrollToAudit}
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-on-primary font-title-sm text-title-sm rounded-lg hover:bg-primary-container transition-colors shadow-sm shrink-0 cursor-pointer"
            >
              맞춤 설비 설계 견적 요청
            </button>
          </div>
        </div>
      </section>

      {/* Interactive RO Sizing Configurator */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="bg-surface-container-lowest rounded-2xl shadow-md p-space-lg lg:p-space-xl border border-outline-variant/25">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-space-md mb-space-lg border-b border-outline-variant/30">
              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
                  RO 스키드 기본 사양 시뮬레이터
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  목표 일일 생산 유량과 원수 조건을 조정하여 적정 멤브레인 모듈 수와 운전 동력을
                  사전 산출해 보세요.
                </p>
              </div>
              <span className="font-mono text-xs px-3 py-1 rounded bg-surface-container-low text-primary font-semibold">
                20h/day 가동 기준
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
              {/* Controls */}
              <div className="lg:col-span-6 space-y-space-md">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface font-semibold mb-2">
                    적용 공정 분야
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'upw', label: '반도체·전자 초순수' },
                      { id: 'pharma', label: '제약·바이오 GMP' },
                      { id: 'swro', label: '해수담수화 SWRO' },
                      { id: 'reuse', label: '산업폐수 재이용' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          const next = opt.id as typeof sector;
                          setSector(next);
                          if (next === 'swro' && feedTds < 20000) setFeedTds(35000);
                          if (next !== 'swro' && feedTds > 5000) setFeedTds(450);
                        }}
                        className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer text-left border ${
                          sector === opt.id
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface-container-low text-on-surface border-transparent hover:border-outline-variant'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-on-surface">목표 일일 생산 유량 (Permeate)</span>
                    <span className="font-mono text-primary tabular-nums">
                      {dailyFlow.toLocaleString()} m³/day
                    </span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={5000}
                    step={50}
                    value={dailyFlow}
                    onChange={(e) => setDailyFlow(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-on-surface-variant font-mono">
                    <span>50 m³/day</span>
                    <span>2,500 m³/day</span>
                    <span>5,000 m³/day</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-on-surface">원수 총용존고형물 (Feed TDS)</span>
                    <span className="font-mono text-primary tabular-nums">
                      {feedTds.toLocaleString()} ppm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={sector === 'swro' ? 20000 : 100}
                    max={sector === 'swro' ? 45000 : 3000}
                    step={sector === 'swro' ? 1000 : 50}
                    value={feedTds}
                    onChange={(e) => setFeedTds(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                </div>
              </div>

              {/* Calculated Output */}
              <div className="lg:col-span-6 bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between">
                <div>
                  <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider font-bold">
                    엔지니어링 예비 산출 결과
                  </span>
                  <div className="grid grid-cols-2 gap-space-md mt-space-md">
                    <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
                      <span className="text-xs text-on-surface-variant block">
                        권장 8040 멤브레인 수량
                      </span>
                      <span className="font-metric-display text-metric-display text-primary tabular-nums">
                        {requiredElements} 본
                      </span>
                      <span className="text-[11px] text-on-surface-variant block mt-1 font-mono">
                        6-Element 베셀 {vesselsCount}열 구성
                      </span>
                    </div>
                    <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
                      <span className="text-xs text-on-surface-variant block">
                        예상 고압펌프 축동력
                      </span>
                      <span className="font-metric-display text-metric-display text-tertiary tabular-nums">
                        {estimatedPowerKw} kW
                      </span>
                      <span className="text-[11px] text-on-surface-variant block mt-1 font-mono">
                        운전압력 약 {operatingPressureBar} bar
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-space-md pt-space-sm border-t border-outline-variant/30 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-on-surface-variant block">설계 회수율</span>
                    <span className="font-mono font-bold text-on-surface tabular-nums">
                      {Math.round(recovery * 100)}%
                    </span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant block">시간당 원수 공급</span>
                    <span className="font-mono font-bold text-on-surface tabular-nums">
                      {hourlyFeed.toFixed(1)} m³/h
                    </span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant block">설계 플럭스</span>
                    <span className="font-mono font-bold text-on-surface tabular-nums">
                      {fluxLmh} LMH
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Lineup */}
      <section className="w-full bg-surface-container-lowest py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <div className="mb-space-xl max-w-2xl">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs block">
              표준 및 맞춤 플랜트 라인업
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              산업별 최적 RO 시스템 포트폴리오
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {SOLUTION_SYSTEMS.map((sys) => (
              <div
                key={sys.id}
                className="bg-surface rounded-xl p-space-lg shadow-sm border border-outline-variant/25 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-space-sm">
                    <span className="font-label-sm text-label-sm text-primary font-bold">
                      {sys.category}
                    </span>
                    <span className="font-mono text-xs text-tertiary font-semibold tabular-nums">
                      {sys.capacityRange}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                    {sys.name}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md leading-relaxed">
                    {sys.summary}
                  </p>

                  <div className="bg-surface-container-low rounded-lg p-space-sm mb-space-md grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-on-surface-variant block">보증 수질</span>
                      <span className="font-semibold text-on-surface">{sys.targetQuality}</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block">설계 회수율</span>
                      <span className="font-mono font-bold text-primary tabular-nums">
                        {sys.recoveryRange}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 mb-space-md">
                    {sys.keyModules.map((mod) => (
                      <div key={mod} className="flex items-center gap-2 text-xs text-on-surface">
                        <span className="material-symbols-outlined text-primary text-[16px]">
                          check_circle
                        </span>
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-space-sm border-t border-outline-variant/20 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-on-surface-variant">
                    적용: {sys.applications.join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={onScrollToAudit}
                    className="text-xs font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                  >
                    상세 설계 문의 →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AuditFormSection onSubmitAudit={onSubmitAudit} />
    </div>
  );
};
