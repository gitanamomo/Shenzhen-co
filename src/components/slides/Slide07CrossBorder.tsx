import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { SlideFrame } from '../SlideFrame';
import { OVERSEAS_EXPANSION_DATA, SLIDES } from '../../data/reportData';

type CorridorKey = 'asean' | 'europe' | 'latam_mea';

interface CorridorConfig {
  id: CorridorKey;
  label: string;
  syndicateBps: number; // yield factor
  fxBps: number;
  esgBps: number;
  tradeBps: number;
  highlightNote: string;
}

const CORRIDORS: CorridorConfig[] = [
  {
    id: 'asean',
    label: '东南亚 / 东盟',
    syndicateBps: 0.0085,
    fxBps: 0.0042,
    esgBps: 0.0038,
    tradeBps: 0.0055,
    highlightNote: '泰国/越南/马来西亚建厂密集，多币种现金池与当地货币银团收益权重最高。',
  },
  {
    id: 'europe',
    label: '欧洲 / 匈牙利',
    syndicateBps: 0.0075,
    fxBps: 0.0048,
    esgBps: 0.0062,
    tradeBps: 0.0041,
    highlightNote: '受欧盟碳关税及新电池法驱动，绿色银团与可持续发展挂钩债券(SLB)溢价突出。',
  },
  {
    id: 'latam_mea',
    label: '拉美 / 中东非',
    syndicateBps: 0.0092,
    fxBps: 0.0068,
    esgBps: 0.0032,
    tradeBps: 0.0058,
    highlightNote: '巴西、墨西哥与中东非洲汇率波动大，小币种 NDF 套保与贸易买方信贷贡献显著。',
  },
];

