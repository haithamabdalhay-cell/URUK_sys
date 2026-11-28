import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.18 }}
          onClick={scrollToTop}
          aria-label="العودة إلى أعلى الصفحة"
          className="fixed bottom-6 left-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B99A68]/60 bg-[#211A16] text-[#F7F3ED] shadow-lg transition-colors hover:bg-[#35251E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A68]"
        >
          <ArrowUp className="h-5 w-5 text-[#B99A68]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
