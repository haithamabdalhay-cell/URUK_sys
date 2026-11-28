import { Compass } from 'lucide-react';
import {
  GENERAL_POLICIES,
  MANUAL_META,
} from '../data/urukManualData';
import { SectionHeading } from './SectionHeading';

export function PoliciesAndDigitalSection() {
  return (
    <section
      id="policies"
      className="border-b border-[#EAE0D3] bg-[#F7F3ED] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="10"
          kicker="القواعد الإدارية العامة"
          title="المبادئ العشرة للانضباط والعمل المؤسسي"
          description="قواعد ملزمة لجميع أفراد فريق URUK لضمان الجودة، حفظ سرية المعلومات، احترام التسلسل الإداري، وتحقيق رضا العملاء."
        />

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {GENERAL_POLICIES.map((rule) => (
            <li
              key={rule.number}
              className="flex flex-col justify-between rounded-2xl border border-[#EAE0D3] bg-white p-5 transition-colors hover:border-[#B99A68]"
            >
              <span className="font-latin text-lg font-bold text-[#B99A68] tabular-nums">
                {rule.number}
              </span>
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#211A16]">
                {rule.text}
              </p>
            </li>
          ))}
        </ol>

        {/* Ultimate Institutional Goal */}
        <div className="mt-12 rounded-2xl border border-[#EAE0D3] bg-white p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <Compass className="mt-1 h-6 w-6 shrink-0 text-[#75513B]" />
            <div>
              <p className="text-xs font-bold text-[#75513B]">
                الهدف النهائي للدليل الإداري والتشغيلي
              </p>
              <p className="mt-2 max-w-4xl text-base font-semibold leading-loose text-[#211A16] sm:text-lg">
                {MANUAL_META.ultimateGoal}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
