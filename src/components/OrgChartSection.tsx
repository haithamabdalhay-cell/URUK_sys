import { motion } from 'motion/react';
import {
  ArrowUp,
  ChevronLeft,
  GraduationCap,
  Link2,
  MoveHorizontal,
  Shield,
} from 'lucide-react';
import {
  EMPLOYEES,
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
          description="اضغط على أي بطاقة لفتح المهام والصلاحيات والقيود الكاملة."
        />

        {/* Mobile horizontal scroll hint (visible only on screens narrower than lg) */}
        <div className="mb-3 flex items-center gap-2 text-xs text-[#75513B] lg:hidden">
          <MoveHorizontal className="h-4 w-4 shrink-0 text-[#B99A68]" aria-hidden="true" />
          <span>اسحب المخطط يميناً ويساراً لعرض الهيكل الكامل كما في الحاسوب</span>
        </div>

        {/* Preserves the exact PC 3-branch tree hierarchy on Mobile & Desktop */}
        <div className="-mx-4 overflow-x-auto px-4 pb-3 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
          <div className="min-w-[780px] lg:min-w-0">
            {/* LEVEL 1: CEO (Centered Apex) */}
            <div className="flex justify-center">
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3 }}
                onClick={() => onSelectEmployee(ceo)}
                className="group w-full max-w-md rounded-2xl border border-[#B99A68]/55 bg-[#211A16] p-5 text-right text-[#F7F3ED] shadow-sm transition-colors hover:border-[#B99A68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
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

            {/* Precision Vector Connector Tree (Always visible on Mobile & PC)
                In RTL grid-cols-3: Right col center = 500, Middle col center = 300, Left col center = 100 */}
            <div className="w-full" aria-hidden="true">
              <svg
                viewBox="0 0 600 48"
                preserveAspectRatio="none"
                className="block h-12 w-full"
              >
                {/* Vertical trunk from CEO down to center (Haitham) */}
                <line
                  x1="300"
                  y1="0"
                  x2="300"
                  y2="48"
                  stroke="#75513B"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                {/* Horizontal bridge to Right branch (Zain) */}
                <line
                  x1="300"
                  y1="24"
                  x2="500"
                  y2="24"
                  stroke="#75513B"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                {/* Drop to Right branch (Zain) */}
                <line
                  x1="500"
                  y1="24"
                  x2="500"
                  y2="48"
                  stroke="#75513B"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                {/* Gold independent governance bridge & drop to Left branch (Baqer) */}
                <line
                  x1="300"
                  y1="24"
                  x2="100"
                  y2="24"
                  stroke="#B99A68"
                  strokeWidth="2"
                />
                <line
                  x1="100"
                  y1="24"
                  x2="100"
                  y2="48"
                  stroke="#B99A68"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* LEVEL 2 + DIRECT FINANCE + LEVEL 3 (Exact 3-Column Tree on Mobile & PC) */}
            <div className="grid grid-cols-3 items-start gap-4 lg:gap-5">
              {/* Column 1 (Right in RTL): Zain + Direct Team (Mohammed & Sajjad) */}
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectEmployee(zain)}
                  className="group w-full rounded-2xl border border-[#75513B]/35 bg-[#35251E] p-4 text-right text-[#F7F3ED] transition-colors hover:border-[#B99A68] focus-visible:outline-2 focus-visible:outline-[#B99A68] lg:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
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
                    <ArrowUp className="h-3 w-3 shrink-0 text-[#B99A68]" />
                    <span>يتبع الرئيس التنفيذي مباشرة</span>
                  </p>
                </button>

                {/* Connector Split from Zain to Mohammed & Sajjad */}
                <div className="w-full" aria-hidden="true">
                  <svg
                    viewBox="0 0 200 32"
                    preserveAspectRatio="none"
                    className="block h-8 w-full"
                  >
                    <line
                      x1="100"
                      y1="0"
                      x2="100"
                      y2="16"
                      stroke="#75513B"
                      strokeOpacity="0.5"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="50"
                      y1="16"
                      x2="150"
                      y2="16"
                      stroke="#75513B"
                      strokeOpacity="0.5"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="50"
                      y1="16"
                      x2="50"
                      y2="32"
                      stroke="#75513B"
                      strokeOpacity="0.5"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="150"
                      y1="16"
                      x2="150"
                      y2="32"
                      stroke="#75513B"
                      strokeOpacity="0.5"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Operational Team under Zain ONLY */}
                <div className="grid grid-cols-2 gap-2.5">
                  {[mohammed, sajjad].map((member) => (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => onSelectEmployee(member)}
                      className="group flex flex-col justify-between rounded-xl border border-[#EAE0D3] bg-white p-3.5 text-right transition-colors hover:border-[#75513B] focus-visible:outline-2 focus-visible:outline-[#75513B]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <p className="text-[11px] font-semibold text-[#75513B]">
                            {member.shortRole}
                          </p>
                          <ChevronLeft className="h-3.5 w-3.5 shrink-0 text-[#B99A68]" />
                        </div>
                        <h4 className="mt-1 text-sm font-bold text-[#211A16] lg:text-base">
                          {member.name}
                        </h4>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#292521]/75">
                          {member.summaryLine}
                        </p>
                      </div>
                      <p className="mt-2.5 border-t border-[#EAE0D3]/70 pt-2 text-[10px] font-medium text-[#75513B]">
                        يتبع زين
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Column 2 (Center): Haitham — Straight line directly beneath Sayyid Murtada */}
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectEmployee(haitham)}
                  className="group w-full rounded-2xl border border-[#75513B]/35 bg-[#35251E] p-4 text-right text-[#F7F3ED] transition-colors hover:border-[#B99A68] focus-visible:outline-2 focus-visible:outline-[#B99A68] lg:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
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
                  <p className="mt-3 flex items-center gap-1.5 border-t border-[#EAE0D3]/15 pt-2.5 text-[11px] font-medium text-[#B99A68]">
                    <ArrowUp className="h-3 w-3 shrink-0" />
                    <span>يتبع السيد مرتضى مباشرة فقط</span>
                  </p>
                </button>
              </div>

              {/* Column 3 (Left in RTL): Baqer — Independent Direct Finance to CEO */}
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectEmployee(baqer)}
                  className="group w-full rounded-2xl border border-[#B99A68] bg-[#2B211B] p-4 text-right text-[#F7F3ED] transition-colors hover:bg-[#211A16] focus-visible:outline-2 focus-visible:outline-[#B99A68] lg:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#B99A68]">
                        <Shield className="h-3.5 w-3.5 shrink-0" />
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
                      <span>يتبع الرئيس التنفيذي مباشرة</span>
                    </p>
                    <p className="flex items-center gap-1.5 text-[#EAE0D3]/75">
                      <Link2 className="h-3 w-3 shrink-0 text-[#B99A68]/80" />
                      <span>تنسيق تشغيلي مع زين وهيثم</span>
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* LEVEL 4: URUK ACADEMY (Joint Bar) */}
            <div className="mt-5 rounded-2xl border border-[#EAE0D3] bg-white p-5">
              <div className="flex items-center justify-between gap-4">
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
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#75513B] whitespace-nowrap shrink-0 hover:text-[#211A16]"
                >
                  <span>عرض تفاصيل الأكاديمية</span>
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
