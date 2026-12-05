import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
} from 'recharts';
import { SlideFrame } from '../SlideFrame';
import { INDUSTRY_CLUSTERS, IndustryCluster, SLIDES } from '../../data/reportData';

type QuadrantFilter = '全部' | '核心压舱石' | '高增长引擎' | '前沿跃升赛道';

export const Slide04IndustryClusters: React.FC = () => {
  const [filter, setFilter] = useState<QuadrantFilter>('全部');
  const [selectedId, setSelectedId] = useState<string>('nev');

  const filteredClusters = useMemo(() => {
    if (filter === '全部') return INDUSTRY_CLUSTERS;
    return INDUSTRY_CLUSTERS.filter((c) => c.quadrant === filter);
  }, [filter]);

  const activeCluster: IndustryCluster =
    filteredClusters.find((c) => c.id === selectedId) ??
    INDUSTRY_CLUSTERS.find((c) => c.id === selectedId) ??
    INDUSTRY_CLUSTERS[0];

  const handleFilterChange = (next: QuadrantFilter) => {
    setFilter(next);
    const matches =
      next === '全部'
        ? INDUSTRY_CLUSTERS
        : INDUSTRY_CLUSTERS.filter((c) => c.quadrant === next);
    if (matches.length > 0 && !matches.some((m) => m.id === selectedId)) {
      setSelectedId(matches[0].id);
    }
  };

  return (
    <SlideFrame
      slide={SLIDES[3]}
      sourceNote="深圳市“20+8”产业集群统计口径及上市公司 2021–2024 年报财务汇总（气泡大小代表上市公司数量）"
      headerRight={
        <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#E6ECF3] p-1">
          {(['全部', '核心压舱石', '高增长引擎', '前沿跃升赛道'] as QuadrantFilter[]).map(
            (item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleFilterChange(item)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === item
                    ? 'bg-[#06182C] text-white'
                    : 'text-[#4E6077] hover:text-[#06182C]'
                }`}
              >
                {item}
              </button>
            ),
          )}
        </div>
      }
    >
      <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
        {/* Left 7 Columns: Quadrant Bubble Matrix */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D5DFE9] bg-white p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#06182C] sm:text-base">
                重点产业集群：总市值规模 vs. 近三年营收复合增速 (CAGR)
              </h3>
              <p className="mt-0.5 text-xs text-[#64748B]">
                横轴：总市值（千亿元） · 纵轴：3年复合增速（%） · 点击气泡或下方赛道标签切换详情
              </p>
            </div>
          </div>

          <div className="relative mt-3 h-[280px] w-full flex-1 sm:h-[310px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 18, right: 20, bottom: 16, left: -6 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5ECF4" />
                <XAxis
                  type="number"
                  dataKey="marketCapBillion"
                  name="集群总市值"
                  domain={[0, 65]}
                  unit="千亿"
                  tick={{ fill: '#4E6077', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tickLine={false}
                />
                <YAxis
                  type="number"
                  dataKey="cagr3Yr"
                  name="近3年CAGR"
                  domain={[0, 38]}
                  unit="%"
                  tick={{ fill: '#4E6077', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <ZAxis type="number" dataKey="listedCount" range={[260, 1450]} name="上市家数" />
                <ReferenceLine
                  x={20}
                  stroke="#94A3B8"
                  strokeDasharray="4 4"
                  label={{
                    value: '高增长 / 压舱石分界',
                    position: 'insideTopRight',
                    fill: '#64748B',
                    fontSize: 10,
                  }}
                />
                <ReferenceLine
                  y={18}
                  stroke="#94A3B8"
                  strokeDasharray="4 4"
                  label={{
                    value: '18% 高成长基准线',
                    position: 'insideBottomRight',
                    fill: '#64748B',
                    fontSize: 10,
                  }}
                />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3', stroke: '#0F52BA' }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const item: IndustryCluster = payload[0].payload;
                    return (
                      <div className="rounded-lg border border-[#D5DFE9] bg-[#06182C] px-3.5 py-2.5 text-xs text-white shadow-lg">
                        <div className="font-semibold text-white">{item.name}</div>
                        <div className="mt-0.5 text-[11px] text-[#38BDF8]">{item.quadrant}</div>
                        <div className="mt-2 space-y-1 font-mono tabular-nums">
                          <div className="flex justify-between gap-5">
                            <span className="font-sans text-[#A9BED6]">上市家数</span>
                            <span>{item.listedCount} 家</span>
                          </div>
                          <div className="flex justify-between gap-5">
                            <span className="font-sans text-[#A9BED6]">集群总市值</span>
                            <span>{(item.marketCapBillion / 10).toFixed(2)} 万亿元</span>
                          </div>
                          <div className="flex justify-between gap-5">
                            <span className="font-sans text-[#A9BED6]">近3年营收CAGR</span>
                            <span className="text-[#38BDF8]">+{item.cagr3Yr}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
                <Scatter
                  data={filteredClusters}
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
                  {filteredClusters.map((entry) => {
                    const isSelected = entry.id === activeCluster.id;
                    return (
                      <Cell
                        key={entry.id}
                        fill={entry.color}
                        fillOpacity={isSelected ? 0.92 : 0.52}
                        stroke={isSelected ? '#06182C' : '#FFFFFF'}
                        strokeWidth={isSelected ? 2.5 : 1.5}
                      />
                    );
                  })}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          {/* Interactive Cluster Selector Strip (Ensures Easy Mobile & Desktop Drill-down) */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#E5ECF4] pt-3">
            {filteredClusters.map((cluster) => {
              const isSelected = cluster.id === activeCluster.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => setSelectedId(cluster.id)}
                  className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-[#0F52BA] bg-[#06182C] font-semibold text-white'
                      : 'border-[#D5DFE9] bg-[#F8FAFC] text-[#334155] hover:border-[#0F52BA]/60'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-xs"
                    style={{ backgroundColor: isSelected ? '#38BDF8' : cluster.color }}
                  />
                  <span>{cluster.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 5 Columns: Selected Cluster Analytical Dossier */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D5DFE9] bg-white p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs text-[#4E6077]">
              <span>赛道深析 · {activeCluster.quadrant}</span>
              <span className="font-mono font-semibold text-[#0F52BA] tabular-nums">
                CAGR +{activeCluster.cagr3Yr}%
              </span>
            </div>
            <h3 className="mt-1.5 text-xl font-bold text-[#06182C]">{activeCluster.name}</h3>

            {/* Tabular Metrics Grid */}
            <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[#E5ECF4] py-4">
              <div>
                <div className="text-[11px] text-[#64748B]">集群上市公司数</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-[#06182C] tabular-nums">
                  {activeCluster.listedCount}
                  <span className="ml-1 font-sans text-xs font-normal text-[#64748B]">家</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B]">集群合计总市值</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-[#0F52BA] tabular-nums">
                  {(activeCluster.marketCapBillion / 10).toFixed(2)}
                  <span className="ml-1 font-sans text-xs font-normal text-[#64748B]">万亿元</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B]">平均海外营收占比</div>
                <div className="mt-1 font-mono text-lg font-semibold text-[#0891B2] tabular-nums">
                  {activeCluster.overseasSharePct.toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B]">板块平均研发费率</div>
                <div className="mt-1 font-mono text-lg font-semibold text-[#8C6226] tabular-nums">
                  {activeCluster.rdRatioPct.toFixed(1)}%
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <div className="text-xs font-semibold text-[#06182C]">核心增长逻辑与全球化动向</div>
                <p className="mt-1 text-xs leading-relaxed text-[#4E6077]">
                  {activeCluster.driverSummary}
                </p>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#06182C]">代表性深圳上市龙头</div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0F52BA]">
                  {activeCluster.leaders.map((leader, idx) => (
                    <React.Fragment key={leader}>
                      <span>{leader}</span>
                      {idx < activeCluster.leaders.length - 1 && (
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
              外资银行授信与投行切入方案
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D8E5F2]">
              {activeCluster.bankWalletFocus}
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
