import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Crown,
  FileCheck2,
  Scale,
  Search,
  Wallet,
} from 'lucide-react';
import {
  AUTHORITY_MATRIX,
  FINANCIAL_GOVERNANCE_RULE,
  type ApprovalCategory,
  type AuthorityRow,
} from '../data/urukManualData';
import { SectionHeading } from './SectionHeading';

const FILTER_OPTIONS: { id: ApprovalCategory; label: string }[] = [
  { id: 'all', label: 'الكل (14)' },
  { id: 'ceo', label: 'الرئيس التنفيذي' },
  { id: 'delegated', label: 'ضمن الصلاحيات' },
  { id: 'budget', label: 'حسب الميزانية' },
  { id: 'finance', label: 'مالية ومراجعة' },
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
        row.approval.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeFilter, query]);

  return (
    <section
      id="authority"
      className="border-b border-[#EAE0D3] bg-white py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="05"
          title="مصفوفة الصلاحيات"
          description="مرجع سريع يحدد المسؤول عن تنفيذ كل قرار ومن يملك حق الموافقة عليه."
        />

        <div className="mb-5 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="تصفية الصلاحيات"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F7F3ED] p-1"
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
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-[#211A16] text-[#F7F3ED]'
                      : 'text-[#75513B] hover:bg-white/80 hover:text-[#211A16]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <label htmlFor="authority-search" className="sr-only">
              بحث في الصلاحيات
            </label>
            <Search
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#75513B]"
              aria-hidden="true"
            />
            <input
              id="authority-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن قرار أو اسم..."
              className="w-full rounded-lg border border-[#EAE0D3] bg-[#F7F3ED]/60 py-2 pr-9 pl-3 text-sm text-[#292521] placeholder:text-[#75513B]/65 focus:border-[#B99A68] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#EAE0D3] bg-white">
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-right">
              <thead>
                <tr className="border-b border-[#EAE0D3] bg-[#F7F3ED]">
                  <th className="px-5 py-3.5 text-xs font-bold text-[#75513B]">
                    القرار
                  </th>
                  <th className="px-5 py-3.5 text-xs font-bold text-[#75513B]">
                    المسؤول عن التنفيذ
                  </th>
                  <th className="px-5 py-3.5 text-xs font-bold text-[#75513B]">
                    جهة الموافقة
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE0D3]/80">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-5 py-8 text-center text-sm text-[#75513B]"
                    >
                      لا توجد نتائج مطابقة.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-[#F7F3ED]/50"
                    >
                      <td className="px-5 py-3.5 text-sm font-semibold text-[#211A16]">
                        {row.decision}
                      </td>
                      <td className="px-5 py-3.5 text-sm text-[#292521]">
                        {row.executor}
                      </td>
                      <td className="px-5 py-3.5">
                        <ApprovalIndicator row={row} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-[#EAE0D3] md:hidden">
            {filteredRows.length === 0 ? (
              <div className="p-6 text-center text-sm text-[#75513B]">
                لا توجد نتائج مطابقة.
              </div>
            ) : (
              filteredRows.map((row) => (
                <div key={row.id} className="space-y-2 p-4">
                  <p className="text-sm font-bold text-[#211A16]">
                    {row.decision}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[#75513B]">
                    <span>التنفيذ: {row.executor}</span>
                    <ApprovalIndicator row={row} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#B99A68]/45 bg-[#211A16] p-5 text-[#F7F3ED]">
          <div className="flex items-start gap-3">
            <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[#B99A68]" />
            <p className="text-sm leading-relaxed text-[#F7F3ED]">
              {FINANCIAL_GOVERNANCE_RULE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
