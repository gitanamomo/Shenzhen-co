import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import { SLIDES } from './data/reportData';
import { OverviewModal } from './components/OverviewModal';
import { Slide01Cover } from './components/slides/Slide01Cover';
import { Slide02Macro } from './components/slides/Slide02Macro';
import { Slide03MarketTiers } from './components/slides/Slide03MarketTiers';
import { Slide04IndustryClusters } from './components/slides/Slide04IndustryClusters';
import { Slide05Districts } from './components/slides/Slide05Districts';
import { Slide06Flagships } from './components/slides/Slide06Flagships';
import { Slide07CrossBorder } from './components/slides/Slide07CrossBorder';
import { Slide08Strategy } from './components/slides/Slide08Strategy';

const TOP_NAV_LINKS = [
  { label: '宏观全景', index: 1 },
  { label: '板块分层', index: 2 },
  { label: '20+8产业', index: 3 },
  { label: '龙头画像', index: 5 },
  { label: '银行策略', index: 7 },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIdx));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [currentIndex],
  );

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Ignore if blocked by iframe permissions
      });
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.key === 'Escape' && overviewOpen) {
        setOverviewOpen(false);
        return;
      }
      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setOverviewOpen((prev) => !prev);
        return;
      }
      if (overviewOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, goToSlide, overviewOpen]);

  // Mobile horizontal swipe detection (preserves vertical scroll inside slides)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.tagName === 'INPUT') return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const activeSlide = SLIDES[currentIndex];
  const isDarkSlide = activeSlide.theme === 'dark';
  const progressPct = ((currentIndex + 1) / SLIDES.length) * 100;

  const renderSlide = () => {
    switch (currentIndex) {
      case 0:
        return <Slide01Cover onStart={() => goToSlide(1)} />;
      case 1:
        return <Slide02Macro />;
      case 2:
        return <Slide03MarketTiers />;
      case 3:
        return <Slide04IndustryClusters />;
      case 4:
        return <Slide05Districts />;
      case 5:
        return <Slide06Flagships />;
      case 6:
        return <Slide07CrossBorder />;
      case 7:
        return (
          <Slide08Strategy
            onRestart={() => goToSlide(0)}
            onOpenOverview={() => setOverviewOpen(true)}
          />
        );
      default:
        return <Slide01Cover onStart={() => goToSlide(1)} />;
    }
  };

  return (
    <div className="flex h-dvh w-screen flex-col overflow-hidden bg-[#06182C]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header
        className={`z-30 flex h-12 shrink-0 items-center justify-between gap-8 border-b px-4 transition-colors duration-200 sm:h-14 sm:px-7 lg:px-10 ${
          isDarkSlide
            ? 'border-white/12 bg-[#04101E] text-white'
            : 'border-[#D5DFE9] bg-white text-[#06182C]'
        }`}
      >
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => goToSlide(0)}
          className="text-sm font-bold tracking-tight transition-opacity hover:opacity-85 whitespace-nowrap shrink-0 sm:text-base"
        >
          深圳资本与产业洞察
        </button>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav
          aria-label="核心章节导航"
          className="hidden items-center gap-6 text-xs font-medium lg:flex"
        >
          {TOP_NAV_LINKS.map((link) => {
            const isActive = currentIndex === link.index;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => goToSlide(link.index)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isDarkSlide
                    ? isActive
                      ? 'text-[#38BDF8]'
                      : 'text-[#A9BED6] hover:text-white'
                    : isActive
                      ? 'text-[#0F52BA]'
                      : 'text-[#4E6077] hover:text-[#06182C]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-0.5 ${
                      isDarkSlide ? 'bg-[#38BDF8]' : 'bg-[#0F52BA]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action Button */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
              isDarkSlide
                ? 'bg-[#0F52BA] text-white hover:bg-[#1D6FD8]'
                : 'bg-[#06182C] text-white hover:bg-[#0F52BA]'
            }`}
          >
            目录总览
          </button>
        </div>
      </header>

      {/* Horizontal Slide Deck Viewport */}
      <main
        className="relative flex-1 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div
            key={activeSlide.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Compact Bottom Presentation Control Deck */}
      <footer
        className={`relative z-30 flex h-11 shrink-0 items-center justify-between gap-4 border-t px-4 transition-colors duration-200 sm:h-12 sm:px-7 lg:px-10 ${
          isDarkSlide
            ? 'border-white/12 bg-[#04101E] text-[#A9BED6]'
            : 'border-[#D5DFE9] bg-white text-[#4E6077]'
        }`}
      >
        {/* Top Progress Hairline */}
        <div className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] bg-transparent">
          <div
            className="h-full bg-[#0F52BA] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Left: Numeric Slide Index & Short Title */}
        <div className="flex min-w-0 items-center gap-2.5 text-xs">
          <span
            className={`font-mono font-semibold tabular-nums ${
              isDarkSlide ? 'text-[#38BDF8]' : 'text-[#0F52BA]'
            }`}
          >
            {activeSlide.index} / 0{SLIDES.length}
          </span>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <span
            className={`truncate font-medium ${
              isDarkSlide ? 'text-white' : 'text-[#06182C]'
            }`}
          >
            {activeSlide.shortTitle}
          </span>
        </div>

        {/* Center: Desktop Slide Index Rail */}
        <div className="hidden items-center gap-1.5 md:flex" role="tablist" aria-label="幻灯片页码切换">
          {SLIDES.map((s, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`第 ${s.index} 页：${s.shortTitle}`}
                onClick={() => goToSlide(idx)}
                className={`flex h-7 min-w-[30px] items-center justify-center rounded-md px-2 font-mono text-[11px] tabular-nums transition-colors ${
                  isCurrent
                    ? isDarkSlide
                      ? 'bg-[#0F52BA] font-semibold text-white'
                      : 'bg-[#06182C] font-semibold text-white'
                    : isDarkSlide
                      ? 'text-[#7D97B5] hover:bg-white/10 hover:text-white'
                      : 'text-[#64748B] hover:bg-[#EDF2F7] hover:text-[#06182C]'
                }`}
              >
                {s.index}
              </button>
            );
          })}
        </div>

        {/* Right: Prev / Next + Fullscreen Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="上一页"
            className={`inline-flex h-9 items-center gap-1 rounded-md border px-2.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-35 sm:px-3 whitespace-nowrap shrink-0 ${
              isDarkSlide
                ? 'border-white/15 text-white hover:bg-white/10'
                : 'border-[#D5DFE9] text-[#06182C] hover:bg-[#F1F5F9]'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">上一页</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={currentIndex === SLIDES.length - 1}
            aria-label="下一页"
            className={`inline-flex h-9 items-center gap-1 rounded-md px-2.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-35 sm:px-3 whitespace-nowrap shrink-0 ${
              isDarkSlide
                ? 'bg-[#0F52BA] text-white hover:bg-[#1D6FD8]'
                : 'bg-[#06182C] text-white hover:bg-[#0F52BA]'
            }`}
          >
            <span className="hidden sm:inline">下一页</span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? '退出全屏' : '全屏演示'}
            title={isFullscreen ? '退出全屏' : '全屏演示'}
            className={`hidden h-9 w-9 items-center justify-center rounded-md border transition-colors sm:inline-flex ${
              isDarkSlide
                ? 'border-white/15 text-[#A9BED6] hover:bg-white/10 hover:text-white'
                : 'border-[#D5DFE9] text-[#4E6077] hover:bg-[#F1F5F9] hover:text-[#06182C]'
            }`}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </footer>

      {/* Slide Overview Modal */}
      <OverviewModal
        isOpen={overviewOpen}
        currentIndex={currentIndex}
        onSelect={(idx) => goToSlide(idx)}
        onClose={() => setOverviewOpen(false)}
      />
    </div>
  );
}
