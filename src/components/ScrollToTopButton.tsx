import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopButtonProps {
  reducedMotion: boolean;
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({ reducedMotion }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setVisible(window.scrollY > 300);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Volver al inicio de la página"
          title="Volver arriba"
          data-testid="scroll-to-top"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: reducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/90 bg-white/95 text-slate-800 shadow-lg backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-600 active:scale-95 dark:border-slate-700/90 dark:bg-[#0D1B38]/95 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
        >
          <ArrowUp className="h-4.5 w-4.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
