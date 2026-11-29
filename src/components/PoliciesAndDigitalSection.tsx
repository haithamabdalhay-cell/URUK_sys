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
      className="border-b border-[#EAE0D3] bg-[#F7F3ED] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="08"
          title="القواعد العامة للعمل"
          description="عشر قواعد واضحة يلتزم بها الجميع داخل URUK."
        />

        <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {GENERAL_POLICIES.map((rule) => (
            <li
              key={rule.number}
              className="flex items-center gap-3.5 rounded-xl border border-[#EAE0D3] bg-white px-4 py-3.5 transition-colors hover:border-[#B99A68]"
            >
              <span className="text-sm font-bold text-[#B99A68] tabular-nums">
                {rule.number}
              </span>
              <p className="text-sm font-medium text-[#211A16]">{rule.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-2xl border border-[#EAE0D3] bg-white p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#75513B]" />
            <div>
              <p className="text-xs font-bold text-[#75513B]">الهدف النهائي</p>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#211A16] sm:text-base">
                {MANUAL_META.ultimateGoal}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
