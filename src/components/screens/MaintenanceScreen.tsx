import React, { useState } from 'react';
import { TELEMETRY_SITES } from '../../data/roData';
import { AuditSubmission } from '../../types';
import { AuditFormSection } from '../AuditFormSection';

interface MaintenanceScreenProps {
  onSubmitAudit: (submission: Omit<AuditSubmission, 'id' | 'submittedAt'>) => void;
  onScrollToAudit: () => void;
}

const FOULING_PROTOCOLS = [
  {
    id: 'silica-scale',
    label: '실리카(SiO₂) · 탄산칼슘 스케일',
    symptom: '2단(Stage 2) 차압 상승 및 투과수 전도도 완만 증가',
    step1: '고pH 킬레이트제 (pH 11.2, 35°C) 60분 순환 및 침지(Soak)',
    step2: '구연산/유기산 린스 (pH 2.5) 45분 순환으로 잔류 무기물 용해',
    expectedRecovery: '정규화 투과유량 96~99% 회복 · 차압 ΔP 1.2 bar 정상화',
  },
  {
    id: 'biofouling',
    label: '바이오필름 · 미생물 막오염',
    symptom: '1단(Stage 1) 전단 차압 급상승 및 생균수/TOC 상승',
    step1: '계면활성제 + 비산화성 바이오필름 박리제 (pH 10.8, 30°C) 순환',
    step2: 'FDA 승인 과초산(PAA) 저온 살균 및 초순수 플러싱',
    expectedRecovery: '생균수 0 CFU/100mL 달성 · 1단 차압 ΔP 45% 이상 저감',
  },
  {
    id: 'colloid',
    label: '콜로이드 · 철/유기물 파울링',
    symptom: '전단 유입 압력 증가 및 카트리지 필터 황갈색 오염',
    step1: '약알칼리 분산 세정제 (pH 10.5) 45분 순환 후 배수',
    step2: '아황산수소나트륨/산성 환원 세정으로 산화철(Fe) 제거',
    expectedRecovery: 'SDI < 2.5 복원 및 펌프 토출 부하 18% 절감',
  },
];

