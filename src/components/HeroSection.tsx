import { motion } from 'motion/react';
import { ArrowDownLeft } from 'lucide-react';
import {
  GENERATED_IMAGES,
  MANUAL_META,
  OVERVIEW_PILLARS,
} from '../data/urukManualData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

export function HeroSection({ onNavigateSection }: HeroSectionProps) {
  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-[#211A16] text-[#F7F3ED]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[#B99A68]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Concise Arabic Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#B99A68]">
                <span>{MANUAL_META.companyFull}</span>
                <span aria-hidden="true">·</span>
                <span>{MANUAL_META.versionLabel}</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-[1.3] text-[#F7F3ED] sm:text-4xl lg:text-[2.6rem]">
                {MANUAL_META.documentTitle}
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#EAE0D3]/85">
                ملخص واضح لهيكل الشركة، أدوار الفريق، الصلاحيات، المستودع، خطوات
                البيع، وأكاديمية{' '}
                <span className="font-semibold text-[#F7F3ED]" dir="ltr">
                  URUK
                </span>{' '}
                — اضغط على أي بطاقة لفتح تفاصيلها الكاملة.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateSection('org-chart')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#B99A68] px-5 py-2.5 text-sm font-semibold text-[#211A16] whitespace-nowrap transition-colors duration-150 hover:bg-[#c8ac7d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F3ED]"
                >
                  <span>الهيكل والفريق</span>
                  <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('authority')}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#EAE0D3]/25 px-5 py-2.5 text-sm font-medium text-[#F7F3ED] whitespace-nowrap transition-colors duration-150 hover:border-[#B99A68] hover:text-[#B99A68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
                >
                  جدول الصلاحيات
                </button>
              </div>
            </div>

            <p className="mt-8 border-t border-[#EAE0D3]/15 pt-4 text-xs text-[#EAE0D3]/70">
              {MANUAL_META.businessUnits}
            </p>
          </motion.div>

          {/* Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-2xl border border-[#EAE0D3]/15 bg-[#35251E] sm:min-h-[320px] lg:min-h-[360px]">
              <EditorialImage
                src={GENERATED_IMAGES.hero}
                alt="تحضير قهوة مختصة وحبوب بن محمصة لشركة URUK"
                fallbackTitle="URUK للقهوة وتوريد المشروبات"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211A16]/70 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>

        {/* Compact 4-Column Quick Jump Strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 border-t border-[#EAE0D3]/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {OVERVIEW_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onNavigateSection(pillar.targetSectionId)}
              className="group flex flex-col justify-between rounded-xl border border-[#EAE0D3]/12 bg-[#35251E]/60 p-4 text-right transition-colors duration-150 hover:border-[#B99A68]/60 hover:bg-[#35251E] focus-visible:outline-2 focus-visible:outline-[#B99A68]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#B99A68]">
                  <span className="font-semibold tabular-nums">{pillar.number}</span>
                  <ArrowDownLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
                </div>
                <h2 className="mt-2 text-base font-bold text-[#F7F3ED]">
                  {pillar.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#EAE0D3]/75">
                  {pillar.summary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
