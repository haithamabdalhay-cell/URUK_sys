import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import {
  ACADEMY_OBJECTIVE,
  ACADEMY_PILLARS,
  ACADEMY_WORKFLOW,
  GENERATED_IMAGES,
} from '../data/urukManualData';
import { EditorialImage } from './EditorialImage';
import { SectionHeading } from './SectionHeading';

export function AcademySection() {
  const [openPillarId, setOpenPillarId] = useState<string | null>(null);
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const activeStep = ACADEMY_WORKFLOW[selectedStepIndex];

  return (
    <section
      id="academy"
      className="border-b border-[#35251E] bg-[#211A16] py-14 text-[#F7F3ED] lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <SectionHeading
                number="03"
                title="أكاديمية URUK للتدريب"
                description={ACADEMY_OBJECTIVE}
                dark
              />

              {/* Two Expandable Responsibility Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ACADEMY_PILLARS.map((pillar) => {
                  const isOpen = openPillarId === pillar.id;
                  return (
                    <div
                      key={pillar.id}
                      className="rounded-xl border border-[#EAE0D3]/15 bg-[#35251E]/80 p-5"
                    >
                      <p className="text-xs font-medium text-[#B99A68]">
                        {pillar.role}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-[#F7F3ED]">
                        {pillar.ownerName}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#EAE0D3]/80">
                        {pillar.summary}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenPillarId(isOpen ? null : pillar.id)
                        }
                        aria-expanded={isOpen}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B99A68] hover:text-[#F7F3ED]"
                      >
                        <span>
                          {isOpen ? 'إخفاء المهام' : `عرض المهام (${pillar.items.length})`}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <ul className="mt-3 space-y-1.5 border-t border-[#EAE0D3]/15 pt-3">
                          {pillar.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#EAE0D3]/90"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A68]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[240px] overflow-hidden rounded-2xl border border-[#EAE0D3]/15 bg-[#35251E]">
              <EditorialImage
                src={GENERATED_IMAGES.academy}
                alt="تدريب عملي على تحضير القهوة المختصة في أكاديمية URUK"
                fallbackTitle="أكاديمية URUK للتدريب"
                className="h-full w-full object-cover object-left"
              />
            </div>
          </div>
        </div>

        {/* Compact Interactive 10-Step Workflow (Works identically cleanly on Mobile & Desktop) */}
        <div className="mt-10 border-t border-[#EAE0D3]/15 pt-8">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-bold text-[#F7F3ED]">
              خطوات تنفيذ الدورة (10 خطوات)
            </h3>
            <p className="text-xs text-[#EAE0D3]/70">
              اضغط على أي خطوة لعرض التفاصيل
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {ACADEMY_WORKFLOW.map((item, idx) => {
              const isSelected = idx === selectedStepIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedStepIndex(idx)}
                  className={`rounded-xl border px-3.5 py-3 text-right transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B99A68] ${
                    isSelected
                      ? 'border-[#B99A68] bg-[#35251E] text-[#F7F3ED]'
                      : 'border-[#EAE0D3]/12 bg-[#2B211B]/70 text-[#EAE0D3]/80 hover:border-[#B99A68]/50 hover:text-[#F7F3ED]'
                  }`}
                >
                  <span
                    className={`text-[11px] font-bold tabular-nums ${
                      isSelected ? 'text-[#B99A68]' : 'text-[#EAE0D3]/50'
                    }`}
                  >
                    {item.step}
                  </span>
                  <p className="mt-1 text-xs font-semibold leading-snug sm:text-sm">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeStep.step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-4 rounded-xl border border-[#B99A68]/35 bg-[#35251E] p-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
              <div className="sm:col-span-4">
                <p className="text-xs text-[#B99A68] tabular-nums">
                  الخطوة {activeStep.step} من 10
                </p>
                <h4 className="mt-0.5 text-base font-bold text-[#F7F3ED]">
                  {activeStep.title}
                </h4>
              </div>
              <div className="sm:col-span-3">
                <p className="text-[11px] text-[#EAE0D3]/65">المسؤول</p>
                <p className="mt-0.5 text-sm font-semibold text-[#B99A68]">
                  {activeStep.owner}
                </p>
              </div>
              <div className="sm:col-span-5">
                <p className="text-[11px] text-[#EAE0D3]/65">التفاصيل</p>
                <p className="mt-0.5 text-sm leading-relaxed text-[#EAE0D3]">
                  {activeStep.detail}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
