import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { SlideFrame } from '../SlideFrame';
import { MACRO_KPIS, MACRO_TREND_DATA, SLIDES } from '../../data/reportData';

type OverlayMetric = 'marketCap' | 'rdIntensity';

export const Slide02Macro: React.FC = () => {
  const [overlayMetric, setOverlayMetric] = useState<OverlayMetric>('marketCap');

  return (
    <SlideFrame
      slide={SLIDES[1]}
      sourceNote="深交所、港交所、深圳市统计局、Wind 金融终端及本行大湾区研究部整理（截至 2024 年末及 2025E 预测）"
      headerRight={
        <div className="flex items-center gap-1 rounded-lg bg-[#E6ECF3] p-1">
          <button
            type="button"
            onClick={() => setOverlayMetric('marketCap')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              overlayMetric === 'marketCap'
                ? 'bg-[#06182C] text-white'
                : 'text-[#4E6077] hover:text-[#06182C]'
            }`}
          >
            市值走势 (万亿元)
          </button>
          <button
            type="button"
            onClick={() => setOverlayMetric('rdIntensity')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              overlayMetric === 'rdIntensity'
                ? 'bg-[#06182C] text-white'
                : 'text-[#4E6077] hover:text-[#06182C]'
            }`}
          >
            研发投入强度 (% GDP)
          </button>
        </div>
      }
    >
      {/* Top 4-Column Executive KPI Strip */}
      <div className="grid grid-cols-2 divide-y divide-[#E3E9F1] rounded-lg border border-[#D5DFE9] bg-white lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {MACRO_KPIS.map((item) => (
          <div key={item.label} className="p-4 sm:px-5 sm:py-4">
            <div className="flex items-center justify-between gap-2 text-xs text-[#4E6077]">
              <span className="truncate font-medium">{item.label}</span>
              <span className="font-mono text-[11px] font-medium text-[#0F52BA] tabular-nums whitespace-nowrap shrink-0">
                {item.delta}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-mono text-2xl font-semibold tracking-tight text-[#06182C] tabular-nums sm:text-3xl">
                {item.value}
              </span>
              <span className="text-xs font-medium text-[#4E6077]">{item.unit}</span>
            </div>
            <p className="mt-1.5 text-xs text-[#64748B]">{item.context}</p>
          </div>
        ))}
      </div>

      {/* Main Content Split */}
      <div className="mt-4 grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
        {/* Left 8 Columns: Interactive Composed Chart */}
        <div className="flex flex-col rounded-lg border border-[#D5DFE9] bg-white p-4 sm:p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#06182C] sm:text-base">
                境内外上市公司数量扩容与{overlayMetric === 'marketCap' ? '总市值演进' : '研发强度趋势'} (2019–2025E)
              </h3>
              <p className="mt-0.5 text-xs text-[#64748B]">
                左轴：境内外上市公司家数（堆叠柱状） · 右轴：
                {overlayMetric === 'marketCap' ? '境内外合计总市值（万亿元）' : '全社会研发投入占GDP比重（%）'}
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#4E6077]">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#0A2240]" />
                A股上市
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#0891B2]" />
                港股及海外
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-[#B4833E]" />
                {overlayMetric === 'marketCap' ? '总市值' : '研发强度'}
              </span>
            </div>
          </div>

          <div className="mt-4 h-[270px] w-full flex-1 sm:h-[310px] lg:min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={MACRO_TREND_DATA}
                margin={{ top: 12, right: 12, left: -12, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5ECF4" vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#4E6077', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  domain={[0, 680]}
                  tick={{ fill: '#4E6077', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  axisLine={false}
                  tickLine={false}
                  unit="家"
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={overlayMetric === 'marketCap' ? [8, 22] : [4.5, 7.2]}
                  tick={{ fill: '#8C6226', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  axisLine={false}
                  tickLine={false}
                  unit={overlayMetric === 'marketCap' ? '万亿' : '%'}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(15, 82, 186, 0.05)' }}
                  content={({ active, payload, label }) => {
                    if (!active || !payload || !payload.length) return null;
                    const row = payload[0].payload;
                    return (
                      <div className="rounded-lg border border-[#D5DFE9] bg-[#06182C] px-3.5 py-2.5 text-xs text-white shadow-lg">
                        <div className="font-mono font-semibold text-[#38BDF8]">{label} 年度</div>
                        <div className="mt-1.5 space-y-1 font-mono tabular-nums">
                          <div className="flex justify-between gap-6">
                            <span className="font-sans text-[#A9BED6]">A股上市公司</span>
                            <span>{row.aShareCount} 家</span>
                          </div>
                          <div className="flex justify-between gap-6">
                            <span className="font-sans text-[#A9BED6]">港股及海外</span>
                            <span>{row.overseasCount} 家</span>
                          </div>
                          <div className="flex justify-between gap-6 border-t border-white/15 pt-1">
                            <span className="font-sans text-[#A9BED6]">合计上市数</span>
                            <span className="font-semibold text-white">{row.totalCount} 家</span>
                          </div>
                          <div className="flex justify-between gap-6">
                            <span className="font-sans text-[#A9BED6]">境内外总市值</span>
                            <span className="text-[#E9C48A]">{row.totalMarketCapTrillion.toFixed(1)} 万亿元</span>
                          </div>
                          <div className="flex justify-between gap-6">
                            <span className="font-sans text-[#A9BED6]">研发投入强度</span>
                            <span className="text-[#38BDF8]">{row.rdIntensityPct.toFixed(2)}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="aShareCount"
                  stackId="listed"
                  fill="#0A2240"
                  barSize={28}
                  radius={[0, 0, 2, 2]}
                />
                <Bar
                  yAxisId="left"
                  dataKey="overseasCount"
                  stackId="listed"
                  fill="#0891B2"
                  barSize={28}
                  radius={[3, 3, 0, 0]}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey={
                    overlayMetric === 'marketCap' ? 'totalMarketCapTrillion' : 'rdIntensityPct'
                  }
                  stroke="#B4833E"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#FFFFFF', stroke: '#B4833E', strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: '#B4833E', stroke: '#FFFFFF', strokeWidth: 2 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 4 Columns: Executive Institutional Synthesis */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D5DFE9] bg-white p-5 lg:col-span-4">
          <div>
            <div className="text-xs font-medium text-[#0F52BA]">外资银行宏观研判</div>
            <h3 className="mt-1 text-base font-semibold text-[#06182C]">
              三大结构性红利驱动高价值金融需求
            </h3>

            <div className="mt-4 divide-y divide-[#E5ECF4]">
              <div className="py-3.5 first:pt-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#06182C]">01. 民营科技主导与短决策链</span>
                  <span className="font-mono text-xs font-semibold text-[#0F52BA] tabular-nums">
                    72.4% 民企占比
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4E6077]">
                  区别于京沪央国企占比偏高的结构，深圳上市公司中民营硬科技企业占比超七成，对全球化布局、跨境财资效率及灵活外汇衍生品接受度显著更高。
                </p>
              </div>

              <div className="py-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#06182C]">02. 高强度研发筑牢出海壁垒</span>
                  <span className="font-mono text-xs font-semibold text-[#0891B2] tabular-nums">
                    93%+ 企业研发
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4E6077]">
                  研发强度连续攀升至 6.52%，带动出口结构由消费电子代工向新能源汽车、高端医疗影像、储能及工业机器人跃升，海外建厂 Capex 融资需求强劲。
                </p>
              </div>

              <div className="py-3.5 last:pb-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#06182C]">03. “A+H”双资本平台加速扩容</span>
                  <span className="font-mono text-xs font-semibold text-[#8C6226] tabular-nums">
                    148家 境外上市
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4E6077]">
                  依托深港地缘与前海跨境政策，越来越多深圳 A 股龙头启动港股二次上市或设立香港区域司库，为外资行离岸银团、债券承销及现金池创造天然入口。
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-md bg-[#06182C] px-4 py-3 text-white">
            <div className="text-[11px] text-[#94A8C0]">大湾区资本密度对比</div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="text-xs text-[#D6E3F0]">每平方公里上市公司密度</span>
              <span className="font-mono text-sm font-semibold text-[#38BDF8] tabular-nums">
                0.29 家/km² (全国第 1)
              </span>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
