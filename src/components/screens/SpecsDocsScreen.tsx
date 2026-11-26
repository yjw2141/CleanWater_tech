import React, { useState } from 'react';
import { MEMBRANE_SPECS } from '../../data/roData';
import { AuditSubmission } from '../../types';
import { AuditFormSection } from '../AuditFormSection';

interface SpecsDocsScreenProps {
  onSubmitAudit: (submission: Omit<AuditSubmission, 'id' | 'submittedAt'>) => void;
  onScrollToAudit: () => void;
}

const CATEGORIES = ['전체', '고염제거 순수', '초저압 고유량', '해수담수화 SWRO', '고온·위생용'] as const;

export const SpecsDocsScreen: React.FC<SpecsDocsScreenProps> = ({
  onSubmitAudit,
  onScrollToAudit,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState('');

  // Quick Water Chemistry Calculator state
  const [feedCond, setFeedCond] = useState<number>(380);
  const [permCond, setPermCond] = useState<number>(3.2);
  const [feedFlow, setFeedFlow] = useState<number>(40);
  const [permFlow, setPermFlow] = useState<number>(30);

  const saltRejection =
    feedCond > 0 ? Math.max(0, ((1 - permCond / feedCond) * 100)).toFixed(2) : '0.00';
  const recoveryPct = feedFlow > 0 ? Math.min(100, (permFlow / feedFlow) * 100).toFixed(1) : '0.0';
  const rejectionNum = Number(saltRejection);
  const healthLabel =
    rejectionNum >= 98.5
      ? '정상 탈염 성능 (양호)'
      : rejectionNum >= 96.0
      ? '탈염률 저하 관찰 (정밀 점검 권장)'
      : '즉시 점검 필요 (O-링/막 손상 의심)';

  const filteredSpecs = MEMBRANE_SPECS.filter((m) => {
    const matchCategory = categoryFilter === '전체' || m.category === categoryFilter;
    const matchSearch =
      searchQuery.trim() === '' ||
      m.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-surface-container-lowest py-space-xl border-b border-outline-variant/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs block">
            기술 자료 · ENGINEERING DATASHEETS
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
            <div className="max-w-3xl">
              <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight mb-space-sm">
                RO 멤브레인 모듈 규격 및 수질 진단 계산기
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                산업용 표준 8040·4040 나권형 멤브레인 엘리먼트 사양표와 현장 운전 데이터(전도도,
                유량) 기반 탈염률·회수율 즉시 진단 도구를 제공합니다.
              </p>
            </div>
            <button
              type="button"
              onClick={onScrollToAudit}
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-on-primary font-title-sm text-title-sm rounded-lg hover:bg-primary-container transition-colors shadow-sm shrink-0 cursor-pointer"
            >
              정품 소모품 교체 견적 요청
            </button>
          </div>
        </div>
      </section>

      {/* Membrane Spec Table */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin space-y-space-xl">
          <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-outline-variant/25">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-md">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-surface-container-low rounded-lg">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      categoryFilter === cat
                        ? 'bg-surface-container-lowest text-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-64">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 top-2.5">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="모델명 또는 호환 시리즈 검색"
                  className="w-full h-9 pl-9 pr-3 rounded-lg border border-outline-variant/60 text-xs bg-surface text-on-surface focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-outline-variant/40 text-xs text-on-surface-variant bg-surface-container-low">
                    <th className="py-3 px-4 font-semibold">모델명</th>
                    <th className="py-3 px-4 font-semibold">구분</th>
                    <th className="py-3 px-4 font-semibold">규격</th>
                    <th className="py-3 px-4 font-semibold">유효 막면적</th>
                    <th className="py-3 px-4 font-semibold">표준 투과유량</th>
                    <th className="py-3 px-4 font-semibold">안정 탈염률</th>
                    <th className="py-3 px-4 font-semibold">최대 압력 / pH</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20 text-xs">
                  {filteredSpecs.map((spec) => (
                    <tr key={spec.model} className="hover:bg-surface-container-low/50">
                      <td className="py-3.5 px-4">
                        <span className="font-mono font-bold text-primary block">{spec.model}</span>
                        <span className="text-[11px] text-on-surface-variant">
                          {spec.manufacturer}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-on-surface">{spec.category}</td>
                      <td className="py-3.5 px-4 font-mono tabular-nums">{spec.diameter}</td>
                      <td className="py-3.5 px-4 font-mono tabular-nums">{spec.activeArea}</td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-on-surface tabular-nums">
                        {spec.permeateFlow}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-tertiary tabular-nums">
                        {spec.saltRejection}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-on-surface-variant tabular-nums">
                        {spec.maxPressure} · pH {spec.phRange}
                      </td>
                    </tr>
                  ))}
                  {filteredSpecs.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-on-surface-variant text-sm">
                        검색 조건에 일치하는 멤브레인 모델이 없습니다.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Salt Rejection & Recovery Calculator */}
          <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-outline-variant/25">
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold mb-1">
              현장 탈염률(Salt Rejection) 및 회수율(Recovery) 자가 진단
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
              현재 가동 중인 RO 설비의 계측기 수치를 입력해 멤브레인 성능 저하 여부를 즉시
              확인하세요.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">
                    원수 전기전도도 (μS/cm)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={feedCond}
                    onChange={(e) => setFeedCond(Math.max(1, Number(e.target.value)))}
                    className="w-full h-10 px-3 rounded border border-outline-variant/60 font-mono text-sm tabular-nums bg-surface"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">
                    투과수 전기전도도 (μS/cm)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={0.1}
                    value={permCond}
                    onChange={(e) => setPermCond(Math.max(0, Number(e.target.value)))}
                    className="w-full h-10 px-3 rounded border border-outline-variant/60 font-mono text-sm tabular-nums bg-surface"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">
                    원수 공급 유량 (m³/h)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={feedFlow}
                    onChange={(e) => setFeedFlow(Math.max(1, Number(e.target.value)))}
                    className="w-full h-10 px-3 rounded border border-outline-variant/60 font-mono text-sm tabular-nums bg-surface"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">
                    생산수(투과수) 유량 (m³/h)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={permFlow}
                    onChange={(e) => setPermFlow(Math.max(0, Number(e.target.value)))}
                    className="w-full h-10 px-3 rounded border border-outline-variant/60 font-mono text-sm tabular-nums bg-surface"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-space-md">
                  <div>
                    <span className="text-xs text-on-surface-variant block">실측 탈염률</span>
                    <span className="font-metric-display text-metric-display text-primary tabular-nums">
                      {saltRejection}%
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-on-surface-variant block">시스템 회수율</span>
                    <span className="font-metric-display text-metric-display text-tertiary tabular-nums">
                      {recoveryPct}%
                    </span>
                  </div>
                </div>
                <div className="mt-space-md pt-space-sm border-t border-outline-variant/30 flex items-center justify-between text-xs">
                  <span className="font-semibold text-on-surface">진단 판정: {healthLabel}</span>
                  <button
                    type="button"
                    onClick={onScrollToAudit}
                    className="text-primary font-semibold hover:underline cursor-pointer"
                  >
                    정밀 분석 의뢰 →
                  </button>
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
