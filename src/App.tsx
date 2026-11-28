import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import {
  EMPLOYEES,
  MANUAL_META,
  MANUAL_SECTIONS,
  type EmployeeProfile,
} from './data/urukManualData';
import { NavigationHeader } from './components/NavigationHeader';
import { HeroSection } from './components/HeroSection';
import { OrgChartSection } from './components/OrgChartSection';
import { ManagementProfilesSection } from './components/ManagementProfilesSection';
import { AcademySection } from './components/AcademySection';
import { InventorySection } from './components/InventorySection';
import { AuthorityMatrixSection } from './components/AuthorityMatrixSection';
import { SalesWorkflowSection } from './components/SalesWorkflowSection';
import { ReportingSection } from './components/ReportingSection';
import { PoliciesAndDigitalSection } from './components/PoliciesAndDigitalSection';
import { EmployeeModal } from './components/EmployeeModal';
import { BackToTopButton } from './components/BackToTopButton';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('overview');
  const [selectedEmployee, setSelectedEmployee] =
    useState<EmployeeProfile | null>(null);

  useEffect(() => {
    const sectionIds = MANUAL_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleEntries.length > 0) {
          setActiveSectionId(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSectionId(sectionId);
    }
  }, []);

  const handleOpenEmployeeById = useCallback((employeeId: string) => {
    const emp = EMPLOYEES.find((e) => e.id === employeeId) ?? null;
    setSelectedEmployee(emp);
  }, []);

  const handleJumpToProfile = useCallback(
    (employeeId: string, fallbackSectionId: string) => {
      const profileEl = document.getElementById(`profile-${employeeId}`);
      if (profileEl) {
        profileEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        handleNavigateSection(fallbackSectionId);
      }
    },
    [handleNavigateSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F3ED] text-[#292521]">
        <NavigationHeader
          activeSectionId={activeSectionId}
          onNavigateSection={handleNavigateSection}
          onOpenEmployee={handleOpenEmployeeById}
        />

        <main>
          <HeroSection onNavigateSection={handleNavigateSection} />

          <OrgChartSection
            onSelectEmployee={setSelectedEmployee}
            onNavigateSection={handleNavigateSection}
          />

          <ManagementProfilesSection />

          <AcademySection />

          <InventorySection />

          <AuthorityMatrixSection />

          <SalesWorkflowSection />

          <ReportingSection />

          <PoliciesAndDigitalSection />
        </main>

        {/* Quiet Institutional Footer with Author Attribution & Copyright */}
        <footer className="bg-[#1A1411] py-12 text-[#EAE0D3]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 border-b border-[#EAE0D3]/15 pb-8 md:flex-row md:items-center">
              <div>
                <p
                  className="font-latin text-lg font-bold tracking-[0.2em] text-[#F7F3ED]"
                  dir="ltr"
                >
                  {MANUAL_META.brand}
                </p>
                <p className="mt-1 text-sm text-[#EAE0D3]/80">
                  {MANUAL_META.documentTitle} · {MANUAL_META.versionLabel}
                </p>
                <p
                  className="mt-1 font-latin text-xs text-[#B99A68]"
                  dir="ltr"
                >
                  {MANUAL_META.businessUnits}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#EAE0D3]/75">
                <button
                  type="button"
                  onClick={() => handleNavigateSection('org-chart')}
                  className="transition-colors hover:text-[#B99A68]"
                >
                  الهيكل التنظيمي
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigateSection('authority')}
                  className="transition-colors hover:text-[#B99A68]"
                >
                  مصفوفة الصلاحيات
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigateSection('workflows')}
                  className="transition-colors hover:text-[#B99A68]"
                >
                  سير المبيعات
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigateSection('policies')}
                  className="transition-colors hover:text-[#B99A68]"
                >
                  القواعد العامة
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-[#EAE0D3]/80 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#F7F3ED]">
                  تم إعداد وتنفيذ هذه الخطة والدليل الإداري والتشغيلي بواسطة{' '}
                  <span className="text-[#B99A68]">هيثم عبد الحي</span>
                </p>
                <p className="text-xs text-[#EAE0D3]/65">
                  © 2026 جميع الحقوق محفوظة — هيثم عبد الحي · URUK Coffee &amp; Beverage Supply. يُمنع النسخ أو إعادة الاستخدام دون إذن مسبق.
                </p>
              </div>

              <a
                href="https://haithamabdalhay-cell.github.io/Bc/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-[#B99A68]/45 bg-[#2B211B] px-4 py-2 text-xs font-semibold text-[#F7F3ED] whitespace-nowrap transition-colors hover:border-[#B99A68] hover:bg-[#35251E] hover:text-[#B99A68] sm:self-auto"
              >
                <span>معلومات التواصل والملف الشخصي — هيثم عبد الحي</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#B99A68]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>

        <EmployeeModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onJumpToProfile={handleJumpToProfile}
        />

        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
