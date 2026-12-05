import React, { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { SlideFrame } from '../SlideFrame';
import {
  EXCHANGE_TIERS,
  MARKET_CAP_PYRAMID,
  SLIDES,
  MarketTierItem,
} from '../../data/reportData';

type ChartView = 'count' | 'marketCap';

export const Slide03MarketTiers: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(EXCHANGE_TIERS[0].id);
  const [chartView, setChartView] = useState<ChartView>('count');

  const activeTier: MarketTierItem =
    EXCHANGE_TIERS.find((t) => t.id === selectedId) ?? EXCHANGE_TIERS[0];

  return (
    <SlideFrame
      slide={SLIDES[2]}
      sourceNote="深交所、上交所、北交所、港交所及 SEC 公开披露数据汇总（总计 572 家，总市值 16.8 万亿元）"
      headerRight={
        <div className="flex items-center gap-1 rounded-lg bg-[#E6ECF3] p-1">
          <button
            type="button"
            onClick={() => setChartView('count')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              chartView === 'count'
                ? 'bg-[#06182C] text-white'
                : 'text-[#4E6077] hover:text-[#06182C]'
            }`}
          >
            按企业数量占比
          </button>
          <button
            type="button"
            onClick={() => setChartView('marketCap')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              chartView === 'marketCap'
                ? 'bg-[#06182C] text-white'
                : 'text-[#4E6077] hover:text-[#06182C]'
            }`}
          >
            按板块市值对比
          </button>
        </div>
      }
    >
      <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
        {/* Left 7 Columns: Interactive Tier Visualization + Selector Table */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          <div className="rounded-lg border border-[#D5DFE9] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#06182C] sm:text-base">
                  多层次资本市场板块结构（点击任意板块查看银行客群解析）
                </h3>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  创业板与主板构成境内数量双支柱，港股及海外板块汇聚万亿级科技平台与生物医药龙头
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 items-center gap-4 md:grid-cols-12">
              {/* Chart */}
              <div className="h-[220px] md:col-span-6">
                <ResponsiveContainer width="100%" height="100%">
                  {chartView === 'count' ? (
                    <PieChart>
                      <Pie
                        data={EXCHANGE_TIERS}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={56}
                        outerRadius={88}
                        paddingAngle={2}
                        onClick={(entry) => {
                          const data = entry as unknown as {
                            id?: string;
                            payload?: { id?: string };
                          };
                          const clickedId = data?.payload?.id ?? data?.id;
                          if (clickedId) setSelectedId(clickedId);
                        }}
                        className="cursor-pointer outline-none"
                      >
                        {EXCHANGE_TIERS.map((entry) => (
                          <Cell
                            key={entry.id}
                            fill={entry.color}
                            opacity={entry.id === activeTier.id ? 1 : 0.45}
                            stroke={entry.id === activeTier.id ? '#06182C' : '#FFFFFF'}
                            strokeWidth={entry.id === activeTier.id ? 2 : 1}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        content={({ active, payload }) => {
                          if (!active || !payload?.length) return null;
                          const item: MarketTierItem = payload[0].payload;
                          return (
                            <div className="rounded-lg border border-[#D5DFE9] bg-[#06182C] px-3 py-2 text-xs text-white shadow-lg">
                              <div className="font-semibold">{item.name}</div>
                              <div className="mt-1 font-mono tabular-nums text-[#38BDF8]">
                                {item.count} 家 ({item.sharePct}%) · {item.marketCapTrillion} 万亿元
                              </div>
                            </div>
                          );
                        }}
                      />
                    </PieChart>
                  ) : (
                    <BarChart
                      data={EXCHANGE_TIERS}
                      layout="vertical"
                      margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5ECF4" horizontal={false} />
                      <XAxis
                        type="number"
                        tick={{ fill: '#4E6077', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                        axisLine={false}
                        tickLine={false}
                        unit="万亿"
                      />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={82}
                        tick={{ fill: '#06182C', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(15, 82, 186, 0.05)' }}
                        content={({ active, payload }) => {
                          if (!active || !payload?.length) return null;
                          const item: MarketTierItem = payload[0].payload;
                          return (
                            <div className="rounded-lg border border-[#D5DFE9] bg-[#06182C] px-3 py-2 text-xs text-white shadow-lg">
                              <div className="font-semibold">{item.name}</div>
                              <div className="mt-1 font-mono tabular-nums text-[#38BDF8]">
                                总市值 {item.marketCapTrillion} 万亿元 · 均出海 {item.avgOverseasRevPct}%
                              </div>
                            </div>
                          );
                        }}
                      />
                      <Bar
                        dataKey="marketCapTrillion"
                        barSize={18}
                        radius={[0, 3, 3, 0]}
                        onClick={(entry) => {
                          const data = entry as unknown as {
                            id?: string;
                            payload?: { id?: string };
                          };
                          const clickedId = data?.payload?.id ?? data?.id;
                          if (clickedId) setSelectedId(clickedId);
                        }}
                        className="cursor-pointer"
                      >
                        {EXCHANGE_TIERS.map((entry) => (
                          <Cell
                            key={entry.id}
                            fill={entry.color}
                            opacity={entry.id === activeTier.id ? 1 : 0.48}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Interactive Tier Selector List */}
              <div className="space-y-1.5 md:col-span-6">
                {EXCHANGE_TIERS.map((tier) => {
                  const isSelected = tier.id === activeTier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedId(tier.id)}
                      className={`flex w-full items-center justify-between rounded-md border px-3 py-2.5 text-left transition-all duration-150 ${
                        isSelected
                          ? 'border-[#0F52BA] bg-[#EDF4FC]'
                          : 'border-transparent bg-[#F8FAFC] hover:border-[#D5DFE9]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-xs"
                          style={{ backgroundColor: tier.color }}
                        />
                        <span
                          className={`truncate text-xs font-medium sm:text-sm ${
                            isSelected ? 'font-semibold text-[#06182C]' : 'text-[#334155]'
                          }`}
                        >
                          {tier.name}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-3 font-mono text-xs tabular-nums shrink-0">
                        <span className="font-semibold text-[#06182C]">{tier.count}家</span>
                        <span className="w-12 text-right text-[#4E6077]">{tier.sharePct}%</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Market Cap Stratification Pyramid Table */}
          <div className="rounded-lg border border-[#D5DFE9] bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#06182C]">
                市值分层梯度与外资银行分层覆盖策略
              </h3>
              <span className="text-xs text-[#64748B]">头部 4.2% 龙头贡献 64.2% 总市值</span>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                    <th className="py-2 font-medium">市值梯队</th>
                    <th className="py-2 text-right font-medium">企业数</th>
                    <th className="py-2 text-right font-medium">市值占比</th>
                    <th className="py-2 text-right font-medium">均出海占比</th>
                    <th className="py-2 pl-4 font-medium">外资行分层覆盖定位</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFF3F8]">
                  {MARKET_CAP_PYRAMID.map((row) => (
                    <tr key={row.tier} className="hover:bg-[#F8FAFC]">
                      <td className="py-2.5 font-medium text-[#06182C]">{row.tier}</td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#06182C]">
                        {row.count} 家
                      </td>
                      <td className="py-2.5 text-right font-mono font-semibold tabular-nums text-[#0F52BA]">
                        {row.shareCapPct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#0891B2]">
                        {row.avgOverseas.toFixed(1)}%
                      </td>
                      <td className="py-2.5 pl-4 text-[#4E6077]">{row.bankPriority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Selected Tier Analytical Inspector */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D5DFE9] bg-white p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs text-[#4E6077]">
              <span>当前聚焦板块深度解析</span>
              <span className="font-mono font-semibold text-[#0F52BA] tabular-nums">
                占比 {activeTier.sharePct}%
              </span>
            </div>
            <h3 className="mt-1.5 text-xl font-bold text-[#06182C]">{activeTier.name}</h3>

            {/* 4 Key Metrics Grid */}
            <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[#E5ECF4] py-4">
              <div>
                <div className="text-[11px] text-[#64748B]">板块上市家数</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-[#06182C] tabular-nums">
                  {activeTier.count}
                  <span className="ml-1 font-sans text-xs font-normal text-[#64748B]">家</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B]">合计总市值</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-[#0F52BA] tabular-nums">
                  {activeTier.marketCapTrillion.toFixed(2)}
                  <span className="ml-1 font-sans text-xs font-normal text-[#64748B]">万亿元</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B]">平均出海营收占比</div>
                <div className="mt-1 font-mono text-lg font-semibold text-[#0891B2] tabular-nums">
                  {activeTier.avgOverseasRevPct.toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B]">动态估值中位数 (P/E)</div>
                <div className="mt-1 font-mono text-lg font-semibold text-[#06182C] tabular-nums">
                  {activeTier.medianPe.toFixed(1)}x
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#06182C]">核心产业集聚特征</div>
                <p className="mt-1 text-xs leading-relaxed text-[#4E6077]">
                  {activeTier.keyFocus}
                </p>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#06182C]">代表性深圳标杆上市企业</div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0F52BA]">
                  {activeTier.representatives.map((rep, idx) => (
                    <React.Fragment key={rep}>
                      <span>{rep}</span>
                      {idx < activeTier.representatives.length - 1 && (
                        <span className="text-[#CBD5E1]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-lg bg-[#06182C] p-4 text-white">
            <div className="text-[11px] font-medium text-[#38BDF8]">
              外资银行产品钱包切入点 · Wallet Priority
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D8E5F2]">
              {activeTier.bankingOpportunity}
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
