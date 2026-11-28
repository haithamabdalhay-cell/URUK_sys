import { motion } from 'motion/react';
import {
  ArrowUp,
  ChevronLeft,
  GraduationCap,
  Info,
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
  const ceo = EMPLOYEES.find((e) => e.id === 'murtada')!;
  const zain = EMPLOYEES.find((e) => e.id === 'zain')!;
  const haitham = EMPLOYEES.find((e) => e.id === 'haitham')!;
  const mohammed = EMPLOYEES.find((e) => e.id === 'mohammed')!;
  const sajjad = EMPLOYEES.find((e) => e.id === 'sajjad')!;
  const baqer = EMPLOYEES.find((e) => e.id === 'baqer')!;

  return (
    <section
      id="org-chart"
      className="border-b border-[#EAE0D3] bg-[#F7F3ED] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          kicker="الهيكل التنظيمي"
          title="الهيكل الإداري وخطوط التبعية المباشرة"
          description="مخطط هرمي تفاعلي يوضح مستويات القيادة والإدارة التنفيذية والفريق التشغيلي والاستقلالية المحاسبية. انقر على أي بطاقة لاستعراض الصلاحيات والقيود والتبعية الكاملة."
        />

        {/* Visual Legend (Quiet unboxed inline typography) */}
        <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#EAE0D3] pb-4 text-xs text-[#75513B]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#211A16]" aria-hidden="true" />
            <span>القيادة العليا (CEO)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#35251E]" aria-hidden="true" />
            <span>الإدارة التنفيذية</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-xs border border-[#75513B] bg-white" aria-hidden="true" />
            <span>فريق المبيعات والعمليات</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#B99A68]" aria-hidden="true" />
            <span>الإدارة المالية (تبعية مباشرة لـ CEO)</span>
          </span>
        </div>

        {/* Interactive Hierarchy Diagram */}
        <div className="space-y-8">
          {/* LEVEL 1: OWNER & EXECUTIVE LEADERSHIP */}
          <div className="flex flex-col items-center">
            <p className="mb-3 text-xs font-semibold text-[#75513B]">
              المستوى الأول · المالك والقيادة العليا
            </p>
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35 }}
              onClick={() => onSelectEmployee(ceo)}
              className="group w-full max-w-xl rounded-2xl border border-[#B99A68]/50 bg-[#211A16] p-6 text-right text-[#F7F3ED] shadow-md transition-all duration-150 hover:border-[#B99A68] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-latin text-xs font-semibold tracking-wider text-[#B99A68]" dir="ltr">
                    {ceo.englishTitle}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold text-[#F7F3ED]">
                    {ceo.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#EAE0D3]/85">
                    القيادة العليا والقرارات الاستراتيجية والاعتمادات المالية والتجارية النهائية
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B99A68] whitespace-nowrap shrink-0">
                  <span>التفاصيل</span>
                  <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#EAE0D3]/15 pt-3 text-xs text-[#EAE0D3]/75">
                <span>التقارير المباشرة إليه:</span>
                <span>زين (العمليات)</span>
                <span aria-hidden="true">·</span>
                <span>هيثم (التسويق والمبيعات)</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#B99A68]">باقر (المالية)</span>
              </div>
            </motion.button>
          </div>

          {/* Desktop Structural Connector Lines from CEO to 3 Direct Reports (Zain, Haitham, Baqer) */}
          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="mx-auto h-8 w-px bg-[#75513B]/45" />
            <div className="relative mx-auto grid max-w-6xl grid-cols-12">
              {/* Horizontal bridge spanning from col 2.5 to col 10.5 */}
              <div className="col-start-3 col-end-11 h-px bg-[#75513B]/45" />
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-12">
              <div className="col-span-4 flex justify-center">
                <div className="h-8 w-px bg-[#75513B]/45" />
              </div>
              <div className="col-span-4 flex justify-center">
                <div className="h-8 w-px bg-[#75513B]/45" />
              </div>
              <div className="col-span-4 flex justify-center">
                <div className="h-8 w-0.5 bg-[#B99A68]" />
              </div>
            </div>
          </div>

          {/* LEVEL 2 + INDEPENDENT DIRECT FINANCE LINE */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Branch A: ZAIN (General Manager) + His Direct Reports (Mohammed & Sajjad) */}
            <div className="flex flex-col lg:col-span-4">
              <p className="mb-2.5 text-xs font-semibold text-[#75513B]">
                المستوى الثاني · الإدارة التنفيذية
              </p>
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35 }}
                onClick={() => onSelectEmployee(zain)}
                className="group w-full rounded-2xl border border-[#75513B]/35 bg-[#35251E] p-5 text-right text-[#F7F3ED] shadow-sm transition-all duration-150 hover:border-[#B99A68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-latin text-xs font-medium text-[#B99A68]" dir="ltr">
                      {zain.englishTitle}
                    </p>
                    <h3 className="mt-1 text-xl font-bold">{zain.name}</h3>
                    <p className="mt-1 text-sm text-[#EAE0D3]/85">
                      {zain.arabicTitle}
                    </p>
                  </div>
                  <ChevronLeft className="mt-1 h-4 w-4 shrink-0 text-[#B99A68] transition-transform group-hover:-translate-x-0.5" />
                </div>
                <div className="mt-4 flex items-center gap-1.5 border-t border-[#EAE0D3]/15 pt-3 text-xs text-[#EAE0D3]/75">
                  <ArrowUp className="h-3.5 w-3.5 text-[#B99A68]" />
                  <span>يرفع تقاريره مباشرة إلى السيد مرتضى (CEO)</span>
                </div>
              </motion.button>

              {/* Connector down from Zain to Mohammed & Sajjad */}
              <div className="flex flex-col items-center py-2" aria-hidden="true">
                <div className="h-6 w-px bg-[#75513B]/45" />
                <div className="hidden h-px w-3/4 bg-[#75513B]/45 sm:block" />
              </div>

              {/* LEVEL 3: Operational Team under Zain ONLY */}
              <p className="mb-2.5 text-xs font-semibold text-[#75513B]">
                المستوى الثالث · فريق المبيعات والعمليات (يتبع زين)
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {[mohammed, sajjad].map((member) => (
                  <motion.button
                    key={member.id}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => onSelectEmployee(member)}
                    className="group flex flex-col justify-between rounded-xl border border-[#EAE0D3] bg-white p-4 text-right shadow-xs transition-all duration-150 hover:border-[#75513B] focus-visible:outline-2 focus-visible:outline-[#75513B]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-latin text-[11px] font-semibold text-[#75513B]" dir="ltr">
                          {member.shortEnglishTitle}
                        </p>
                        <ChevronLeft className="h-4 w-4 shrink-0 text-[#B99A68] transition-transform group-hover:-translate-x-0.5" />
                      </div>
                      <h4 className="mt-1 text-base font-bold text-[#211A16]">
                        {member.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#292521]/80">
                        {member.arabicTitle}
                      </p>
                    </div>
                    <p className="mt-3 border-t border-[#EAE0D3]/80 pt-2 text-[11px] font-medium text-[#75513B]">
                      التبعية: زين (General Manager)
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Branch B: HAITHAM (Marketing & Sales Manager) */}
            <div className="flex flex-col lg:col-span-4">
              <p className="mb-2.5 text-xs font-semibold text-[#75513B]">
                المستوى الثاني · الإدارة التنفيذية
              </p>
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                onClick={() => onSelectEmployee(haitham)}
                className="group w-full rounded-2xl border border-[#75513B]/35 bg-[#35251E] p-5 text-right text-[#F7F3ED] shadow-sm transition-all duration-150 hover:border-[#B99A68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-latin text-xs font-medium text-[#B99A68]" dir="ltr">
                      Marketing &amp; Sales Manager
                    </p>
                    <h3 className="mt-1 text-xl font-bold">{haitham.name}</h3>
                    <p className="mt-1 text-sm text-[#EAE0D3]/85">
                      {haitham.arabicTitle}
                    </p>
                  </div>
                  <ChevronLeft className="mt-1 h-4 w-4 shrink-0 text-[#B99A68] transition-transform group-hover:-translate-x-0.5" />
                </div>
                <div className="mt-4 flex items-center gap-1.5 border-t border-[#EAE0D3]/15 pt-3 text-xs text-[#EAE0D3]/75">
                  <ArrowUp className="h-3.5 w-3.5 text-[#B99A68]" />
                  <span>يرفع تقاريره مباشرة إلى السيد مرتضى (CEO)</span>
                </div>
              </motion.button>

              {/* Scope summary card for Marketing & Growth */}
              <div className="mt-4 rounded-xl border border-[#EAE0D3] bg-white p-4">
                <p className="text-xs font-semibold text-[#75513B]">
                  نطاق الإشراف التجاري والتسويقي
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#292521]/85">
                  يقود التسويق وتطوير الأعمال وبناء علاقات{' '}
                  <span className="font-latin font-medium" dir="ltr">
                    B2B
                  </span>
                  ، ويتابع أداء المبيعات بالتنسيق اليومي مع زين ومحمد، كما يتولى
                  تسويق وتطوير برامج أكاديمية URUK تجارياً.
                </p>
              </div>
            </div>

            {/* Branch C: BAQER (Accountant) — DIRECT TO CEO (NEVER UNDER ZAIN) */}
            <div className="flex flex-col lg:col-span-4">
              <p className="mb-2.5 text-xs font-semibold text-[#75513B]">
                الإدارة المالية المستقلة · تبعية مباشرة لـ CEO
              </p>
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: 0.1 }}
                onClick={() => onSelectEmployee(baqer)}
                className="group w-full rounded-2xl border border-[#B99A68] bg-[#2B211B] p-5 text-right text-[#F7F3ED] shadow-sm transition-all duration-150 hover:bg-[#211A16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B99A68]">
                      <Shield className="h-3.5 w-3.5" />
                      <span className="font-latin" dir="ltr">
                        {baqer.englishTitle}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold">{baqer.name}</h3>
                    <p className="mt-1 text-sm text-[#EAE0D3]/85">
                      {baqer.arabicTitle}
                    </p>
                  </div>
                  <ChevronLeft className="mt-1 h-4 w-4 shrink-0 text-[#B99A68] transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="mt-4 space-y-2 border-t border-[#B99A68]/30 pt-3 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-[#B99A68]">
                    <ArrowUp className="h-3.5 w-3.5 shrink-0" />
                    <span>تبعية إدارية ومالية مباشرة إلى السيد مرتضى (CEO)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#EAE0D3]/80">
                    <Link2 className="h-3.5 w-3.5 shrink-0 text-[#B99A68]/80" />
                    <span>تعاون وتنسيق تشغيلي مع زين وهيثم (خارج تبعية المدير العام)</span>
                  </div>
                </div>
              </motion.button>

              <div className="mt-4 rounded-xl border border-dashed border-[#B99A68]/70 bg-white/80 p-4">
                <p className="text-xs font-semibold text-[#211A16]">
                  استقلالية الرقابة المحاسبية
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#292521]/80">
                  يرفع باقر تقاريره المالية مباشرة إلى الرئيس التنفيذي ضماناً
                  للشفافية ومبدأ الفصل بين التنفيذ التشغيلي والمراجعة المالية.
                </p>
              </div>
            </div>
          </div>

          {/* LEVEL 4: URUK ACADEMY (Joint Business Unit) */}
          <div className="pt-2">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold text-[#75513B]">
                المستوى الرابع · وحدة الأعمال التدريبية (إدارة مشتركة بين زين وهيثم)
              </p>
              <button
                type="button"
                onClick={() => onNavigateSection('academy')}
                className="text-xs font-semibold text-[#75513B] underline-offset-4 hover:text-[#211A16] hover:underline"
              >
                الانتقال إلى قسم الأكاديمية
              </button>
            </div>
            <div className="rounded-2xl border border-[#EAE0D3] bg-white p-6 shadow-xs">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-[#75513B]">
                    <GraduationCap className="h-5 w-5 text-[#B99A68]" />
                    <span className="font-latin text-xs font-semibold tracking-wider" dir="ltr">
                      URUK ACADEMY
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-[#211A16]">
                    أكاديمية URUK للتدريب
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#292521]/80">
                    يدير زين وهيثم الأكاديمية بشكل تكاملي؛ كلٌّ ضمن نطاق تخصصه
                    التدريبي أو التجاري.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                  <button
                    type="button"
                    onClick={() => onSelectEmployee(zain)}
                    className="group rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4 text-right transition-colors hover:border-[#B99A68] hover:bg-[#F7F3ED]"
                  >
                    <p className="font-latin text-xs font-semibold text-[#75513B]" dir="ltr">
                      Academy Director &amp; Head Trainer
                    </p>
                    <p className="mt-1 text-base font-bold text-[#211A16]">
                      زين — إدارة التدريب والمحتوى
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#292521]/80">
                      المناهج التدريبية، التدريب العملي والنظري، تقييم الطلاب، وضبط جودة التعليم.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectEmployee(haitham)}
                    className="group rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4 text-right transition-colors hover:border-[#B99A68] hover:bg-[#F7F3ED]"
                  >
                    <p className="font-latin text-xs font-semibold text-[#75513B]" dir="ltr">
                      Academy Marketing &amp; Development
                    </p>
                    <p className="mt-1 text-base font-bold text-[#211A16]">
                      هيثم — التسويق والتطوير التجاري
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#292521]/80">
                      استراتيجية التسويق، الحملات الإعلانية، التسجيلات التجارية، وشراكات الكافيهات.
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Official Organizational Note */}
          <div className="rounded-xl border border-[#EAE0D3] bg-[#EAE0D3]/45 p-5">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#75513B]" />
              <p className="text-sm leading-relaxed text-[#292521]">
                {ORGANIZATIONAL_NOTE}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
