import { useState } from 'react';
import { CalendarDays, CalendarRange } from 'lucide-react';
import {
  MONTHLY_REVIEW_ITEMS,
  WEEKLY_REPORTS,
  type ReportOwnerBlock,
} from '../data/urukManualData';
import { SectionHeading } from './SectionHeading';

type ReportTab = 'all' | 'weekly' | 'monthly';

function ReportGroupCards({
  blocks,
  columnsClass,
}: {
  blocks: ReportOwnerBlock[];
  columnsClass: string;
}) {
  return (
    <div className={`grid grid-cols-1 gap-4 ${columnsClass}`}>
      {blocks.map((block) => (
        <div
          key={block.owner}
          className="rounded-2xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-6"
        >
          <div className="border-b border-[#EAE0D3] pb-3.5">
            <h4 className="text-lg font-bold text-[#211A16]">{block.owner}</h4>
            <p className="mt-0.5 font-latin text-xs text-[#75513B]" dir="ltr">
              {block.englishRole}
            </p>
          </div>
          <ul className="mt-4 space-y-2.5">
            {block.items.map((item) => (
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
  );
}

export function ReportingSection() {
  const [activeTab, setActiveTab] = useState<ReportTab>('all');

  const tabs: { id: ReportTab; label: string }[] = [
    { id: 'all', label: 'جميع التقارير' },
    { id: 'weekly', label: 'التقارير الأسبوعية (3)' },
    { id: 'monthly', label: 'المراجعة الشهرية (9 محاور)' },
  ];

  return (
    <section
      id="reports"
      className="border-b border-[#EAE0D3] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="09"
          kicker="نظام التقارير والاجتماعات"
          title="منظومة التقارير الأسبوعية والمراجعة الشهرية"
          description="إيقاع إداري منضبط يضمن تدفق المعلومات الدقيقة من العمليات والمبيعات والمحاسبة إلى الإدارة العليا بملكية واضحة لكل تقرير."
        />

        {/* Cadence Switcher */}
        <div
          role="tablist"
          aria-label="تصفية مستوى التقارير"
          className="mb-10 inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F7F3ED] p-1.5"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[38px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#75513B] ${
                  isSelected
                    ? 'bg-[#211A16] text-[#F7F3ED]'
                    : 'text-[#75513B] hover:bg-white/70 hover:text-[#211A16]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-12">
          {/* Weekly Reports */}
          {(activeTab === 'all' || activeTab === 'weekly') && (
            <div>
              <div className="mb-5 flex items-center gap-2.5">
                <CalendarRange className="h-5 w-5 text-[#B99A68]" />
                <h3 className="text-xl font-bold text-[#211A16]">
                  أولاً: التقارير الأسبوعية
                </h3>
                <span className="text-xs text-[#75513B]">
                  · زين، هيثم، باقر (تُرفع إلى CEO)
                </span>
              </div>
              <ReportGroupCards
                blocks={WEEKLY_REPORTS}
                columnsClass="md:grid-cols-3"
              />
            </div>
          )}

          {/* Monthly Management Review */}
          {(activeTab === 'all' || activeTab === 'monthly') && (
            <div className="rounded-2xl border border-[#EAE0D3] bg-[#211A16] p-6 text-[#F7F3ED] sm:p-8">
              <div className="flex flex-col justify-between gap-3 border-b border-[#EAE0D3]/15 pb-6 md:flex-row md:items-end">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#B99A68]">
                    <CalendarDays className="h-4 w-4" />
                    <span>ثانياً: الاجتماع والمراجعة الإدارية الشهرية</span>
                  </div>
                  <h3 className="mt-1.5 text-2xl font-bold text-[#F7F3ED]">
                    محاور التقرير الشهري الشامل للإدارة
                  </h3>
                </div>
                <p className="max-w-md text-xs leading-relaxed text-[#EAE0D3]/75">
                  تجتمع الإدارة العليا والتنفيذية والمالية شهرياً لمراجعة المحاور
                  التسعة التالية استناداً إلى السجلات الفعلية المعتمدة.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {MONTHLY_REVIEW_ITEMS.map((item) => (
                  <div
                    key={item.number}
                    className="rounded-xl border border-[#EAE0D3]/12 bg-[#35251E]/80 p-5"
                  >
                    <span className="font-latin text-xs font-bold text-[#B99A68] tabular-nums">
                      {item.number}
                    </span>
                    <h4 className="mt-2 text-base font-bold text-[#F7F3ED]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EAE0D3]/80">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
