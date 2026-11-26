import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Modals } from './components/Modals';
import { CaseStudiesScreen } from './components/screens/CaseStudiesScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { MaintenanceScreen } from './components/screens/MaintenanceScreen';
import { SolutionsScreen } from './components/screens/SolutionsScreen';
import { SpecsDocsScreen } from './components/screens/SpecsDocsScreen';
import { SupportScreen } from './components/screens/SupportScreen';
import { AuditSubmission, ModalType, PageRoute } from './types';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [submissions, setSubmissions] = useState<AuditSubmission[]>([]);

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToAudit = () => {
    const el = document.getElementById('audit-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmitAudit = (
    payload: Omit<AuditSubmission, 'id' | 'submittedAt'>
  ) => {
    const now = new Date();
    const formatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(
      2,
      '0'
    )}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newItem: AuditSubmission = {
      ...payload,
      id: `AUD-${Date.now().toString().slice(-6)}`,
      submittedAt: formatted,
    };
    setSubmissions((prev) => [newItem, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onRequestAudit={handleScrollToAudit}
        onOpenPortal={() => setActiveModal('portal')}
        submissionCount={submissions.length}
      />

      <main className="w-full pt-20 bg-surface flex-1">
        {activeRoute === 'home' && (
          <HomeScreen
            onNavigate={handleNavigate}
            onOpenModal={setActiveModal}
            onSubmitAudit={handleSubmitAudit}
            onScrollToAudit={handleScrollToAudit}
          />
        )}
        {activeRoute === 'ro-solutions' && (
          <SolutionsScreen
            onSubmitAudit={handleSubmitAudit}
            onScrollToAudit={handleScrollToAudit}
          />
        )}
        {activeRoute === 'maintenance-om' && (
          <MaintenanceScreen
            onSubmitAudit={handleSubmitAudit}
            onScrollToAudit={handleScrollToAudit}
          />
        )}
        {activeRoute === 'case-studies' && (
          <CaseStudiesScreen
            onSubmitAudit={handleSubmitAudit}
            onScrollToAudit={handleScrollToAudit}
          />
        )}
        {activeRoute === 'specs-docs' && (
          <SpecsDocsScreen
            onSubmitAudit={handleSubmitAudit}
            onScrollToAudit={handleScrollToAudit}
          />
        )}
        {activeRoute === 'support' && (
          <SupportScreen
            onSubmitAudit={handleSubmitAudit}
            onScrollToAudit={handleScrollToAudit}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenModal={setActiveModal} />

      <Modals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        submissions={submissions}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
