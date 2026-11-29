import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  GraduationCap,
  Link2,
  Shield,
} from 'lucide-react';
import {
  EMPLOYEES,
  ORGANIZATIONAL_NOTE,
  type EmployeeProfile,
} from '../data/urukManualData';
import { SectionHeading } from './SectionHeading';

interface OrgChartSectionProps {
  onSelectEmployee: (employee: EmployeeProfile) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function OrgChartSection({
  onSelectEmployee,
  onNavigateSection,
}: OrgChartSectionProps) {
  const [noteOpen, setNoteOpen] = useState(false);

  const ceo = EMPLOYEES.find((e) => e.id === 'murtada')!;
  const zain = EMPLOYEES.find((e) => e.id === 'zain')!;
  const haitham = EMPLOYEES.find((e) => e.id === 'haitham')!;
  const mohammed = EMPLOYEES.find((e) => e.id === 'mohammed')!;
  const sajjad = EMPLOYEES.find((e) => e.id === 'sajjad')!;
  const baqer = EMPLOYEES.find((e) => e.id === 'baqer')!;

  return (
    <section
      id="org-chart"
      className="border-b border-[#EAE0D3] bg-[#F7F3ED] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          title="الهيكل التنظيمي والفريق"
          description="اضغط على أي اسم لفتح المهام والصلاحيات والقيود الكاملة."
        />

        <div className="space-y-6">
          {/* LEVEL 1: CEO */}
          <div className="flex flex-col items-center">
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.3 }}
              onClick={() => onSelectEmployee(ceo)}
              className="group w-full max-w-lg rounded-2xl border border-[#B99A68]/50 bg-[#211A16] p-5 text-right text-[#F7F3ED] shadow-sm transition-colors hover:border-[#B99A68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#B99A68]">
                    {ceo.roleTitle}
                  </p>
                  <h3 className="mt-1 text-xl font-bold">{ceo.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#EAE0D3]/80">
                    {ceo.summaryLine}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B99A68] whitespace-nowrap shrink-0">
                  <span>التفاصيل</span>
                  <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                </span>
              </div>
            </motion.button>
          </div>

          {/* Desktop Connector Lines */}
          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="mx-auto h-6 w-px bg-[#75513B]/45" />
            <div className="mx-auto grid grid-cols-12">
              <div className="col-start-3 col-end-11 h-px bg-[#75513B]/45" />
            </div>
            <div className="mx-auto grid grid-cols-12">
              <div className="col-span-4 flex justify-center">
                <div className="h-6 w-px bg-[#75513B]/45" />
              </div>
              <div className="col-span-4 flex justify-center">
                <div className="h-6 w-px bg-[#75513B]/45" />
              </div>
              <div className="col-span-4 flex justify-center">
                <div className="h-6 w-0.5 bg-[#B99A68]" />
              </div>
            </div>
          </div>

