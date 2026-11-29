import { useState } from 'react';
import { ChevronDown, ShieldAlert } from 'lucide-react';
import {
  GENERATED_IMAGES,
  INVENTORY_PROCEDURES,
  INVENTORY_ROLES,
  MANDATORY_INVENTORY_RULES,
} from '../data/urukManualData';
import { EditorialImage } from './EditorialImage';
import { SectionHeading } from './SectionHeading';

export function InventorySection() {
  const [showProcedures, setShowProcedures] = useState(false);

  return (
    <section
      id="inventory"
      className="border-b border-[#EAE0D3] bg-[#F7F3ED] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <SectionHeading
              number="04"
              title="المستودع والمخزون"
              description="توزيع المسؤوليات والقواعد الإلزامية لضبط البضاعة ومطابقتها مع الحسابات."
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {INVENTORY_ROLES.map((role) => (
                <div
                  key={role.ownerName}
                  className="rounded-xl border border-[#EAE0D3] bg-white p-4"
                >
                  <p className="text-xs font-medium text-[#75513B]">
                    {role.roleLabel}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#211A16]">
                    {role.ownerName}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#292521]/80">
                    {role.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[220px] overflow-hidden rounded-2xl border border-[#EAE0D3] bg-white">
              <EditorialImage
                src={GENERATED_IMAGES.warehouse}
                alt="مستودع منظم لمنتجات القهوة والمشروبات في URUK"
                fallbackTitle="المستودع والمخزون — URUK"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 5 Mandatory Rules Upfront */}
        <div className="mt-8 rounded-2xl border border-[#B99A68]/40 bg-[#211A16] p-6 text-[#F7F3ED]">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-5 w-5 shrink-0 text-[#B99A68]" />
            <h3 className="text-base font-bold">قواعد المخزون الإلزامية</h3>
          </div>
          <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {MANDATORY_INVENTORY_RULES.map((rule, idx) => (
              <li
                key={rule}
                className="rounded-xl border border-[#EAE0D3]/12 bg-[#35251E]/80 p-3.5"
              >
                <span className="text-xs font-bold text-[#B99A68] tabular-nums">
                  0{idx + 1}
                </span>
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#F7F3ED]">
                  {rule}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Collapsible 9 Procedures Drawer */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#EAE0D3] bg-white">
          <button
            type="button"
            onClick={() => setShowProcedures((v) => !v)}
            aria-expanded={showProcedures}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right transition-colors hover:bg-[#F7F3ED]/60"
          >
            <div>
              <p className="text-sm font-bold text-[#211A16]">
                خطوات نظام المستودع والجرد (9 إجراءات)
              </p>
              <p className="mt-0.5 text-xs text-[#75513B]">
                اضغط لعرض خطوات التسجيل والترميز والصلاحية والجرد الأسبوعي والشهري
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[#75513B] transition-transform duration-200 ${
                showProcedures ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showProcedures && (
            <div className="grid grid-cols-1 gap-3 border-t border-[#EAE0D3] bg-[#F7F3ED]/40 p-5 sm:grid-cols-2 lg:grid-cols-3">
              {INVENTORY_PROCEDURES.map((proc) => (
                <div
                  key={proc.number}
                  className="rounded-xl border border-[#EAE0D3] bg-white p-4"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-bold text-[#B99A68] tabular-nums">
                      {proc.number}
                    </span>
                    <h4 className="text-sm font-bold text-[#211A16]">
                      {proc.title}
                    </h4>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#292521]/80">
                    {proc.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
