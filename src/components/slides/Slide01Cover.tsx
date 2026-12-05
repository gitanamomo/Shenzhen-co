import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, MACRO_KPIS } from '../../data/reportData';

interface Slide01CoverProps {
  onStart: () => void;
}

export const Slide01Cover: React.FC<Slide01CoverProps> = ({ onStart }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-full w-full overflow-y-auto slide-scroll bg-[#06182C] text-white">
      {/* Architectural Background Image with Measured Deep Ocean Scrim */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!imgError ? (
          <img
            src={ASSETS.coverSkyline}
            alt="深圳湾与前海金融中心深蓝时刻建筑天际线"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center opacity-55"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#04101E] via-[#0B284B] to-[#06182C]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#04101E]/95 via-[#06182C]/82 to-[#06182C]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04101E]/95 via-transparent to-[#04101E]/55" />
        <div className="absolute inset-0 fintech-grid-dark opacity-70" />
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1380px] flex-col justify-between px-5 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
        {/* Top Institutional Metadata Line */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 text-xs text-[#A9BED6]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-medium text-white">外资银行大湾区企业及机构业务部</span>
            <span aria-hidden="true">·</span>
            <span>内部战略汇报</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">2025–2026 研报系列</span>
          </div>
          <div className="font-mono text-[11px] tracking-wider text-[#7D97B5]">
            CONFIDENTIAL · INTERNAL BRIEFING
          </div>
        </div>

        {/* Center Hero Focal Block */}
        <div className="my-auto grid grid-cols-1 items-end gap-8 py-8 lg:grid-cols-12 lg:py-10">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-[0.14em] text-[#38BDF8] sm:text-sm">
              SHENZHEN CAPITAL MARKET &amp; STRATEGIC INDUSTRY OUTLOOK
            </p>
            <h1
              className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              深圳市上市公司及
              <br />
              重点产业发展分析
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#C2D3E5] sm:text-base lg:text-[17px]">
              聚焦深圳境内外 572 家上市企业格局与“20+8”战略性新兴产业集群演进，剖析科技制造出海浪潮、深港跨境资金枢纽红利及外资银行高价值对公业务切入路径。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex h-11 items-center gap-2.5 rounded-lg bg-[#0F52BA] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D6FD8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06182C] whitespace-nowrap shrink-0"
              >
                <span>开始演示汇报</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-[#8DA5BF]">
                支持键盘方向键 ← → 翻页 · 移动端可左右滑动切换
              </span>
            </div>
          </div>

          {/* Right Structural Agenda Preview */}
          <div className="border-t border-white/15 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:border-white/15 lg:pl-8 lg:pt-0">
            <div className="text-xs font-medium text-[#8DA5BF]">汇报核心议程</div>
            <ol className="mt-4 space-y-3 text-sm">
              <li className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#38BDF8] tabular-nums">01</span>
                <span className="text-[#E2ECF7]">资本市场“深圳板块”全景与研发强度</span>
              </li>
              <li className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#38BDF8] tabular-nums">02</span>
                <span className="text-[#E2ECF7]">多层次板块分层与“20+8”成长象限</span>
              </li>
              <li className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#38BDF8] tabular-nums">03</span>
                <span className="text-[#E2ECF7]">行政区集聚分布与核心龙头财务画像</span>
              </li>
              <li className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#38BDF8] tabular-nums">04</span>
                <span className="text-[#E2ECF7]">中企出海钱包测算与外资行深耕策略</span>
              </li>
            </ol>
          </div>
        </div>

        {/* Bottom Executive Headline Numbers Band */}
        <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5 lg:grid-cols-4 lg:gap-8">
          {MACRO_KPIS.map((kpi) => (
            <div key={kpi.label} className="min-w-0">
              <div className="text-xs text-[#8DA5BF]">{kpi.label}</div>
              <div className="mt-1.5 flex items-baseline gap-1.5">
                <span className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                  {kpi.value}
                </span>
                <span className="text-xs font-medium text-[#38BDF8]">{kpi.unit}</span>
              </div>
              <div className="mt-1 truncate text-[11px] text-[#9BB2CA]">{kpi.context}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
