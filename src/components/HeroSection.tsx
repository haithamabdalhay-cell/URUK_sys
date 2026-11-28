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
      {/* Subtle static ambient warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#B99A68]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Main 2-column balanced Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#B99A68]">
                <span className="font-latin" dir="ltr">
                  {MANUAL_META.companyFull}
                </span>
                <span aria-hidden="true">·</span>
                <span>{MANUAL_META.versionLabel}</span>
              </div>

              <div className="mt-6">
                <p
                  className="font-latin text-sm font-semibold tracking-[0.28em] text-[#EAE0D3]/80"
                  dir="ltr"
                >
                  URUK
                </p>
                <h1 className="mt-2 text-3xl font-bold leading-[1.28] tracking-tight text-[#F7F3ED] sm:text-4xl lg:text-[2.85rem]">
                  {MANUAL_META.documentTitle}
                </h1>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EAE0D3]/85 sm:text-lg">
                المرجع المؤسسي الموحد للهيكل التنظيمي، صلاحيات الإدارة، سير عمليات
                المبيعات والمستودع، منظومة التقارير، ووحدة{' '}
                <span className="font-latin text-[#F7F3ED]" dir="ltr">
                  URUK Academy
                </span>{' '}
                للتدريب المتخصص في القهوة والمشروبات.
              </p>

              {/* Single clear primary CTA + quiet secondary anchor */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigateSection('org-chart')}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#B99A68] px-6 py-3 text-sm font-semibold text-[#211A16] whitespace-nowrap transition-colors duration-150 hover:bg-[#c8ac7d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F3ED]"
                >
                  <span>استعراض الهيكل التنظيمي</span>
                  <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('authority')}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#EAE0D3]/25 px-5 py-3 text-sm font-medium text-[#F7F3ED] whitespace-nowrap transition-colors duration-150 hover:border-[#B99A68] hover:text-[#B99A68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
                >
                  مصفوفة الصلاحيات
                </button>
              </div>
            </div>

            {/* Institutional metadata strip */}
            <div className="mt-10 border-t border-[#EAE0D3]/15 pt-5 text-xs text-[#EAE0D3]/70">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span>وحدات الأعمال:</span>
                <span className="font-latin text-[#F7F3ED]" dir="ltr">
                  Coffee &amp; Beverage Supply
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-latin text-[#F7F3ED]" dir="ltr">
                  URUK Academy
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#EAE0D3]/15 bg-[#35251E] sm:min-h-[360px] lg:min-h-[430px]">
              <EditorialImage
                src={GENERATED_IMAGES.hero}
                alt="تحضير قهوة مختصة فاخرة وحبوب بن محمصة تعكس هوية شركة URUK"
                fallbackTitle="URUK Coffee & Beverage Supply"
                className="h-full w-full object-cover"
              />
              {/* Measured contrast scrim for bottom editorial caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211A16]/80 via-[#211A16]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-latin text-xs tracking-widest text-[#B99A68]" dir="ltr">
                    ORGANIZATIONAL EXCELLENCE
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F7F3ED]">
                    إدارة منظمة، رقابة مالية واضحة، وتوسع مؤسسي قابل للنمو
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Overview Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#EAE0D3]/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {OVERVIEW_PILLARS.map((pillar, index) => (
            <motion.button
              key={pillar.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: 0.12 + index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => onNavigateSection(pillar.targetSectionId)}
              className="group flex flex-col justify-between rounded-xl border border-[#EAE0D3]/12 bg-[#35251E]/65 p-5 text-right transition-colors duration-150 hover:border-[#B99A68]/60 hover:bg-[#35251E] focus-visible:outline-2 focus-visible:outline-[#B99A68]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#B99A68]">
                  <span className="font-latin tabular-nums">{pillar.number}</span>
                  <span className="font-latin text-[11px] text-[#EAE0D3]/65" dir="ltr">
                    {pillar.latinLabel}
                  </span>
                </div>
                <h2 className="mt-3 text-base font-bold text-[#F7F3ED] transition-colors group-hover:text-[#B99A68]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#EAE0D3]/75">
                  {pillar.summary}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[#B99A68]">
                <span>الانتقال إلى القسم</span>
                <ArrowDownLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
