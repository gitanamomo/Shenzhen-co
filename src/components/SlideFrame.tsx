import React from 'react';
import { SlideMeta } from '../data/reportData';

interface SlideFrameProps {
  slide: SlideMeta;
  sourceNote?: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({
  slide,
  sourceNote,
  headerRight,
  children,
}) => {
  return (
    <div className="h-full w-full overflow-y-auto slide-scroll bg-[#F3F6FA] fintech-grid-light text-[#0B1D33]">
      <div className="mx-auto flex min-h-full w-full max-w-[1380px] flex-col px-4 py-4 sm:px-7 sm:py-5 lg:px-10 lg:py-6">
        {/* Institutional Slide Header */}
        <div className="flex flex-col gap-3 border-b border-[#D5DFE9] pb-3.5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium tracking-wide text-[#4E6077]">
              <span className="font-mono font-semibold text-[#0F52BA] tabular-nums">
                {slide.index}
              </span>
              <span aria-hidden="true">/</span>
              <span>{slide.shortTitle}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden text-[#64748B] sm:inline">
                {slide.englishSubtitle}
              </span>
            </div>
            <h2
              className="mt-1 text-xl font-bold tracking-tight text-[#06182C] sm:text-2xl lg:text-[26px] lg:leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {slide.title}
            </h2>
          </div>

          {headerRight && (
            <div className="flex shrink-0 items-center">{headerRight}</div>
          )}
        </div>

        {/* Main Content Canvas */}
        <div className="mt-4 flex flex-1 flex-col lg:mt-5">{children}</div>

        {/* Institutional Source Footnote */}
        {sourceNote && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2.5 text-[11px] text-[#64748B]">
            <span>数据口径：{sourceNote}</span>
            <span className="font-mono tabular-nums text-[#7A8BA0]">
              GBA Corporate &amp; Institutional Banking · Internal Use Only
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
