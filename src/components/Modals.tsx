import React from 'react';
import { BRAND_ASSETS, TELEMETRY_SITES } from '../data/roData';
import { AuditSubmission, ModalType, PageRoute } from '../types';

interface ModalsProps {
  activeModal: ModalType;
  onClose: () => void;
  submissions: AuditSubmission[];
  onNavigate: (route: PageRoute) => void;
}

export const Modals: React.FC<ModalsProps> = ({
  activeModal,
  onClose,
  submissions,
  onNavigate,
}) => {
  if (!activeModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-outline-variant/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-space-lg py-space-md border-b border-outline-variant/30 bg-surface-container-low">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">
              {activeModal === 'portal'
                ? 'account_circle'
                : activeModal === 'warranty'
                ? 'verified'
                : 'description'}
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              {activeModal === 'warranty' && '1년 무상 품질 및 수질 규격 보증 약관'}
              {activeModal === 'privacy-policy' && '개인정보처리방침'}
              {activeModal === 'terms-of-service' && '엔지니어링 서비스 이용약관'}
              {activeModal === 'safety-guide' && '산업용 RO 플랜트 안전 가이드라인'}
              {activeModal === 'portal' && '고객사 O&M 관제 포털 & 진단 신청 내역'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="w-8 h-8 rounded-lg hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-space-lg space-y-space-md text-body-md text-on-surface-variant leading-relaxed">
          {activeModal === 'warranty' && (
            <>
              <div className="p-space-md rounded-xl bg-primary-fixed/40 text-on-primary-fixed-variant text-body-sm">
                CleanWaterTech(하이드로퓨어 테크놀로지스)는 정기 O&amp;M 계약 및 CIP 세정 수행
                플랜트에 대해 계약 기간 중 처리수질 규격(TDS, 전도도, 차압 복원 기준)을 100%
                보증합니다.
              </div>
              <ul className="space-y-2 list-disc pl-5 text-body-sm">
                <li>
                  <strong className="text-on-surface">무상 재세정 보증:</strong> CIP 화학 세정 완료
                  후 90일 이내 동일 오염원(무기물 스케일·바이오필름)으로 정규 차압이 15% 이상
                  재상승할 경우 1회 무상 추가 세정을 실시합니다(원수 성상 급변 제외).
                </li>
                <li>
                  <strong className="text-on-surface">수질 규격 미달 대응:</strong> O&amp;M 계약
                  고객사의 투과수 전도도 또는 비저항이 설계 보증치 범위를 벗어날 경우 4시간 내 긴급
                  엔지니어 출동 및 원인 분석을 무상 제공합니다.
                </li>
                <li>
                  <strong className="text-on-surface">정품 부품 보증:</strong> 당사가 공급·교체한
                  RO 멤브레인 모듈 및 고압 펌프 메커니컬 씰에 대해 제조사 보증 기준(최소 12개월)을
                  적용합니다.
                </li>
              </ul>
            </>
          )}

          {activeModal === 'privacy-policy' && (
            <>
              <p className="text-body-sm">
                하이드로퓨어 테크놀로지스(주)는 「개인정보 보호법」에 따라 기업 고객 및 담당자의
                정보를 안전하게 처리합니다.
              </p>
              <div className="bg-surface p-space-md rounded-xl space-y-2 text-body-sm">
                <p>
                  <strong className="text-on-surface">1. 수집 항목:</strong> 회사명, 사업장 위치,
                  담당자 성함·직함, 휴대전화 번호, 회사 이메일, 설비 유량 및 수질 진단 요청 내용
                </p>
                <p>
                  <strong className="text-on-surface">2. 이용 목적:</strong> 현장 정밀 수질 진단
                  일정 조율, 엔지니어링 견적 및 기술 검토 리포트 발송, 긴급 O&amp;M 연락
                </p>
                <p>
                  <strong className="text-on-surface">3. 보유 기간:</strong> 진단 완료 및 상담
                  종료 후 1년(법령상 보관 의무가 있는 경우 해당 기간 준수)
                </p>
              </div>
            </>
          )}

          {activeModal === 'terms-of-service' && (
            <>
              <p className="text-body-sm">
                본 약관은 하이드로퓨어 테크놀로지스(주)가 제공하는 산업용 RO 수처리 설비 설계, 시공,
                원격 관제 및 O&amp;M 유지관리 서비스의 이용 조건을 규정합니다.
              </p>
              <div className="bg-surface p-space-md rounded-xl space-y-2 text-body-sm">
                <p>
                  <strong className="text-on-surface">제1조 (서비스 범위):</strong> RO 플랜트 턴키
                  구축, CIP 화학 세정, IoT 원격 모니터링, 소모품 공급 및 긴급 출동 지원
                </p>
                <p>
                  <strong className="text-on-surface">제2조 (기술 리포트 소유권):</strong> 현장
                  진단을 통해 제공되는 P&amp;ID 개선안 및 수질 분석 리포트는 고객사 내부 검토용으로만
                  활용됩니다.
                </p>
              </div>
            </>
          )}

          {activeModal === 'safety-guide' && (
            <>
              <p className="text-body-sm">
                고압 RO 스키드 및 CIP 산·알칼리 약품 세정 작업 시 현장 작업자와 설비 보호를 위해 아래
                표준 안전 수칙을 준수합니다.
              </p>
              <ul className="space-y-2 list-disc pl-5 text-body-sm">
                <li>
                  고압 펌프(15~70 bar) 기동 전 토출 밸브 개도율 및 FRP 압력베셀 엔드캡 잠금 상태
                  필수 확인
                </li>
                <li>
                  CIP 세정 시 산성(pH 2~3) 및 알칼리성(pH 11~12) 약품 혼입 금지 및 중화 배출 기준 준수
                </li>
                <li>
                  전처리 잔류염소(ORP &lt; 200 mV) 상시 모니터링으로 폴리아마이드 멤브레인 산화
                  손상 차단
                </li>
              </ul>
            </>
          )}

          {activeModal === 'portal' && (
            <>
              <div className="bg-surface p-space-md rounded-xl border border-outline-variant/30">
                <div className="flex items-center justify-between mb-space-sm">
                  <span className="font-title-sm text-title-sm text-on-surface font-bold">
                    연동된 원격 관제 사이트 ({TELEMETRY_SITES.length}개소)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('maintenance-om');
                    }}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    전체 관제 화면으로 이동 →
                  </button>
                </div>
                <div className="space-y-2">
                  {TELEMETRY_SITES.map((site) => (
                    <div
                      key={site.id}
                      className="flex items-center justify-between px-3 py-2 bg-surface-container-lowest rounded-lg text-xs"
                    >
                      <div>
                        <span className="font-semibold text-on-surface block">{site.name}</span>
                        <span className="text-on-surface-variant font-mono">{site.code}</span>
                      </div>
                      <div className="text-right font-mono">
                        <span className="text-primary font-bold block tabular-nums">
                          ΔP {site.dpNumeric} bar
                        </span>
                        <span className="text-emerald-700">{site.statusLabel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-title-sm text-title-sm text-on-surface font-bold mb-2">
                  현장 수질 진단 접수 내역 ({submissions.length}건)
                </h4>
                {submissions.length === 0 ? (
                  <div className="p-space-md rounded-xl bg-surface text-center text-body-sm text-on-surface-variant">
                    아직 접수된 진단 신청 내역이 없습니다. 하단 신청서에서 무료 진단을 요청하실 수
                    있습니다.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {submissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="p-3 rounded-xl bg-surface border border-outline-variant/30 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-on-surface">
                            {sub.company} · {sub.contactName}
                          </span>
                          <span className="text-emerald-700 font-semibold">접수 완료 (배정중)</span>
                        </div>
                        <div className="text-on-surface-variant">
                          분야: {sub.systemType} · 연락처: {sub.phone}
                        </div>
                        <div className="text-on-surface-variant">요청 내용: {sub.details}</div>
                        <div className="text-[11px] text-outline font-mono">{sub.submittedAt}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20 text-xs">
                <span>24/7 엔지니어 직통 핫라인</span>
                <a href={BRAND_ASSETS.phoneTel} className="font-bold text-primary tabular-nums">
                  {BRAND_ASSETS.phoneDisplay}
                </a>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-space-lg py-space-md border-t border-outline-variant/20 bg-surface flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-primary text-on-primary rounded-lg font-title-sm text-title-sm hover:bg-primary-container transition-colors cursor-pointer"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};