export const MaintenanceScreen: React.FC<MaintenanceScreenProps> = ({
  onSubmitAudit,
  onScrollToAudit,
}) => {
  const [siteIndex, setSiteIndex] = useState(0);
  const [protocolId, setProtocolId] = useState(FOULING_PROTOCOLS[0].id);

  const site = TELEMETRY_SITES[siteIndex];
  const protocol = FOULING_PROTOCOLS.find((p) => p.id === protocolId) ?? FOULING_PROTOCOLS[0];

  // SVG chart coordinates for dpHistory (6 points)
  const chartW = 520;
  const chartH = 160;
  const padX = 32;
  const padY = 20;
  const minDp = 1.0;
  const maxDp = 1.8;

  const points = site.dpHistory.map((pt, i) => {
    const x = padX + (i / (site.dpHistory.length - 1)) * (chartW - padX * 2);
    const y = chartH - padY - ((pt.dp - minDp) / (maxDp - minDp)) * (chartH - padY * 2);
    return { ...pt, x, y };
  });
  const polylinePath = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="w-full bg-surface-container-lowest py-space-xl border-b border-outline-variant/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold mb-space-xs block">
            유지보수 &amp; O&amp;M · PREDICTIVE CARE
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
            <div className="max-w-3xl">
              <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight mb-space-sm">
                24/7 IoT 원격 수질 관제 및 정밀 CIP 유지관리
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                ASTM D4516 기준 수온·압력 보정 정규화(Normalization) 데이터를 실시간 추적하여
                멤브레인 비가역 손상 전에 최적의 CIP 세정 시점을 예측합니다.
              </p>
            </div>
            <button
              type="button"
              onClick={onScrollToAudit}
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-on-primary font-title-sm text-title-sm rounded-lg hover:bg-primary-container transition-colors shadow-sm shrink-0 cursor-pointer"
            >
              O&amp;M 정기 점검 계약 문의
            </button>
          </div>
        </div>
      </section>

      {/* Live Telemetry Dashboard Section */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-margin">
          {/* Site Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-space-md mb-space-lg">
            <div className="flex flex-wrap items-center gap-2 p-1 bg-surface-container-low rounded-xl">
              {TELEMETRY_SITES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSiteIndex(idx)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    siteIndex === idx
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-tertiary font-semibold">{site.code}</span>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-lg">
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
              <span className="text-xs text-on-surface-variant block">실시간 차압 (ΔP)</span>
              <div className="font-metric-display text-metric-display text-primary mt-1 tabular-nums">
                {site.dpNumeric.toFixed(2)} bar
              </div>
              <span className="text-[11px] text-emerald-700 font-medium">
                경보 임계치 2.0 bar 미만
              </span>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
              <span className="text-xs text-on-surface-variant block">시스템 회수율</span>
              <div className="font-metric-display text-metric-display text-tertiary mt-1 tabular-nums">
                {site.recoveryRate.toFixed(1)}%
              </div>
              <span className="text-[11px] text-on-surface-variant font-mono">
                수온 {site.temperatureC}°C 보정
              </span>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
              <span className="text-xs text-on-surface-variant block">
                원수 / 투과수 전도도
              </span>
              <div className="font-metric-display text-metric-display text-on-surface mt-1 tabular-nums">
                {site.permeateConductivity} μS/cm
              </div>
              <span className="text-[11px] text-on-surface-variant font-mono">
                원수 {site.feedConductivity.toLocaleString()} μS/cm
              </span>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
              <span className="text-xs text-on-surface-variant block">다음 정기 CIP 예정</span>
              <div className="font-headline-md text-headline-md text-on-surface font-bold mt-2 font-mono tabular-nums">
                {site.nextScheduledCip}
              </div>
              <span className="text-[11px] text-on-surface-variant font-mono">
                직전 세정: {site.lastCipDate}
              </span>
            </div>
          </div>

          {/* Trend Chart + CIP Advisor */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            <div className="lg:col-span-7 bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-space-md">
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface font-bold">
                    최근 6주 차압(ΔP) 및 정규화 유량 추이
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    차압 15% 상승 또는 정규화 유량 10% 하락 시 자동 CIP 알람 발생
                  </p>
                </div>
                <span className="font-mono text-xs text-primary font-semibold">ΔP Trend (bar)</span>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-48 min-w-[360px]"
                  role="img"
                  aria-label="차압 추이 그래프"
                >
                  {[1.2, 1.4, 1.6].map((val) => {
                    const y =
                      chartH - padY - ((val - minDp) / (maxDp - minDp)) * (chartH - padY * 2);
                    return (
                      <g key={val}>
                        <line
                          x1={padX}
                          y1={y}
                          x2={chartW - padX}
                          y2={y}
                          stroke="#d3e4fe"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={4}
                          y={y + 4}
                          fontSize="10"
                          fill="#707881"
                          fontFamily="JetBrains Mono"
                        >
                          {val.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}
                  <polyline
                    fill="none"
                    stroke="#006194"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    points={polylinePath}
                  />
                  {points.map((pt) => (
                    <g key={pt.day}>
                      <circle cx={pt.x} cy={pt.y} r="4.5" fill="#006194" stroke="#ffffff" strokeWidth="1.5" />
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        fontSize="10"
                        fill="#0b1c30"
                        fontWeight="600"
                        fontFamily="JetBrains Mono"
                      >
                        {pt.dp.toFixed(2)}
                      </text>
                      <text
                        x={pt.x}
                        y={chartH - 3}
                        textAnchor="middle"
                        fontSize="10"
                        fill="#3f4850"
                        fontFamily="JetBrains Mono"
                      >
                        {pt.day}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Interactive CIP Diagnostic Advisor */}
            <div className="lg:col-span-5 bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-title-md text-title-md text-on-surface font-bold mb-1">
                  오염 유형별 정밀 CIP 처방 가이드
                </h3>
                <p className="text-xs text-on-surface-variant mb-space-md">
                  현장에서 관찰되는 이상 징후를 선택하면 표준 화학 세정 프로토콜을 확인하실 수
                  있습니다.
                </p>

                <div className="flex flex-col gap-1.5 mb-space-md">
                  {FOULING_PROTOCOLS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setProtocolId(item.id)}
                      className={`text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        protocolId === item.id
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="bg-surface p-space-md rounded-lg space-y-2 text-xs">
                  <div>
                    <span className="text-on-surface-variant font-semibold block">주요 징후</span>
                    <span className="text-on-surface">{protocol.symptom}</span>
                  </div>
                  <div>
                    <span className="text-primary font-semibold block">1차 세정 단계</span>
                    <span className="text-on-surface">{protocol.step1}</span>
                  </div>
                  <div>
                    <span className="text-tertiary font-semibold block">2차 린스/살균 단계</span>
                    <span className="text-on-surface">{protocol.step2}</span>
                  </div>
                </div>
              </div>

              <div className="mt-space-md pt-space-sm border-t border-outline-variant/20 text-xs font-semibold text-emerald-700">
                기대 복원 효과: {protocol.expectedRecovery}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AuditFormSection onSubmitAudit={onSubmitAudit} />
    </div>
  );
};
