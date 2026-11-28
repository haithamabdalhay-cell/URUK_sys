import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Crown,
  Scale,
  Search,
  Wallet,
  FileCheck2,
} from 'lucide-react';
import {
  AUTHORITY_MATRIX,
  FINANCIAL_GOVERNANCE_RULE,
  type ApprovalCategory,
  type AuthorityRow,
} from '../data/urukManualData';
import { SectionHeading } from './SectionHeading';

const FILTER_OPTIONS: { id: ApprovalCategory; label: string }[] = [
  { id: 'all', label: 'جميع القرارات (14)' },
  { id: 'ceo', label: 'موافقة CEO' },
  { id: 'delegated', label: 'ضمن الصلاحيات والخطة' },
  { id: 'budget', label: 'وفق الميزانية المعتمدة' },
  { id: 'finance', label: 'موافقة / مراجعة مالية' },
];

function ApprovalIndicator({ row }: { row: AuthorityRow }) {
  switch (row.category) {
    case 'ceo':
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#211A16]">
          <Crown className="h-4 w-4 shrink-0 text-[#B99A68]" aria-hidden="true" />
          <span>{row.approval}</span>
        </span>
      );
    case 'delegated':
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2E5B45]">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{row.approval}</span>
        </span>
      );
    case 'budget':
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#75513B]">
          <Wallet className="h-4 w-4 shrink-0 text-[#B99A68]" aria-hidden="true" />
          <span>{row.approval}</span>
        </span>
      );
    case 'finance':
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E3B2B]">
          <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{row.approval}</span>
        </span>
      );
  }
}

export function AuthorityMatrixSection() {
  const [activeFilter, setActiveFilter] = useState<ApprovalCategory>('all');
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUTHORITY_MATRIX.filter((row) => {
      const matchesCategory =
        activeFilter === 'all' || row.category === activeFilter;
      const matchesQuery =
        !q ||
        row.decision.toLowerCase().includes(q) ||
        row.executor.toLowerCase().includes(q) ||
        row.approval.toLowerCase().includes(q) ||
        row.statusLabel.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeFilter, query]);

  return (
    <section
      id="authority"
      className="border-b border-[#EAE0D3] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="07"
          kicker="نظام القرارات والاعتمادات"
          title="مصفوفة الصلاحيات الإدارية والمالية"
          description="مرجع حاسم يحدد الجهة المسؤولة عن تنفيذ كل قرار والجهة المخوّلة بالموافقة عليه لضمان الانضباط المؤسسي ومنع تضارب الصلاحيات."
        />

        {/* Controls Bar: Interactive Filter Tabs + Search */}
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="تصفية القرارات حسب نوع الموافقة"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F7F3ED] p-1.5"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(opt.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#75513B] ${
                    isSelected
                      ? 'bg-[#211A16] text-[#F7F3ED] shadow-xs'
                      : 'text-[#75513B] hover:bg-white/70 hover:text-[#211A16]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="authority-search" className="sr-only">
              بحث في مصفوفة الصلاحيات
            </label>
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#75513B]"
              aria-hidden="true"
            />
            <input
              id="authority-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن قرار أو مسؤول..."
              className="w-full rounded-lg border border-[#EAE0D3] bg-[#F7F3ED]/60 py-2.5 pr-10 pl-3.5 text-sm text-[#292521] placeholder:text-[#75513B]/65 focus:border-[#B99A68] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Clean 3-Column Table (Desktop) & Cards (Mobile) */}
        <div className="overflow-hidden rounded-2xl border border-[#EAE0D3] bg-white">
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-right">
              <thead>
                <tr className="border-b border-[#EAE0D3] bg-[#F7F3ED]">
                  <th className="px-6 py-4 text-xs font-bold text-[#75513B]">
                    القرار
                  </th>
                  <th className="px-6 py-4 text-xs font-bold text-[#75513B]">
                    المسؤول عن التنفيذ
                  </th>
                  <th className="px-6 py-4 text-xs font-bold text-[#75513B]">
                    جهة الموافقة والاعتماد
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE0D3]/80">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-6 py-10 text-center text-sm text-[#75513B]"
                    >
                      لا توجد قرارات مطابقة لخيارات البحث الحالية.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-[#F7F3ED]/50"
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-[#211A16]">
                        {row.decision}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#292521]">
                        {row.executor}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-0.5">
                          <ApprovalIndicator row={row} />
                          <span className="text-xs text-[#75513B]/80">
                            {row.statusLabel}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Rows */}
          <div className="divide-y divide-[#EAE0D3] md:hidden">
            {filteredRows.length === 0 ? (
              <div className="p-6 text-center text-sm text-[#75513B]">
                لا توجد قرارات مطابقة لخيارات البحث الحالية.
              </div>
            ) : (
              filteredRows.map((row) => (
                <div key={row.id} className="space-y-2.5 p-4">
                  <p className="text-base font-bold text-[#211A16]">
                    {row.decision}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[#75513B]">
                    <span>المسؤول عن التنفيذ</span>
                    <span className="font-semibold text-[#292521]">
                      {row.executor}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#EAE0D3]/60 pt-2.5">
                    <span className="text-xs text-[#75513B]">الموافقة</span>
                    <ApprovalIndicator row={row} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Fundamental Financial Rule Callout */}
        <div className="mt-8 rounded-2xl border border-[#B99A68]/50 bg-[#211A16] p-6 text-[#F7F3ED] sm:p-7">
          <div className="flex items-start gap-4">
            <Scale className="mt-0.5 h-6 w-6 shrink-0 text-[#B99A68]" />
            <div>
              <p className="text-xs font-semibold text-[#B99A68]">
                مبدأ الفصل بين الصلاحيات والرقابة المالية
              </p>
              <p className="mt-2 max-w-4xl text-base font-medium leading-relaxed text-[#F7F3ED]">
                {FINANCIAL_GOVERNANCE_RULE}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
