import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ChevronDown,
  FileText,
  GitBranch,
  ShieldCheck,
} from 'lucide-react';
import { EMPLOYEES, type EmployeeProfile } from '../data/urukManualData';
import { SectionHeading } from './SectionHeading';

interface EmployeeCardProps {
  employee: EmployeeProfile;
  defaultOpenGroups?: number[];
}

function EmployeeProfileCard({
  employee,
  defaultOpenGroups = [0],
}: EmployeeCardProps) {
  const [openIndices, setOpenIndices] = useState<number[]>(defaultOpenGroups);

  const toggleGroup = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const isExecutive = employee.tier === 'executive';
  const isFinance = employee.tier === 'finance';

  return (
    <article
      id={`profile-${employee.id}`}
      className={`overflow-hidden rounded-2xl border transition-colors ${
        isExecutive
          ? 'border-[#B99A68]/50 bg-[#211A16] text-[#F7F3ED]'
          : isFinance
            ? 'border-[#B99A68]/60 bg-white text-[#292521]'
            : 'border-[#EAE0D3] bg-white text-[#292521]'
      }`}
    >
      {/* Profile Header */}
      <div
        className={`border-b px-6 py-6 sm:px-8 ${
          isExecutive
            ? 'border-[#EAE0D3]/15'
            : isFinance
              ? 'border-[#EAE0D3] bg-[#2B211B] text-[#F7F3ED]'
              : 'border-[#EAE0D3] bg-[#F7F3ED]/60'
        }`}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div>
            <div
              className={`flex flex-wrap items-center gap-2 text-xs font-medium ${
                isExecutive || isFinance ? 'text-[#B99A68]' : 'text-[#75513B]'
              }`}
            >
              <span>{employee.department}</span>
              <span aria-hidden="true">·</span>
              <span className="font-latin" dir="ltr">
                {employee.englishTitle}
              </span>
            </div>
            <h3
              className={`mt-2 text-2xl font-bold ${
                isExecutive || isFinance ? 'text-[#F7F3ED]' : 'text-[#211A16]'
              }`}
            >
              {employee.name}
            </h3>
            <p
              className={`mt-1 text-sm ${
                isExecutive || isFinance
                  ? 'text-[#EAE0D3]/85'
                  : 'text-[#75513B]'
              }`}
            >
              {employee.arabicTitle}
            </p>
          </div>

          <div
            className={`max-w-sm rounded-xl border px-4 py-3 text-xs ${
              isExecutive || isFinance
                ? 'border-[#B99A68]/35 bg-white/5 text-[#EAE0D3]'
                : 'border-[#EAE0D3] bg-white text-[#292521]'
            }`}
          >
            <div
              className={`flex items-center gap-1.5 font-semibold ${
                isExecutive || isFinance ? 'text-[#B99A68]' : 'text-[#75513B]'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>التبعية الإدارية</span>
            </div>
            <p className="mt-1 font-medium leading-relaxed">
              {employee.reportsTo}
            </p>
            {employee.operationalCoordination && (
              <p
                className={`mt-1 text-[11px] leading-relaxed ${
                  isExecutive || isFinance
                    ? 'text-[#EAE0D3]/75'
                    : 'text-[#75513B]'
                }`}
              >
                {employee.operationalCoordination}
              </p>
            )}
          </div>
        </div>

        {/* Role Objective */}
        <p
          className={`mt-5 max-w-3xl text-sm leading-relaxed ${
            isExecutive || isFinance
              ? 'text-[#EAE0D3]/90'
              : 'text-[#292521]/85'
          }`}
        >
          <span
            className={`font-semibold ${
              isExecutive || isFinance ? 'text-[#B99A68]' : 'text-[#211A16]'
            }`}
          >
            الهدف الوظيفي:{' '}
          </span>
          {employee.objective}
        </p>
      </div>

      {/* Body: Expandable Responsibility Categories + Authorities + Restrictions */}
      <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
        {/* Responsibilities Column */}
        <div className="space-y-3 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between">
            <h4
              className={`text-sm font-bold ${
                isExecutive ? 'text-[#B99A68]' : 'text-[#211A16]'
              }`}
            >
              المسؤوليات والمهام المعتمدة
            </h4>
            {employee.responsibilityGroups.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setOpenIndices((prev) =>
                    prev.length === employee.responsibilityGroups.length
                      ? [0]
                      : employee.responsibilityGroups.map((_, i) => i)
                  )
                }
                className={`text-xs font-medium underline-offset-4 hover:underline ${
                  isExecutive ? 'text-[#EAE0D3]/80' : 'text-[#75513B]'
                }`}
              >
                {openIndices.length === employee.responsibilityGroups.length
                  ? 'طي الأقسام'
                  : 'توسيع الكل'}
              </button>
            )}
          </div>

          {employee.responsibilityGroups.map((group, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={group.title}
                className={`overflow-hidden rounded-xl border ${
                  isExecutive
                    ? 'border-[#EAE0D3]/15 bg-[#35251E]/60'
                    : 'border-[#EAE0D3] bg-[#F7F3ED]/45'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-right transition-colors hover:bg-black/[0.03]"
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        isExecutive ? 'text-[#F7F3ED]' : 'text-[#211A16]'
                      }`}
                    >
                      {group.title}
                    </span>
                    {group.latinTitle && (
                      <span
                        className={`font-latin text-xs ${
                          isExecutive ? 'text-[#B99A68]' : 'text-[#75513B]'
                        }`}
                        dir="ltr"
                      >
                        · {group.latinTitle}
                      </span>
                    )}
                    <span
                      className={`font-latin text-xs tabular-nums ${
                        isExecutive ? 'text-[#EAE0D3]/60' : 'text-[#75513B]/75'
                      }`}
                    >
                      ({group.items.length})
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    } ${isExecutive ? 'text-[#B99A68]' : 'text-[#75513B]'}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <ul
                        className={`grid grid-cols-1 gap-2.5 border-t px-4 py-4 sm:grid-cols-2 ${
                          isExecutive
                            ? 'border-[#EAE0D3]/10'
                            : 'border-[#EAE0D3]/80 bg-white/75'
                        }`}
                      >
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-sm leading-relaxed ${
                              isExecutive ? 'text-[#EAE0D3]' : 'text-[#292521]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A68]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Side Governance Column: Authorities, Restrictions & Reports Received */}
        <div className="space-y-4 lg:col-span-5">
          {/* Authorities */}
          <div
            className={`rounded-xl border p-5 ${
              isExecutive
                ? 'border-[#EAE0D3]/15 bg-[#35251E]/60'
                : 'border-[#EAE0D3] bg-[#F7F3ED]/60'
            }`}
          >
            <div
              className={`flex items-center gap-2 text-sm font-bold ${
                isExecutive ? 'text-[#B99A68]' : 'text-[#211A16]'
              }`}
            >
              <ShieldCheck className="h-4 w-4 text-[#B99A68]" />
              <span>الصلاحيات المخوّلة</span>
            </div>
            <ul className="mt-3 space-y-2">
              {employee.authorities.map((auth) => (
                <li
                  key={auth}
                  className={`flex items-start gap-2 text-sm leading-relaxed ${
                    isExecutive ? 'text-[#EAE0D3]' : 'text-[#292521]'
                  }`}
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
            <div className="rounded-xl border border-[#75513B]/35 bg-[#35251E] p-5 text-[#F7F3ED]">
              <div className="flex items-center gap-2 text-sm font-bold text-[#B99A68]">
                <AlertTriangle className="h-4 w-4" />
                <span>القيود والحدود الإدارية</span>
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
            <div className="rounded-xl border border-[#B99A68]/35 bg-[#35251E] p-5 text-[#F7F3ED]">
              <div className="flex items-center gap-2 text-sm font-bold text-[#B99A68]">
                <FileText className="h-4 w-4" />
                <span>التقارير المطلوبة والمرفوعة للرئيس التنفيذي</span>
              </div>
              <ul className="mt-3 space-y-2">
                {employee.reportsReceived.map((rep) => (
                  <li
                    key={rep}
                    className="flex items-start gap-2 text-sm leading-relaxed text-[#EAE0D3]"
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
      </div>
    </article>
  );
}

export function ManagementProfilesSection() {
  const leadership = EMPLOYEES.filter((e) => e.level <= 2);
  const operationalAndFinance = EMPLOYEES.filter((e) => e.level === 3);

  return (
    <>
      {/* Section 03: Executive Leadership & Management */}
      <section
        id="management"
        className="border-b border-[#EAE0D3] bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="03"
            kicker="الإدارة العليا والتنفيذية"
            title="ملفات القيادة والإدارة التنفيذية"
            description="تفصيل دقيق للأهداف الوظيفية، المسؤوليات المصنفة، الصلاحيات المخوّلة، والضوابط لكل من الرئيس التنفيذي والمدير العام ومدير التسويق والمبيعات."
          />

          <div className="space-y-8">
            {leadership.map((emp) => (
              <EmployeeProfileCard
                key={emp.id}
                employee={emp}
                defaultOpenGroups={[0]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 04: Operational Team & Finance Department */}
      <section
        id="departments"
        className="border-b border-[#EAE0D3] bg-[#F7F3ED] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="04"
            kicker="الأقسام التشغيلية والمالية"
            title="فريق المبيعات والعمليات والإدارة المالية"
            description="تحديد واضح لمهام تجهيز الطلبات وخدمة العملاء، التوصيل واللوجستيات، والرقابة المحاسبية والمالية المستقلة."
          />

          <div className="space-y-8">
            {operationalAndFinance.map((emp) => (
              <EmployeeProfileCard
                key={emp.id}
                employee={emp}
                defaultOpenGroups={[0]}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
