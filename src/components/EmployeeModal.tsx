import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ShieldCheck, AlertTriangle, GitBranch, FileText, ArrowDownLeft } from 'lucide-react';
import type { EmployeeProfile } from '../data/urukManualData';

interface EmployeeModalProps {
  employee: EmployeeProfile | null;
  onClose: () => void;
  onJumpToProfile: (employeeId: string, sectionId: string) => void;
}

export function EmployeeModal({
  employee,
  onClose,
  onJumpToProfile,
}: EmployeeModalProps) {
  useEffect(() => {
    if (!employee) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [employee, onClose]);

  const tierHeaderStyles: Record<EmployeeProfile['tier'], string> = {
    executive: 'bg-[#211A16] text-[#F7F3ED]',
    management: 'bg-[#35251E] text-[#F7F3ED]',
    operations: 'bg-[#F7F3ED] text-[#211A16] border-b border-[#EAE0D3]',
    finance: 'bg-[#2B211B] text-[#F7F3ED]',
  };

  return (
    <AnimatePresence>
      {employee && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="employee-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#211A16]/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#EAE0D3] bg-white shadow-2xl"
          >
            {/* Header */}
            <div className={`px-6 py-5 sm:px-7 ${tierHeaderStyles[employee.tier]}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className={`text-xs font-medium ${
                      employee.tier === 'operations'
                        ? 'text-[#75513B]'
                        : 'text-[#B99A68]'
                    }`}
                  >
                    {employee.department}
                  </p>
                  <h3
                    id="employee-modal-title"
                    className="mt-1.5 text-2xl font-bold"
                  >
                    {employee.name}
                  </h3>
                  <p
                    className={`mt-1 font-latin text-sm font-medium ${
                      employee.tier === 'operations'
                        ? 'text-[#75513B]'
                        : 'text-[#EAE0D3]/85'
                    }`}
                    dir="ltr"
                  >
                    {employee.englishTitle}
                  </p>
                  <p
                    className={`mt-1 text-sm ${
                      employee.tier === 'operations'
                        ? 'text-[#292521]/80'
                        : 'text-[#EAE0D3]/80'
                    }`}
                  >
                    {employee.arabicTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="إغلاق بطاقة الموظف"
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    employee.tier === 'operations'
                      ? 'border border-[#EAE0D3] bg-white text-[#211A16] hover:bg-[#EAE0D3]/50'
                      : 'border border-[#EAE0D3]/20 bg-white/5 text-[#F7F3ED] hover:bg-white/15'
                  }`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Profile Details */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6 sm:px-7">
              {/* Objective & Reporting Line */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4">
                  <p className="text-xs font-semibold text-[#75513B]">
                    الهدف الوظيفي
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#292521]">
                    {employee.objective}
                  </p>
                </div>

                <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#75513B]">
                    <GitBranch className="h-3.5 w-3.5 text-[#B99A68]" />
                    <span>التبعية الإدارية والتنسيق</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#211A16]">
                    {employee.reportsTo}
                  </p>
                  {employee.operationalCoordination && (
                    <p className="mt-1.5 text-xs leading-relaxed text-[#75513B]">
                      {employee.operationalCoordination}
                    </p>
                  )}
                </div>
              </div>

              {/* Responsibilities */}
              <div>
                <h4 className="text-base font-bold text-[#211A16]">
                  المسؤوليات الرئيسية
                </h4>
                <div className="mt-3 space-y-4">
                  {employee.responsibilityGroups.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-xl border border-[#EAE0D3] bg-white p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EAE0D3]/70 pb-2.5">
                        <p className="text-sm font-semibold text-[#211A16]">
                          {group.title}
                        </p>
                        {group.latinTitle && (
                          <span
                            className="font-latin text-xs text-[#75513B]"
                            dir="ltr"
                          >
                            {group.latinTitle}
                          </span>
                        )}
                      </div>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm leading-relaxed text-[#292521]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A68]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Authorities */}
              <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#211A16]">
                  <ShieldCheck className="h-4 w-4 text-[#75513B]" />
                  <span>الصلاحيات المخوّلة</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {employee.authorities.map((auth) => (
                    <li
                      key={auth}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[#292521]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#75513B]"
                      />
                      <span>{auth}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Restrictions */}
              {employee.restrictions && employee.restrictions.length > 0 && (
                <div className="rounded-xl border border-[#75513B]/30 bg-[#35251E] p-4 text-[#F7F3ED]">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#B99A68]">
                    <AlertTriangle className="h-4 w-4" />
                    <span>القيود والضوابط الإدارية والمالية</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {employee.restrictions.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2 text-sm leading-relaxed text-[#EAE0D3]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A68]"
                        />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CEO Reports Received */}
              {employee.reportsReceived && employee.reportsReceived.length > 0 && (
                <div className="rounded-xl border border-[#EAE0D3] bg-white p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#211A16]">
                    <FileText className="h-4 w-4 text-[#75513B]" />
                    <span>التقارير المرفوعة إليه مباشرة</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {employee.reportsReceived.map((rep) => (
                      <li
                        key={rep}
                        className="flex items-start gap-2 text-sm text-[#292521]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A68]"
                        />
                        <span>{rep}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-[#EAE0D3] bg-[#F7F3ED]/70 px-6 py-4">
              <button
                type="button"
                onClick={() => {
                  const targetSection =
                    employee.level <= 2 ? 'management' : 'departments';
                  onClose();
                  onJumpToProfile(employee.id, targetSection);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#75513B] transition-colors hover:text-[#211A16]"
              >
                <span>عرض الملف الكامل في قسم الإدارة</span>
                <ArrowDownLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#211A16] px-4 py-2 text-sm font-medium text-[#F7F3ED] transition-colors hover:bg-[#35251E]"
              >
                إغلاق
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
