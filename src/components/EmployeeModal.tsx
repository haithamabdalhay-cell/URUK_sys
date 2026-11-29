import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ShieldCheck, AlertTriangle, GitBranch, FileText, ChevronDown } from 'lucide-react';
import { EMPLOYEES, type EmployeeProfile } from '../data/urukManualData';

interface EmployeeModalProps {
  employee: EmployeeProfile | null;
  onSelectEmployee: (employee: EmployeeProfile) => void;
  onClose: () => void;
}

export function EmployeeModal({
  employee,
  onSelectEmployee,
  onClose,
}: EmployeeModalProps) {
  const [openGroups, setOpenGroups] = useState<number[]>([0]);

  useEffect(() => {
    setOpenGroups([0]);
  }, [employee?.id]);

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

  const toggleGroup = (index: number) => {
    setOpenGroups((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <AnimatePresence>
      {employee && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="employee-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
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
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#EAE0D3] bg-white shadow-2xl"
          >
            {/* Quick Team Switcher Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-[#EAE0D3] bg-[#F7F3ED] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {EMPLOYEES.map((member) => {
                  const isCurrent = member.id === employee.id;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => onSelectEmployee(member)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        isCurrent
                          ? 'bg-[#211A16] text-[#F7F3ED]'
                          : 'text-[#75513B] hover:bg-[#EAE0D3]/70 hover:text-[#211A16]'
                      }`}
                    >
                      {member.name}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#EAE0D3] bg-white text-[#211A16] transition-colors hover:bg-[#EAE0D3]/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Role Header */}
            <div className="border-b border-[#EAE0D3] bg-[#211A16] px-6 py-5 text-[#F7F3ED]">
              <p className="text-xs font-medium text-[#B99A68]">
                {employee.department}
              </p>
              <h3 id="employee-modal-title" className="mt-1 text-2xl font-bold">
                {employee.name}
              </h3>
              <p className="mt-1 text-sm text-[#EAE0D3]/85">
                {employee.roleTitle}
              </p>
            </div>

            {/* Scrollable Complete Details */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Objective + Reporting */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4">
                  <p className="text-xs font-semibold text-[#75513B]">
                    الهدف من الدور
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#292521]">
                    {employee.objective}
                  </p>
                </div>

                <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#75513B]">
                    <GitBranch className="h-3.5 w-3.5 text-[#B99A68]" />
                    <span>التبعية الإدارية</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#211A16]">
                    {employee.reportsTo}
                  </p>
                  {employee.operationalCoordination && (
                    <p className="mt-1 text-xs leading-relaxed text-[#75513B]">
                      {employee.operationalCoordination}
                    </p>
                  )}
                </div>
              </div>

              {/* Responsibilities (Expandable if multiple groups) */}
              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#211A16]">
                    المسؤوليات والمهام
                  </h4>
                  {employee.responsibilityGroups.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenGroups((prev) =>
                          prev.length === employee.responsibilityGroups.length
                            ? [0]
                            : employee.responsibilityGroups.map((_, i) => i)
                        )
                      }
                      className="text-xs font-medium text-[#75513B] hover:text-[#211A16]"
                    >
                      {openGroups.length === employee.responsibilityGroups.length
                        ? 'طي الأقسام'
                        : 'فتح الكل'}
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  {employee.responsibilityGroups.map((group, idx) => {
                    const isOpen = openGroups.includes(idx);
                    return (
                      <div
                        key={group.title}
                        className="overflow-hidden rounded-xl border border-[#EAE0D3] bg-white"
                      >
                        <button
                          type="button"
                          onClick={() => toggleGroup(idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-3 bg-[#F7F3ED]/50 px-4 py-3 text-right transition-colors hover:bg-[#F7F3ED]"
                        >
                          <span className="text-sm font-semibold text-[#211A16]">
                            {group.title}{' '}
                            <span className="text-xs font-normal text-[#75513B] tabular-nums">
                              ({group.items.length})
                            </span>
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#75513B] transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <ul className="space-y-2 border-t border-[#EAE0D3]/80 px-4 py-3.5">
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
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Authorities */}
              <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/55 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#211A16]">
                  <ShieldCheck className="h-4 w-4 text-[#75513B]" />
                  <span>الصلاحيات</span>
                </div>
                <ul className="mt-2.5 space-y-1.5">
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
                    <span>ما لا يحق له منفرداً</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5">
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

              {/* Reports Received (CEO) */}
              {employee.reportsReceived && employee.reportsReceived.length > 0 && (
                <div className="rounded-xl border border-[#EAE0D3] bg-white p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#211A16]">
                    <FileText className="h-4 w-4 text-[#75513B]" />
                    <span>التقارير التي ترفع إليه</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5">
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
