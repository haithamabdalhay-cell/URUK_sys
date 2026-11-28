import { ShieldAlert } from 'lucide-react';
import {
  GENERATED_IMAGES,
  INVENTORY_PROCEDURES,
  INVENTORY_ROLES,
  MANDATORY_INVENTORY_RULES,
} from '../data/urukManualData';
import { EditorialImage } from './EditorialImage';
import { SectionHeading } from './SectionHeading';

export function InventorySection() {
  return (
    <section
      id="inventory"
      className="border-b border-[#EAE0D3] bg-[#F7F3ED] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <SectionHeading
              number="06"
              kicker="إدارة المستودع والمخزون"
              title="نظام الرقابة المخزنية والمطابقة المالية"
              description="إطار منظم لتسجيل كل منتج، تتبع تواريخ الصلاحية وحركة الوارد والصادر، وتنفيذ الجرد الأسبوعي والشهري مع مطابقة مالية إلزامية."
            />

            {/* Three Clear Responsibility Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {INVENTORY_ROLES.map((role) => (
                <div
                  key={role.ownerName}
                  className="rounded-xl border border-[#EAE0D3] bg-white p-5"
                >
                  <p className="text-xs font-semibold text-[#75513B]">
                    {role.roleLabel}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#211A16]">
                    {role.ownerName}
                  </h3>
                  <p
                    className="mt-0.5 font-latin text-xs text-[#75513B]/80"
                    dir="ltr"
                  >
                    {role.englishTitle}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#292521]/85">
                    {role.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#EAE0D3] bg-white">
              <EditorialImage
                src={GENERATED_IMAGES.warehouse}
                alt="مستودع منظم لمنتجات القهوة والمشروبات وحاويات التخزين القياسية في URUK"
                fallbackTitle="إدارة المستودع والمخزون — URUK"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 9 Inventory Procedures Grid */}
        <div className="mt-12">
          <h3 className="mb-5 text-lg font-bold text-[#211A16]">
            إجراءات النظام المخزني المطلوبة (9 خطوات تشغيلية)
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INVENTORY_PROCEDURES.map((proc) => (
              <div
                key={proc.number}
                className="rounded-xl border border-[#EAE0D3] bg-white p-5 transition-colors hover:border-[#B99A68]"
              >
                <span className="font-latin text-xs font-bold text-[#B99A68] tabular-nums">
                  {proc.number}
                </span>
                <h4 className="mt-2 text-base font-bold text-[#211A16]">
                  {proc.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#292521]/80">
                  {proc.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Prominent Mandatory Inventory Rules */}
        <div className="mt-12 rounded-2xl border border-[#B99A68]/45 bg-[#211A16] p-6 text-[#F7F3ED] sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <ShieldAlert className="h-6 w-6 shrink-0 text-[#B99A68]" />
              <div>
                <p className="font-latin text-xs font-semibold tracking-wider text-[#B99A68]" dir="ltr">
                  MANDATORY INVENTORY RULES
                </p>
                <h3 className="mt-0.5 text-xl font-bold text-[#F7F3ED]">
                  القواعد الإلزامية لإدارة المخزون
                </h3>
              </div>
            </div>
            <p className="text-xs text-[#EAE0D3]/75">
              تُطبّق هذه القواعد دون استثناء على جميع الحركات المخزنية
            </p>
          </div>

          <ol className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
            {MANDATORY_INVENTORY_RULES.map((rule, idx) => (
              <li
                key={rule}
                className="rounded-xl border border-[#EAE0D3]/15 bg-[#35251E]/85 p-4"
              >
                <span className="font-latin text-xs font-bold text-[#B99A68] tabular-nums">
                  0{idx + 1}
                </span>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#F7F3ED]">
                  {rule}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
