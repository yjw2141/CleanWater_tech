import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/roData';
import { PageRoute } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onRequestAudit: () => void;
  onOpenPortal: () => void;
  submissionCount: number;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'ro-solutions', label: '설비 솔루션' },
  { route: 'maintenance-om', label: '유지보수 & O&M' },
  { route: 'case-studies', label: '수질 진단 사례' },
  { route: 'specs-docs', label: '기술 자료' },
  { route: 'support', label: '고객지원' },
];

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  onNavigate,
  onRequestAudit,
  onOpenPortal,
  submissionCount,
}) => {
  const [logoFailed, setLogoFailed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/30">
      <div className="h-20 max-w-[1440px] mx-auto px-4 sm:px-margin flex items-center justify-between gap-gutter">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-space-md shrink-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
        >
          {!logoFailed ? (
            <img
              alt="CleanWaterTech Logo"
              className="h-8 w-auto object-contain"
              src={BRAND_ASSETS.headerLogo}
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-on-primary">
              <span className="material-symbols-outlined text-[20px]">water_drop</span>
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight whitespace-nowrap">
              CleanWaterTech
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase hidden sm:block whitespace-nowrap">
              RO Systems &amp; Ops
            </span>
          </div>
        </button>

        {/* Desktop Nav Zone */}
        <nav className="hidden xl:flex items-center gap-space-lg h-full" aria-label="주 메뉴">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`inline-flex items-center h-full font-title-sm text-title-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-primary font-semibold border-primary'
                    : 'text-on-surface-variant hover:text-on-surface border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-space-md shrink-0">
          <div className="hidden md:flex flex-col text-right">
            <span className="font-label-sm text-label-sm text-tertiary flex items-center justify-end gap-space-xs whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
              24/7 긴급 O&amp;M 지원
            </span>
            <a
              className="font-title-sm text-title-sm text-on-surface hover:text-primary transition-colors tabular-nums font-semibold whitespace-nowrap"
              href={BRAND_ASSETS.phoneTel}
            >
              {BRAND_ASSETS.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestAudit();
            }}
            className="hidden sm:inline-flex items-center justify-center px-space-md py-space-sm bg-primary text-on-primary hover:bg-primary-container rounded-lg font-title-sm text-title-sm transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            현장 수질 진단 신청
          </button>

          <button
            type="button"
            onClick={onOpenPortal}
            title="고객 관제 포털 및 접수 내역"
            aria-label="고객 관제 포털 열기"
            className="relative w-9 h-9 rounded-full bg-primary hover:bg-primary-container transition-colors flex items-center justify-center cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-on-primary text-[19px]">person</span>
            {submissionCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-tertiary text-on-tertiary text-[10px] font-bold flex items-center justify-center tabular-nums">
                {submissionCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="모바일 메뉴 열기"
            className="xl:hidden w-9 h-9 rounded-lg bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-outline-variant/30 px-4 py-space-md shadow-lg">
          <nav className="flex flex-col gap-1 mb-space-md">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-title-sm text-title-sm ${
                activeRoute === 'home'
                  ? 'bg-primary-fixed text-on-primary-fixed-variant font-semibold'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              전체 개요 (홈)
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`w-full text-left px-3 py-2.5 rounded-lg font-title-sm text-title-sm ${
                  activeRoute === item.route
                    ? 'bg-primary-fixed text-on-primary-fixed-variant font-semibold'
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex flex-col sm:flex-row gap-space-sm pt-space-sm border-t border-outline-variant/30">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestAudit();
              }}
              className="w-full py-2.5 bg-primary text-on-primary rounded-lg font-title-sm text-title-sm text-center"
            >
              현장 수질 진단 신청
            </button>
            <a
              href={BRAND_ASSETS.phoneTel}
              className="w-full py-2.5 bg-surface-container text-on-surface rounded-lg font-title-sm text-title-sm text-center tabular-nums"
            >
              긴급 상담 {BRAND_ASSETS.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