          {/* LEVEL 2 + DIRECT FINANCE + LEVEL 3 */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
            {/* Branch 1: Zain + Direct Team (Mohammed & Sajjad) */}
            <div className="flex flex-col lg:col-span-4">
              <button
                type="button"
                onClick={() => onSelectEmployee(zain)}
                className="group w-full rounded-2xl border border-[#75513B]/35 bg-[#35251E] p-5 text-right text-[#F7F3ED] transition-colors hover:border-[#B99A68] focus-visible:outline-2 focus-visible:outline-[#B99A68]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#B99A68]">
                      {zain.shortRole}
                    </p>
                    <h3 className="mt-1 text-lg font-bold">{zain.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#EAE0D3]/80">
                      {zain.summaryLine}
                    </p>
                  </div>
                  <ChevronLeft className="mt-1 h-4 w-4 shrink-0 text-[#B99A68] transition-transform group-hover:-translate-x-0.5" />
                </div>
                <p className="mt-3 flex items-center gap-1.5 border-t border-[#EAE0D3]/15 pt-2.5 text-[11px] text-[#EAE0D3]/75">
                  <ArrowUp className="h-3 w-3 text-[#B99A68]" />
                  <span>يتبع الرئيس التنفيذي مباشرة</span>
                </p>
              </button>

              {/* Connector down from Zain */}
              <div className="flex flex-col items-center py-2" aria-hidden="true">
                <div className="h-5 w-px bg-[#75513B]/45" />
                <div className="hidden h-px w-2/3 bg-[#75513B]/45 sm:block" />
              </div>

              {/* Operational Team under Zain ONLY */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {[mohammed, sajjad].map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => onSelectEmployee(member)}
                    className="group flex flex-col justify-between rounded-xl border border-[#EAE0D3] bg-white p-4 text-right transition-colors hover:border-[#75513B] focus-visible:outline-2 focus-visible:outline-[#75513B]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[11px] font-semibold text-[#75513B]">
                          {member.shortRole}
                        </p>
                        <ChevronLeft className="h-3.5 w-3.5 shrink-0 text-[#B99A68]" />
                      </div>
                      <h4 className="mt-1 text-base font-bold text-[#211A16]">
                        {member.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#292521]/75">
                        {member.summaryLine}
                      </p>
                    </div>
                    <p className="mt-3 border-t border-[#EAE0D3]/70 pt-2 text-[11px] text-[#75513B]">
                      يتبع زين
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Branch 2: Haitham */}
            <div className="flex flex-col lg:col-span-4">
              <button
                type="button"
                onClick={() => onSelectEmployee(haitham)}
                className="group w-full rounded-2xl border border-[#75513B]/35 bg-[#35251E] p-5 text-right text-[#F7F3ED] transition-colors hover:border-[#B99A68] focus-visible:outline-2 focus-visible:outline-[#B99A68]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#B99A68]">
                      {haitham.shortRole}
                    </p>
                    <h3 className="mt-1 text-lg font-bold">{haitham.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#EAE0D3]/80">
                      {haitham.summaryLine}
                    </p>
                  </div>
                  <ChevronLeft className="mt-1 h-4 w-4 shrink-0 text-[#B99A68] transition-transform group-hover:-translate-x-0.5" />
                </div>
                <p className="mt-3 flex items-center gap-1.5 border-t border-[#EAE0D3]/15 pt-2.5 text-[11px] text-[#EAE0D3]/75">
                  <ArrowUp className="h-3 w-3 text-[#B99A68]" />
                  <span>يتبع الرئيس التنفيذي مباشرة</span>
                </p>
              </button>
            </div>

            {/* Branch 3: Baqer (Direct to CEO ONLY) */}
            <div className="flex flex-col lg:col-span-4">
              <button
                type="button"
                onClick={() => onSelectEmployee(baqer)}
                className="group w-full rounded-2xl border border-[#B99A68] bg-[#2B211B] p-5 text-right text-[#F7F3ED] transition-colors hover:bg-[#211A16] focus-visible:outline-2 focus-visible:outline-[#B99A68]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#B99A68]">
                      <Shield className="h-3.5 w-3.5" />
                      <span>{baqer.roleTitle}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold">{baqer.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#EAE0D3]/80">
                      {baqer.summaryLine}
                    </p>
                  </div>
                  <ChevronLeft className="mt-1 h-4 w-4 shrink-0 text-[#B99A68] transition-transform group-hover:-translate-x-0.5" />
                </div>
                <div className="mt-3 space-y-1 border-t border-[#B99A68]/30 pt-2.5 text-[11px]">
                  <p className="flex items-center gap-1.5 font-semibold text-[#B99A68]">
                    <ArrowUp className="h-3 w-3 shrink-0" />
                    <span>يتبع الرئيس التنفيذي مباشرة (مستقل عن المدير العام)</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-[#EAE0D3]/75">
                    <Link2 className="h-3 w-3 shrink-0 text-[#B99A68]/80" />
                    <span>تنسيق تشغيلي مع زين وهيثم</span>
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* LEVEL 4: URUK ACADEMY (Compact Joint Bar) */}
          <div className="rounded-2xl border border-[#EAE0D3] bg-white p-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#B99A68]" />
                <div>
                  <h3 className="text-base font-bold text-[#211A16]">
                    أكاديمية URUK — إدارة مشتركة
                  </h3>
                  <p className="mt-0.5 text-xs text-[#75513B]">
                    زين مسؤول عن التدريب والمحتوى · هيثم مسؤول عن التسويق والتسجيل والشراكات
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigateSection('academy')}
                className="inline-flex items-center gap-1 self-start text-xs font-semibold text-[#75513B] hover:text-[#211A16] md:self-auto"
              >
                <span>عرض تفاصيل الأكاديمية</span>
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Collapsible Organizational Note */}
          <div className="rounded-xl border border-[#EAE0D3] bg-[#EAE0D3]/40">
            <button
              type="button"
              onClick={() => setNoteOpen((v) => !v)}
              aria-expanded={noteOpen}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-right text-xs font-semibold text-[#75513B] hover:text-[#211A16]"
            >
              <span>ملاحظة تنظيمية حول مسمى المدير العام</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  noteOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {noteOpen && (
              <p className="border-t border-[#EAE0D3] px-4 py-3 text-xs leading-relaxed text-[#292521]">
                {ORGANIZATIONAL_NOTE}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
