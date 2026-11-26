import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/roData';
import { ModalType, PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (modal: ModalType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenModal }) => {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/40 pt-space-xl pb-space-lg">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-margin flex flex-col gap-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter">
          {/* Brand summary */}
          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-sm">
              {!logoFailed ? (
                <img
                  alt="HydroPure Logo"
                  className="h-6 w-auto object-contain"
                  src={BRAND_ASSETS.footerLogo}
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                />
              ) : (
                <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-on-primary">
                  <span className="material-symbols-outlined text-[16px]">water_drop</span>
                </div>
              )}
              <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                HydroPure Industrial
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              초순수 및 산업용 역삼투(RO) 멤브레인 필터레이션 설계, 시공, 실시간 원격 수질 진단 및
              24/7 전문 종합 O&amp;M 엔지니어링 솔루션을 제공합니다.
            </p>
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <span className="inline-flex items-center px-space-xs py-0.5 rounded border border-outline-variant/60 bg-surface-container-lowest font-label-sm text-label-sm text-on-surface-variant">
                ISO 9001:2015
              </span>
              <span className="inline-flex items-center px-space-xs py-0.5 rounded border border-outline-variant/60 bg-surface-container-lowest font-label-sm text-label-sm text-on-surface-variant">
                ISO 14001:2015
              </span>
              <span className="inline-flex items-center px-space-xs py-0.5 rounded border border-outline-variant/60 bg-surface-container-lowest font-label-sm text-label-sm text-on-surface-variant">
                환경부 수처리 검증
              </span>
            </div>
          </div>

          {/* Column 1 */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-title-sm text-title-sm text-on-surface font-bold uppercase tracking-wide">
              RO 엔지니어링
            </span>
            <nav className="flex flex-col gap-space-xs items-start">
              <button
                type="button"
                onClick={() => onNavigate('ro-solutions')}
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-left"
              >
                초순수 플랜트 시스템
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ro-solutions')}
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-left"
              >
                산업폐수 재이용 RO
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ro-solutions')}
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-left"
              >
                해수담수화 SWRO 유닛
              </button>
              <button
                type="button"
                onClick={() => onNavigate('specs-docs')}
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-left"
              >
                멤브레인 모듈 규격
              </button>
            </nav>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-title-sm text-title-sm text-on-surface font-bold uppercase tracking-wide">
              유지관리 프로그램
            </span>
            <nav className="flex flex-col gap-space-xs items-start">
              <button
                type="button"
                onClick={() => onNavigate('maintenance-om')}
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-left"
              >
                정기 CIP 정밀 세정
              </button>
              <button
                type="button"
                onClick={() => onNavigate('maintenance-om')}
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-left"
              >
                차압(DP) 및 유량 원격 모니터링
              </button>
              <button
                type="button"
                onClick={() => onNavigate('maintenance-om')}
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-left"
              >
                오토클리닝 멤브레인 교체 주기 관리
              </button>
              <button
                type="button"
                onClick={() => onNavigate('case-studies')}
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-left"
              >
                수질 개선 진단 보고서
              </button>
            </nav>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-title-sm text-title-sm text-on-surface font-bold uppercase tracking-wide">
              엔지니어링 지원 센터
            </span>
            <div className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <span className="text-on-surface font-semibold">하이드로퓨어 테크놀로지스(주)</span>
              <span>{BRAND_ASSETS.address}</span>
              <span className="tabular-nums">
                대표전화: {BRAND_ASSETS.officePhone} | 팩스: {BRAND_ASSETS.fax}
              </span>
              <span>기술지원 및 E-mail: {BRAND_ASSETS.email}</span>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="border-t border-outline-variant/30 pt-space-md flex flex-col md:flex-row items-center justify-between gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
          <div className="flex items-center gap-space-md flex-wrap">
            <button
              type="button"
              onClick={() => onOpenModal('privacy-policy')}
              className="hover:text-on-surface transition-colors font-medium cursor-pointer"
            >
              개인정보처리방침
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('terms-of-service')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              서비스이용약관
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('safety-guide')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              플랜트 안전 가이드라인
            </button>
          </div>
          <p>© 2024 HydroPure Technologies Inc. All rights reserved. ISO Certified Facility.</p>
        </div>
      </div>
    </footer>
  );
};
