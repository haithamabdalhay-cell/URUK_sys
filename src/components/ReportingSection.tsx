import { useState } from 'react';
import { CalendarDays, CalendarRange, ChevronDown } from 'lucide-react';
import {
  MONTHLY_REVIEW_ITEMS,
  WEEKLY_REPORTS,
} from '../data/urukManualData';
import { SectionHeading } from './SectionHeading';

type ReportTab = 'weekly' | 'monthly';

export function ReportingSection() {
  const [activeTab, setActiveTab] = useState<ReportTab>('weekly');
  const [openMonthlyNum, setOpenMonthlyNum] = useState<string | null>('01');

  return (
    <section
      id="reports"
      className="border-b border-[#EAE0D3] bg-white py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            number="07"
            title="التقارير والاجتماعات"
            description="التقارير الأسبوعية التي ترفع للرئيس التنفيذي، ومحاور الاجتماع الشهري."
          />

          <div
            role="tablist"
            aria-label="نوع التقرير"
            className="mb-8 inline-flex items-center gap-1 self-start rounded-xl bg-[#F7F3ED] p-1 sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'weekly'}
              onClick={() => setActiveTab('weekly')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === 'weekly'
                  ? 'bg-[#211A16] text-[#F7F3ED]'
                  : 'text-[#75513B] hover:bg-white/80 hover:text-[#211A16]'
              }`}
            >
              <CalendarRange className="h-3.5 w-3.5 text-[#B99A68]" />
              <span>التقارير الأسبوعية</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'monthly'}
              onClick={() => setActiveTab('monthly')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === 'monthly'
                  ? 'bg-[#211A16] text-[#F7F3ED]'
                  : 'text-[#75513B] hover:bg-white/80 hover:text-[#211A16]'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5 text-[#B99A68]" />
              <span>المراجعة الشهرية</span>
            </button>
          </div>
        </div>

        {activeTab === 'weekly' ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {WEEKLY_REPORTS.map((block) => (
              <div
                key={block.owner}
                className="rounded-2xl border border-[#EAE0D3] bg-[#F7F3ED]/55 p-5"
              >
                <div className="border-b border-[#EAE0D3] pb-3">
                  <h3 className="text-base font-bold text-[#211A16]">
                    {block.owner}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#75513B]">{block.role}</p>
                </div>
                <ul className="mt-3.5 space-y-2">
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
        ) : (
          <div className="rounded-2xl border border-[#EAE0D3] bg-[#211A16] p-5 text-[#F7F3ED] sm:p-7">
            <p className="mb-4 text-xs text-[#EAE0D3]/75">
              تجتمع الإدارة شهرياً لمراجعة المحاور التالية — اضغط على أي محور لعرض مختصره:
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {MONTHLY_REVIEW_ITEMS.map((item) => {
                const isOpen = openMonthlyNum === item.number;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() =>
                      setOpenMonthlyNum(isOpen ? null : item.number)
                    }
                    aria-expanded={isOpen}
                    className={`rounded-xl border p-4 text-right transition-colors ${
                      isOpen
                        ? 'border-[#B99A68] bg-[#35251E]'
                        : 'border-[#EAE0D3]/12 bg-[#35251E]/60 hover:border-[#B99A68]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-bold text-[#B99A68] tabular-nums">
                          {item.number}
                        </span>
                        <h4 className="text-sm font-bold text-[#F7F3ED]">
                          {item.title}
                        </h4>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#B99A68] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                    {isOpen && (
                      <p className="mt-2 border-t border-[#EAE0D3]/15 pt-2 text-xs leading-relaxed text-[#EAE0D3]/85">
                        {item.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
