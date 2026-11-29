import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  UserCheck,
  CheckSquare,
  FileOutput,
  FastForward,
} from 'lucide-react';
import { SALES_WORKFLOW } from '../data/urukManualData';
import { SectionHeading } from './SectionHeading';

export function SalesWorkflowSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentStage = SALES_WORKFLOW[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev > 0 ? prev - 1 : SALES_WORKFLOW.length - 1
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev < SALES_WORKFLOW.length - 1 ? prev + 1 : 0
    );
  };

  return (
    <section
      id="workflows"
      className="border-b border-[#EAE0D3] bg-[#F7F3ED] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="06"
          title="خطوات البيع (12 مرحلة)"
          description="اضغط على أي مرحلة لعرض المسؤول والمطلوب والنتيجة المتوقعة."
        />

        {/* Compact 12-Stage Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {SALES_WORKFLOW.map((stage, idx) => {
            const isSelected = idx === selectedIndex;
            const isPassed = idx < selectedIndex;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-current={isSelected ? 'step' : undefined}
                className={`flex flex-col justify-between rounded-xl border p-3.5 text-right transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#75513B] ${
                  isSelected
                    ? 'border-[#211A16] bg-[#211A16] text-[#F7F3ED]'
                    : isPassed
                      ? 'border-[#B99A68]/60 bg-white text-[#211A16] hover:border-[#75513B]'
                      : 'border-[#EAE0D3] bg-white text-[#292521] hover:border-[#B99A68]'
                }`}
              >
                <span
                  className={`text-xs font-bold tabular-nums ${
                    isSelected ? 'text-[#B99A68]' : 'text-[#75513B]'
                  }`}
                >
                  {stage.step}
                </span>
                <p
                  className={`mt-1.5 text-sm font-bold leading-snug ${
                    isSelected ? 'text-[#F7F3ED]' : 'text-[#211A16]'
                  }`}
                >
                  {stage.title}
                </p>
                <p
                  className={`mt-1.5 truncate text-[11px] ${
                    isSelected ? 'text-[#B99A68]' : 'text-[#75513B]'
                  }`}
                >
                  {stage.owner}
                </p>
              </button>
            );
          })}
        </div>

        {/* Single Active Stage Detail Box */}
        <motion.div
          key={currentStage.step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="mt-5 rounded-2xl border border-[#EAE0D3] bg-white p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-[#EAE0D3] pb-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold text-[#75513B] tabular-nums">
                المرحلة {currentStage.step} من 12
              </p>
              <h3 className="mt-0.5 text-lg font-bold text-[#211A16] sm:text-xl">
                {currentStage.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#EAE0D3] bg-[#F7F3ED] px-3 py-1.5 text-xs font-semibold text-[#211A16] whitespace-nowrap transition-colors hover:border-[#B99A68] hover:bg-white"
              >
                <ArrowRight className="h-3.5 w-3.5" />
                <span>السابقة</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#211A16] px-3 py-1.5 text-xs font-semibold text-[#F7F3ED] whitespace-nowrap transition-colors hover:bg-[#35251E]"
              >
                <span>التالية</span>
                <ArrowLeft className="h-3.5 w-3.5 text-[#B99A68]" />
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#75513B]">
                <UserCheck className="h-4 w-4 text-[#B99A68]" />
                <span>المسؤول</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#211A16]">
                {currentStage.owner}
              </p>
            </div>

            <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#75513B]">
                <CheckSquare className="h-4 w-4 text-[#B99A68]" />
                <span>المطلوب تنفيذه</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#292521]">
                {currentStage.action}
              </p>
            </div>

            <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#75513B]">
                <FileOutput className="h-4 w-4 text-[#B99A68]" />
                <span>النتيجة</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#292521]">
                {currentStage.output}
              </p>
            </div>

            <div className="rounded-xl border border-[#EAE0D3] bg-[#F7F3ED]/60 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#75513B]">
                <FastForward className="h-4 w-4 text-[#B99A68]" />
                <span>الخطوة التالية</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#211A16]">
                {currentStage.nextStepLabel}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
