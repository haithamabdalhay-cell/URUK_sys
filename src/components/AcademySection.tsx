import { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import {
  ACADEMY_OBJECTIVE,
  ACADEMY_PILLARS,
  ACADEMY_WORKFLOW,
  GENERATED_IMAGES,
} from '../data/urukManualData';
import { EditorialImage } from './EditorialImage';
import { SectionHeading } from './SectionHeading';

export function AcademySection() {
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const activeStep = ACADEMY_WORKFLOW[selectedStepIndex];

  return (
    <section
      id="academy"
      className="border-b border-[#35251E] bg-[#211A16] py-16 text-[#F7F3ED] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Header & Mission */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <SectionHeading
                number="05"
                kicker="وحدة أعمال مستقلة · URUK Academy"
                title="أكاديمية URUK للتدريب والتأهيل"
                description={ACADEMY_OBJECTIVE}
                dark
              />

              {/* Two Responsibility Pillars */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {ACADEMY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-[#EAE0D3]/15 bg-[#35251E]/85 p-6"
                  >
                    <p
                      className="font-latin text-xs font-medium text-[#B99A68]"
                      dir="ltr"
                    >
                      {pillar.englishRole}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-[#F7F3ED]">
                      {pillar.ownerName} — {pillar.arabicRole}
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {pillar.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm leading-relaxed text-[#EAE0D3]/85"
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
            </div>
          </div>

          {/* Editorial Academy Photography */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#EAE0D3]/15 bg-[#35251E]">
              <EditorialImage
                src={GENERATED_IMAGES.academy}
                alt="تدريب عملي على تحضير القهوة المختصة وتذوق البن في أكاديمية URUK"
                fallbackTitle="URUK Academy — التدريب العملي"
                className="h-full w-full object-cover object-left"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211A16]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-[#B99A68]">
                  <GraduationCap className="h-4 w-4" />
                  <span>التأهيل المهني للباريستا وفرق الكافيهات</span>
                </div>
                <p className="mt-1.5 text-sm text-[#EAE0D3]">
                  تكامل بين الجودة التدريبية العملية بقيادة زين والنمو التجاري
                  والشراكات بقيادة هيثم.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 10-Stage Academy Workflow — Horizontal interactive timeline on Desktop, Vertical on Mobile */}
        <div className="mt-14 border-t border-[#EAE0D3]/15 pt-12">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[#B99A68]">
                آلية تنفيذ الدورات التدريبية
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#F7F3ED]">
                المسار التشغيلي لأكاديمية URUK (10 مراحل متصلة)
              </h3>
            </div>
            <p className="text-xs text-[#EAE0D3]/70">
              اختر أي مرحلة لاستعراض المسؤول والتفاصيل
            </p>
          </div>

          {/* Desktop Horizontal Connected Stepper */}
          <div className="hidden lg:block">
            <div className="relative grid grid-cols-5 gap-3">
              {ACADEMY_WORKFLOW.map((item, idx) => {
                const isSelected = idx === selectedStepIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setSelectedStepIndex(idx)}
                    className={`group flex flex-col items-start rounded-xl border p-4 text-right transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#B99A68] ${
                      isSelected
                        ? 'border-[#B99A68] bg-[#35251E] text-[#F7F3ED]'
                        : 'border-[#EAE0D3]/12 bg-[#2B211B]/70 text-[#EAE0D3]/80 hover:border-[#B99A68]/50 hover:text-[#F7F3ED]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`font-latin text-xs font-bold tabular-nums ${
                          isSelected ? 'text-[#B99A68]' : 'text-[#EAE0D3]/50'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span
                        className="font-latin text-[10px] text-[#EAE0D3]/50"
                        dir="ltr"
                      >
                        {item.latinTitle}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold leading-snug">
                      {item.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Stage Detail Panel */}
            <motion.div
              key={activeStep.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-5 rounded-2xl border border-[#B99A68]/40 bg-[#35251E] p-6"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4">
                  <p className="font-latin text-xs font-semibold text-[#B99A68]" dir="ltr">
                    STAGE {activeStep.step} · {activeStep.latinTitle}
                  </p>
                  <h4 className="mt-1 text-lg font-bold text-[#F7F3ED]">
                    {activeStep.title}
                  </h4>
                </div>
                <div className="md:col-span-3">
                  <p className="text-xs text-[#EAE0D3]/65">المسؤول عن التنفيذ</p>
                  <p className="mt-1 text-sm font-semibold text-[#B99A68]">
                    {activeStep.owner}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <p className="text-xs text-[#EAE0D3]/65">تفاصيل المرحلة</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#EAE0D3]">
                    {activeStep.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mobile & Tablet Vertical Connected Timeline */}
          <ol className="relative space-y-4 border-r border-[#B99A68]/35 pr-6 lg:hidden">
            {ACADEMY_WORKFLOW.map((item) => (
              <li key={item.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -right-[31px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#B99A68] bg-[#211A16] font-latin text-[10px] font-bold text-[#B99A68] tabular-nums"
                >
                  {item.step}
                </span>
                <div className="rounded-xl border border-[#EAE0D3]/15 bg-[#35251E]/80 p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#F7F3ED]">
                      {item.title}
                    </h4>
                    <span className="text-xs font-medium text-[#B99A68]">
                      {item.owner}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EAE0D3]/80">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