export const Slide07CrossBorder: React.FC = () => {
  const [capexFlowM, setCapexFlowM] = useState<number>(350); // USD Million
  const [walletSharePct, setWalletSharePct] = useState<number>(25); // %
  const [corridorId, setCorridorId] = useState<CorridorKey>('asean');
  const [focusRegion, setFocusRegion] = useState<string | null>(null);

  const corridor = CORRIDORS.find((c) => c.id === corridorId) ?? CORRIDORS[0];

  const simulation = useMemo(() => {
    const share = walletSharePct / 100;
    const syndicate = capexFlowM * corridor.syndicateBps * share;
    const fx = capexFlowM * corridor.fxBps * share;
    const esg = capexFlowM * corridor.esgBps * share;
    const trade = capexFlowM * corridor.tradeBps * share;
    const total = syndicate + fx + esg + trade;

    return {
      total,
      breakdown: [
        { label: '境外项目银团与授信', value: syndicate, color: '#0A2240' },
        { label: '多币种司库与FX避险', value: fx, color: '#0F52BA' },
        { label: '绿色债与ESG挂钩贷', value: esg, color: '#0891B2' },
        { label: '跨境贸易与供应链融资', value: trade, color: '#B4833E' },
      ],
    };
  }, [capexFlowM, walletSharePct, corridor]);

  const regionSeries = [
    { key: 'asean', name: '东盟/东南亚', color: '#0F52BA' },
    { key: 'europe', name: '欧洲市场', color: '#0A2240' },
    { key: 'americas', name: '美洲市场', color: '#3B82F6' },
    { key: 'mea', name: '中东及非洲', color: '#0891B2' },
    { key: 'otherAsia', name: '其他亚太', color: '#94A3B8' },
  ];

  return (
    <SlideFrame
      slide={SLIDES[6]}
      sourceNote="深圳重点上市科技与制造龙头海外分部收入统计（单位：千亿元人民币）及外资行对公产品钱包模型"
    >
      <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
        {/* Left 7 Columns: Regional Overseas Revenue Expansion Stacked Bar */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D5DFE9] bg-white p-4 sm:p-5 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#06182C] sm:text-base">
                  深圳核心上市企业海外营收区域演进 (2020–2025E)
                </h3>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  从单一欧美出口转向“东盟 + 欧洲 + 拉美中东”多元本土化产能布局，2025E 海外营收突破 3.05 万亿元
                </p>
              </div>
              <div className="font-mono text-xs font-semibold text-[#0F52BA] tabular-nums">
                5年 CAGR +14.1%
              </div>
            </div>

            {/* Interactive Region Spotlight Legend */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {regionSeries.map((r) => {
                const active = focusRegion === r.key;
                return (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => setFocusRegion(active ? null : r.key)}
                    className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#06182C] bg-[#06182C] text-white'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#4E6077] hover:border-[#0F52BA]/60'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-xs"
                      style={{ backgroundColor: r.color }}
                    />
                    <span>{r.name}</span>
                  </button>
                );
              })}
              {focusRegion && (
                <button
                  type="button"
                  onClick={() => setFocusRegion(null)}
                  className="px-2 py-1 text-[11px] text-[#0F52BA] underline-offset-2 hover:underline"
                >
                  重置高亮
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 h-[255px] w-full flex-1 sm:h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={OVERSEAS_EXPANSION_DATA}
                margin={{ top: 10, right: 12, left: -12, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5ECF4" vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#4E6077', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#4E6077', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  axisLine={false}
                  tickLine={false}
                  unit="千亿"
                />
                <Tooltip
                  cursor={{ fill: 'rgba(15, 82, 186, 0.05)' }}
                  content={({ active, payload, label }) => {
                    if (!active || !payload?.length) return null;
                    const row = payload[0].payload;
                    const sum = (
                      row.asean +
                      row.europe +
                      row.americas +
                      row.mea +
                      row.otherAsia
                    ).toFixed(1);
                    return (
                      <div className="rounded-lg border border-[#D5DFE9] bg-[#06182C] px-3.5 py-2.5 text-xs text-white shadow-lg">
                        <div className="font-mono font-semibold text-[#38BDF8]">
                          {label} · 合计 {sum} 千亿元
                        </div>
                        <div className="mt-1.5 space-y-1 font-mono tabular-nums">
                          <div className="flex justify-between gap-5">
                            <span className="font-sans text-[#A9BED6]">东盟/东南亚</span>
                            <span>{row.asean.toFixed(1)} 千亿</span>
                          </div>
                          <div className="flex justify-between gap-5">
                            <span className="font-sans text-[#A9BED6]">欧洲市场</span>
                            <span>{row.europe.toFixed(1)} 千亿</span>
                          </div>
                          <div className="flex justify-between gap-5">
                            <span className="font-sans text-[#A9BED6]">美洲市场</span>
                            <span>{row.americas.toFixed(1)} 千亿</span>
                          </div>
                          <div className="flex justify-between gap-5">
                            <span className="font-sans text-[#A9BED6]">中东及非洲</span>
                            <span>{row.mea.toFixed(1)} 千亿</span>
                          </div>
                          <div className="flex justify-between gap-5">
                            <span className="font-sans text-[#A9BED6]">其他亚太</span>
                            <span>{row.otherAsia.toFixed(1)} 千亿</span>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
                {regionSeries.map((r, idx) => (
                  <Bar
                    key={r.key}
                    dataKey={r.key}
                    stackId="region"
                    fill={r.color}
                    fillOpacity={focusRegion && focusRegion !== r.key ? 0.22 : 0.95}
                    barSize={32}
                    radius={idx === regionSeries.length - 1 ? [3, 3, 0, 0] : [0, 0, 0, 0]}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Key Regional Growth Strip */}
          <div className="mt-3 grid grid-cols-3 gap-3 border-t border-[#E5ECF4] pt-3 text-xs">
            <div>
              <span className="text-[#64748B]">东盟 5 年增幅</span>
              <div className="mt-0.5 font-mono text-base font-semibold text-[#0F52BA] tabular-nums">
                +172.4%
              </div>
            </div>
            <div>
              <span className="text-[#64748B]">中东非 5 年增幅</span>
              <div className="mt-0.5 font-mono text-base font-semibold text-[#0891B2] tabular-nums">
                +214.3%
              </div>
            </div>
            <div>
              <span className="text-[#64748B]">香港司库辐射占比</span>
              <div className="mt-0.5 font-mono text-base font-semibold text-[#06182C] tabular-nums">
                68.5%
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Fintech Interactive Cross-Border Banking Wallet Simulator */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D5DFE9] bg-white p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs text-[#4E6077]">
              <span>动态交互测算工具</span>
              <span className="font-mono text-[#0F52BA]">Wallet Estimator</span>
            </div>
            <h3 className="mt-1 text-base font-bold text-[#06182C] sm:text-lg">
              单家出海龙头跨境金融收益池测算
            </h3>

            {/* Corridor Selector */}
            <div className="mt-3.5">
              <div className="text-xs font-medium text-[#4E6077]">目标出海业务走廊</div>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {CORRIDORS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCorridorId(item.id)}
                    className={`rounded-md border px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      corridorId === item.id
                        ? 'border-[#0F52BA] bg-[#06182C] text-white'
                        : 'border-[#D5DFE9] bg-[#F8FAFC] text-[#334155] hover:border-[#0F52BA]/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="capex-slider" className="font-medium text-[#334155]">
                    年度海外资本开支及跨境流规模
                  </label>
                  <span className="font-mono font-semibold text-[#06182C] tabular-nums">
                    USD {capexFlowM}M
                  </span>
                </div>
                <input
                  id="capex-slider"
                  type="range"
                  min={50}
                  max={1000}
                  step={25}
                  value={capexFlowM}
                  onChange={(e) => setCapexFlowM(Number(e.target.value))}
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#DCE4EE] accent-[#0F52BA]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#7A8BA0]">
                  <span>$50M (中坚出海)</span>
                  <span>$500M (千亿龙头)</span>
                  <span>$1,000M (全球巨头)</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="share-slider" className="font-medium text-[#334155]">
                    本行目标跨境钱包份额 (Wallet Share)
                  </label>
                  <span className="font-mono font-semibold text-[#0F52BA] tabular-nums">
                    {walletSharePct}%
                  </span>
                </div>
                <input
                  id="share-slider"
                  type="range"
                  min={10}
                  max={45}
                  step={5}
                  value={walletSharePct}
                  onChange={(e) => setWalletSharePct(Number(e.target.value))}
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#DCE4EE] accent-[#0891B2]"
                />
              </div>
            </div>

            {/* Real-Time Output Readout */}
            <div className="mt-5 rounded-lg bg-[#06182C] p-4 text-white">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-[#94A8C0]">预估年度对公综合净收益</span>
                <span className="font-mono text-2xl font-semibold text-[#38BDF8] tabular-nums">
                  USD {simulation.total.toFixed(2)}M
                </span>
              </div>

              {/* Proportional Stack Bar */}
              <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                {simulation.breakdown.map((b) => (
                  <div
                    key={b.label}
                    style={{
                      width: `${(b.value / simulation.total) * 100}%`,
                      backgroundColor: b.color === '#0A2240' ? '#38BDF8' : b.color,
                    }}
                    className="h-full transition-all duration-200"
                  />
                ))}
              </div>

              <div className="mt-3.5 space-y-2 text-xs">
                {simulation.breakdown.map((b) => (
                  <div key={b.label} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-[#CBD9E8]">
                      <span
                        className="h-2 w-2 rounded-xs"
                        style={{
                          backgroundColor: b.color === '#0A2240' ? '#38BDF8' : b.color,
                        }}
                      />
                      {b.label}
                    </span>
                    <span className="font-mono font-medium text-white tabular-nums">
                      ${b.value.toFixed(2)}M
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#4E6077]">
            <span className="font-semibold text-[#06182C]">走廊特征：</span>
            {corridor.highlightNote}
          </p>
        </div>
      </div>
    </SlideFrame>
  );
};
