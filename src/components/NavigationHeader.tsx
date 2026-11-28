import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { BookOpen, Search, X, ArrowUpLeft } from 'lucide-react';
import {
  MANUAL_META,
  MANUAL_SECTIONS,
  buildSearchIndex,
  type SearchableItem,
} from '../data/urukManualData';

interface NavigationHeaderProps {
  activeSectionId: string;
  onNavigateSection: (sectionId: string) => void;
  onOpenEmployee: (employeeId: string) => void;
}

export function NavigationHeader({
  activeSectionId,
  onNavigateSection,
  onOpenEmployee,
}: NavigationHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const topBarLinks = useMemo(
    () => MANUAL_SECTIONS.filter((s) => s.inTopBar),
    []
  );

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.snippet.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [searchQuery, searchIndex]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleLinkClick = (sectionId: string) => {
    setDrawerOpen(false);
    setSearchQuery('');
    onNavigateSection(sectionId);
  };

  const handleSearchResultClick = (item: SearchableItem) => {
    setDrawerOpen(false);
    setSearchQuery('');
    onNavigateSection(item.sectionId);
    if (item.employeeId) {
      window.setTimeout(() => {
        onOpenEmployee(item.employeeId!);
      }, 360);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#EAE0D3] bg-[#F7F3ED]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('overview');
            }}
            className="font-latin text-xl font-bold tracking-[0.18em] text-[#211A16] whitespace-nowrap shrink-0 transition-colors hover:text-[#75513B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75513B]"
            dir="ltr"
          >
            {MANUAL_META.brand}
          </a>

          {/* Zone 2: 5 concise single-line Arabic navigation links */}
          <nav
            aria-label="التنقل الرئيسي في الدليل"
            className="hidden items-center gap-7 lg:flex"
          >
            {topBarLinks.map((link) => {
              const isActive = activeSectionId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75513B] ${
                    isActive
                      ? 'text-[#211A16]'
                      : 'text-[#75513B] hover:text-[#211A16]'
                  }`}
                >
                  {link.shortTitle}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#B99A68] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action button — Full Section Index & Search */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#211A16] px-4 py-2 text-sm font-medium text-[#F7F3ED] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#35251E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
              aria-expanded={drawerOpen}
              aria-controls="uruk-index-drawer"
            >
              <BookOpen className="h-4 w-4 text-[#B99A68]" aria-hidden="true" />
              <span>فهرس الدليل</span>
            </button>
          </div>
        </div>

        {/* Thin reading depth progress hairline */}
        <motion.div
          aria-hidden="true"
          className="h-[2px] origin-right bg-[#B99A68]"
          style={{ scaleX }}
        />
      </header>

      {/* Slide-out Full Section Index & Instant Search Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            id="uruk-index-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="فهرس الدليل والبحث الفوري"
            className="fixed inset-0 z-50 flex justify-start"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#211A16]/55 backdrop-blur-xs"
            />

            {/* Drawer Panel (RTL right edge -> flex justify-start places it on the right in RTL) */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#EAE0D3] bg-[#F7F3ED] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#EAE0D3] px-6 py-5">
                <div>
                  <p className="font-display text-lg font-bold text-[#211A16]">
                    فهرس الدليل الرسمي
                  </p>
                  <p className="mt-0.5 text-xs text-[#75513B]">
                    {MANUAL_META.versionLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="إغلاق الفهرس"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EAE0D3] bg-white text-[#292521] transition-colors hover:bg-[#EAE0D3]/60 focus-visible:outline-2 focus-visible:outline-[#75513B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Instant Search Field */}
              <div className="border-b border-[#EAE0D3] bg-white/70 px-6 py-4">
                <label htmlFor="manual-global-search" className="sr-only">
                  ابحث في الأدوار والصلاحيات والقواعد
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#75513B]"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    id="manual-global-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث عن موظف، صلاحية، قاعدة، أو إجراء..."
                    className="w-full rounded-lg border border-[#EAE0D3] bg-white py-2.5 pr-10 pl-9 text-sm text-[#292521] placeholder:text-[#75513B]/65 focus:border-[#B99A68] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="مسح البحث"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#75513B] hover:text-[#211A16]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Body: Either Search Results or Full 12-Section Index */}
              <div className="flex-1 overflow-y-auto px-4 py-4">
                {searchQuery.trim() ? (
                  <div>
                    <div className="mb-3 flex items-center justify-between px-2 text-xs text-[#75513B]">
                      <span>نتائج البحث الفوري</span>
                      <span className="font-latin tabular-nums">
                        {searchResults.length} نتيجة
                      </span>
                    </div>
                    {searchResults.length === 0 ? (
                      <div className="rounded-xl border border-[#EAE0D3] bg-white p-6 text-center">
                        <p className="text-sm font-medium text-[#211A16]">
                          لا توجد نتائج مطابقة لـ «{searchQuery}»
                        </p>
                        <p className="mt-1 text-xs text-[#75513B]">
                          جرّب البحث باسم موظف (مثل: باقر، زين، هيثم) أو مصطلح إداري (مثل: خصومات، جرد، فواتير).
                        </p>
                      </div>
                    ) : (
                      <ul className="space-y-2">
                        {searchResults.map((result) => (
                          <li key={result.id}>
                            <button
                              type="button"
                              onClick={() => handleSearchResultClick(result)}
                              className="group flex w-full flex-col items-start rounded-xl border border-[#EAE0D3] bg-white p-3.5 text-right transition-colors hover:border-[#B99A68] hover:bg-[#F7F3ED]/60"
                            >
                              <div className="flex w-full items-center justify-between gap-2 text-xs text-[#75513B]">
                                <span>{result.category}</span>
                                <ArrowUpLeft className="h-3.5 w-3.5 text-[#B99A68] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                              </div>
                              <p className="mt-1 text-sm font-semibold text-[#211A16]">
                                {result.title}
                              </p>
                              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#292521]/75">
                                {result.snippet}
                              </p>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <nav aria-label="جميع أقسام الدليل" className="space-y-1">
                    {MANUAL_SECTIONS.map((section) => {
                      const isActive = activeSectionId === section.id;
                      return (
                        <button
                          key={section.id}
                          type="button"
                          onClick={() => handleLinkClick(section.id)}
                          className={`flex w-full items-start gap-3.5 rounded-xl px-3.5 py-3 text-right transition-colors duration-150 ${
                            isActive
                              ? 'bg-[#211A16] text-[#F7F3ED]'
                              : 'text-[#292521] hover:bg-[#EAE0D3]/60'
                          }`}
                        >
                          <span
                            className={`mt-0.5 font-latin text-xs font-semibold tabular-nums ${
                              isActive ? 'text-[#B99A68]' : 'text-[#75513B]'
                            }`}
                          >
                            {section.number}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-sm font-semibold ${
                                isActive ? 'text-[#F7F3ED]' : 'text-[#211A16]'
                              }`}
                            >
                              {section.title}
                            </p>
                            <p
                              className={`mt-0.5 text-xs ${
                                isActive
                                  ? 'text-[#EAE0D3]/75'
                                  : 'text-[#75513B]'
                              }`}
                            >
                              {section.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </nav>
                )}
              </div>

              <div className="border-t border-[#EAE0D3] px-6 py-4 text-xs text-[#75513B]">
                <span className="font-latin" dir="ltr">
                  {MANUAL_META.businessUnits}
                </span>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
