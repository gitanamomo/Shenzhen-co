import React from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { SLIDES, SlideMeta } from '../data/reportData';

interface OverviewModalProps {
  isOpen: boolean;
  currentIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export const OverviewModal: React.FC<OverviewModalProps> = ({
  isOpen,
  currentIndex,
  onSelect,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04101E]/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="报告章节目录总览"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#081C34] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="text-xs text-[#94A8C0]">
              演示目录总览 · 共 {SLIDES.length} 页 · 点击任意章节快速跳转
            </p>
            <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-white">
              深圳市上市公司及重点产业发展分析
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭目录"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 overflow-y-auto p-5 sm:grid-cols-2 lg:grid-cols-4 slide-scroll">
          {SLIDES.map((slide: SlideMeta, idx: number) => {
            const isActive = idx === currentIndex;
            const isDarkSlide = slide.theme === 'dark';
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onSelect(idx);
                  onClose();
                }}
                className={`group flex flex-col justify-between rounded-lg border p-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  isActive
                    ? 'border-[#38BDF8] bg-[#0F2F57]'
                    : 'border-white/10 bg-[#0B2340] hover:border-white/25 hover:bg-[#0E2C4F]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isActive ? 'text-[#38BDF8]' : 'text-[#89A0BA]'
                      }`}
                    >
                      {slide.index}
                    </span>
                    <span className="text-[11px] text-[#7D94AF]">
                      {isDarkSlide ? '深海主题' : '数据研报'}
                    </span>
                  </div>
                  <div className="mt-2.5 text-sm font-semibold leading-snug text-white">
                    {slide.shortTitle}
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9DB1C7]">
                    {slide.title}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-[#8DA4BE]">
                  <span className="truncate pr-2">{slide.englishSubtitle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38BDF8]" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
