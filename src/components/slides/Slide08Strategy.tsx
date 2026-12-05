import React, { useState } from 'react';
import { RotateCcw, LayoutGrid } from 'lucide-react';
import { ASSETS, STRATEGY_PILLARS, StrategyPillar, SLIDES } from '../../data/reportData';

interface Slide08StrategyProps {
  onRestart: () => void;
  onOpenOverview: () => void;
}

export const Slide08Strategy: React.FC<Slide08StrategyProps> = ({
  onRestart,
  onOpenOverview,
}) => {
  const [activeId, setActiveId] = useState<string>(STRATEGY_PILLARS[0].id);
  const [imgError, setImgError] = useState(false);

  const activePillar: StrategyPillar =
    STRATEGY_PILLARS.find((p) => p.id === activeId) ?? STRATEGY_PILLARS[0];

  const slide = SLIDES[7];

  return (
    <div className="relative h-full w-full overflow-y-auto slide-scroll bg-[#06182C] text-white">
      {/* Subtle Architectural Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!imgError ? (
          <img
            src={ASSETS.closingCorridor}
            alt="大湾区跨海走廊与现代金融枢纽深海蓝时刻摄影"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center opacity-28"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#04101E] via-[#0B2647] to-[#06182C]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04101E]/92 via-[#06182C]/88 to-[#04101E]/96" />
        <div className="absolute inset-0 fintech-grid-dark opacity-70" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1380px] flex-col justify-between px-4 py-5 sm:px-7 sm:py-6 lg:px-10 lg:py-8">
        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-white/15 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#94A8C0]">
              <span className="font-mono font-semibold text-[#38BDF8] tabular-nums">
                {slide.index}
              </span>
              <span aria-hidden="true">/</span>
              <span>{slide.shortTitle}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden text-[#7D94AF] sm:inline">{slide.englishSubtitle}</span>
            </div>
            <h2
              className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[28px]"
              style={{ textWrap: 'balance' }}
            >
              {slide.title}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenOverview}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3.5 text-xs font-medium text-white transition-colors hover:bg-white/12 whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>全册总览</span>
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F52BA] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#1D6FD8] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>返回封面</span>
            </button>
          </div>
        </div>

        {/* Interactive 3-Pillar Strategic Matrix */}
        <div className="my-5 grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
          {/* Left 4 Columns: Pillar Switcher */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-4">
            {STRATEGY_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`flex flex-1 flex-col justify-between rounded-lg border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#38BDF8] bg-[#0E2F56]/90'
                      : 'border-white/12 bg-[#0A2240]/65 hover:border-white/30 hover:bg-[#0D2B4F]/80'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          isSelected ? 'text-[#38BDF8]' : 'text-[#89A0BA]'
                        }`}
                      >
                        支柱 {pillar.index}
                      </span>
                      <span className="text-[11px] text-[#8DA4BE]">
                        {isSelected ? '当前展开' : '点击查看'}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-1 text-xs text-[#9BB2CA]">{pillar.subtitle}</p>
                  </div>
                  <div className="mt-3 border-t border-white/10 pt-2.5 text-[11px] text-[#7D97B5]">
                    重点深耕：{pillar.priorityDistricts}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 8 Columns: Active Pillar Execution Blueprint */}
          <div className="flex flex-col justify-between rounded-lg border border-white/15 bg-[#091F3A]/88 p-5 sm:p-6 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/12 pb-4">
                <div>
                  <span className="font-mono text-xs text-[#38BDF8]">
                    STRATEGIC PILLAR {activePillar.index}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                    {activePillar.title}
                  </h3>
                </div>
                <div className="text-xs text-[#9BB2CA]">{activePillar.subtitle}</div>
              </div>

              {/* Target Segments */}
              <div className="mt-4">
                <div className="text-xs font-medium text-[#8DA5BF]">优先攻坚目标客群</div>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-[#E2ECF7]">
                  {activePillar.targetSegments.map((seg, idx) => (
                    <React.Fragment key={seg}>
                      <span>{seg}</span>
                      {idx < activePillar.targetSegments.length - 1 && (
                        <span className="text-white/25" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* 3 Core Product Solutions */}
              <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
                {activePillar.coreProducts.map((prod, idx) => (
                  <div
                    key={prod.name}
                    className="rounded-lg border border-white/12 bg-white/[0.04] p-4"
                  >
                    <div className="font-mono text-[11px] text-[#38BDF8] tabular-nums">
                      0{idx + 1}
                    </div>
                    <h4 className="mt-1.5 text-sm font-semibold text-white">{prod.name}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#B2C6DC]">{prod.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2025-2026 Quantified Execution KPI Band */}
            <div className="mt-5 flex flex-col justify-between gap-3 rounded-lg border border-[#38BDF8]/30 bg-[#0F52BA]/25 px-4 py-3.5 sm:flex-row sm:items-center">
              <div>
                <div className="text-[11px] font-medium text-[#38BDF8]">
                  2025–2026 年度核心量化 KPI 目标
                </div>
                <div className="mt-0.5 text-sm font-semibold text-white">
                  {activePillar.kpi2026}
                </div>
              </div>
              <div className="shrink-0 text-right font-mono text-xs text-[#C2D3E5]">
                重点覆盖区：{activePillar.priorityDistricts}
              </div>
            </div>
          </div>
        </div>

        {/* Institutional Closing Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5 text-xs text-[#8DA5BF]">
          <div>
            外资银行大湾区企业及机构业务部 · 深圳市上市公司及重点产业发展分析内部汇报
          </div>
          <div className="font-mono text-[11px] text-[#6E88A6]">
            THANK YOU · Q&amp;A SESSION
          </div>
        </div>
      </div>
    </div>
  );
};
