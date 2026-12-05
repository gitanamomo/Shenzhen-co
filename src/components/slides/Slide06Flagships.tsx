import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Tooltip,
} from 'recharts';
import { ArrowUpDown } from 'lucide-react';
import { SlideFrame } from '../SlideFrame';
import {
  FLAGSHIP_COMPANIES,
  SZ_TOP50_BENCHMARK,
  FlagshipCompany,
  SLIDES,
} from '../../data/reportData';

type SectorFilter = '全部' | FlagshipCompany['sector'];
type SortKey = 'marketCapBillionRmb' | 'overseasRevPct' | 'rdRatioPct' | 'roePct';

export const Slide06Flagships: React.FC = () => {
  const [sectorFilter, setSectorFilter] = useState<SectorFilter>('全部');
  const [sortKey, setSortKey] = useState<SortKey>('marketCapBillionRmb');
  const [sortDesc, setSortDesc] = useState<boolean>(true);
  const [selectedId, setSelectedId] = useState<string>('byd');

  const filteredList = useMemo(() => {
    const base =
      sectorFilter === '全部'
        ? FLAGSHIP_COMPANIES
        : FLAGSHIP_COMPANIES.filter((c) => c.sector === sectorFilter);

    return [...base].sort((a, b) =>
      sortDesc ? b[sortKey] - a[sortKey] : a[sortKey] - b[sortKey],
    );
  }, [sectorFilter, sortKey, sortDesc]);

  const activeCompany: FlagshipCompany =
    filteredList.find((c) => c.id === selectedId) ??
    FLAGSHIP_COMPANIES.find((c) => c.id === selectedId) ??
    FLAGSHIP_COMPANIES[0];

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDesc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortDesc(true);
    }
  };

  const radarData = useMemo(() => {
    const clamp = (val: number) => Math.min(100, Math.max(15, Math.round(val)));
    return [
      {
        axis: 'ROE盈利',
        company: clamp((activeCompany.roePct / 32) * 100),
        benchmark: clamp((SZ_TOP50_BENCHMARK.roe / 32) * 100),
        rawCompany: `${activeCompany.roePct}%`,
        rawBench: `${SZ_TOP50_BENCHMARK.roe}%`,
      },
      {
        axis: '研发强度',
        company: clamp((activeCompany.rdRatioPct / 20) * 100),
        benchmark: clamp((SZ_TOP50_BENCHMARK.rdRatio / 20) * 100),
        rawCompany: `${activeCompany.rdRatioPct}%`,
        rawBench: `${SZ_TOP50_BENCHMARK.rdRatio}%`,
      },
      {
        axis: '出海占比',
        company: clamp(activeCompany.overseasRevPct),
        benchmark: clamp(SZ_TOP50_BENCHMARK.overseasRev),
        rawCompany: `${activeCompany.overseasRevPct}%`,
        rawBench: `${SZ_TOP50_BENCHMARK.overseasRev}%`,
      },
      {
        axis: '现金流健康',
        company: activeCompany.cashRatioScore,
        benchmark: SZ_TOP50_BENCHMARK.cashHealth,
        rawCompany: `${activeCompany.cashRatioScore}分`,
        rawBench: `${SZ_TOP50_BENCHMARK.cashHealth}分`,
      },
      {
        axis: 'ESG治理',
        company: activeCompany.esgScore,
        benchmark: SZ_TOP50_BENCHMARK.esg,
        rawCompany: `${activeCompany.esgScore}分`,
        rawBench: `${SZ_TOP50_BENCHMARK.esg}分`,
      },
    ];
  }, [activeCompany]);

  const sectors: SectorFilter[] = [
    '全部',
    '电子信息/ICT',
    '新能源与智驾',
    '医疗器械',
    '高端装备',
    '金融与物流',
  ];

  return (
    <SlideFrame
      slide={SLIDES[5]}
      sourceNote="各上市公司 2024 年报及 Wind 公开财务指标（点击表格任意行或列标题进行实时排序与多维对比）"
      headerRight={
        <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#E6ECF3] p-1">
          {sectors.map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setSectorFilter(sec)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                sectorFilter === sec
                  ? 'bg-[#06182C] text-white'
                  : 'text-[#4E6077] hover:text-[#06182C]'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
        {/* Left 8 Columns: High-Density Sortable Institutional Table */}
        <div className="flex flex-col rounded-lg border border-[#D5DFE9] bg-white p-4 sm:p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <h3 className="text-sm font-semibold text-[#06182C] sm:text-base">
              深圳十大标杆上市企业核心财务及全球化指标矩阵
            </h3>
            <span className="text-xs text-[#64748B]">
              共筛选 <span className="font-mono font-semibold text-[#06182C]">{filteredList.length}</span> 家 · 点击行切换右侧雷达
            </span>
          </div>

          <div className="flex-1 overflow-x-auto slide-scroll">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-y border-[#E2E8F0] bg-[#F8FAFC] text-[#4E6077]">
                  <th className="py-2.5 pl-3 pr-2 font-medium">企业名称 / 代码</th>
                  <th className="px-2 py-2.5 font-medium">行业板块</th>
                  <th className="px-2 py-2.5 text-right font-medium">
                    <button
                      type="button"
                      onClick={() => handleSort('marketCapBillionRmb')}
                      className={`inline-flex items-center gap-1 transition-colors hover:text-[#06182C] ${
                        sortKey === 'marketCapBillionRmb' ? 'font-semibold text-[#0F52BA]' : ''
                      }`}
                    >
                      <span>总市值(亿)</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-2 py-2.5 text-right font-medium">
                    <button
                      type="button"
                      onClick={() => handleSort('overseasRevPct')}
                      className={`inline-flex items-center gap-1 transition-colors hover:text-[#06182C] ${
                        sortKey === 'overseasRevPct' ? 'font-semibold text-[#0F52BA]' : ''
                      }`}
                    >
                      <span>出海占比</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-2 py-2.5 text-right font-medium">
                    <button
                      type="button"
                      onClick={() => handleSort('rdRatioPct')}
                      className={`inline-flex items-center gap-1 transition-colors hover:text-[#06182C] ${
                        sortKey === 'rdRatioPct' ? 'font-semibold text-[#0F52BA]' : ''
                      }`}
                    >
                      <span>研发费率</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="py-2.5 pl-2 pr-3 text-right font-medium">
                    <button
                      type="button"
                      onClick={() => handleSort('roePct')}
                      className={`inline-flex items-center gap-1 transition-colors hover:text-[#06182C] ${
                        sortKey === 'roePct' ? 'font-semibold text-[#0F52BA]' : ''
                      }`}
                    >
                      <span>ROE</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF3F8]">
                {filteredList.map((company) => {
                  const isSelected = company.id === activeCompany.id;
                  return (
                    <tr
                      key={company.id}
                      onClick={() => setSelectedId(company.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#EAF2FC]'
                          : 'hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <td className="py-2.5 pl-3 pr-2">
                        <div className="font-semibold text-[#06182C]">{company.name}</div>
                        <div className="font-mono text-[11px] text-[#64748B] tabular-nums">
                          {company.ticker} · {company.exchange}
                        </div>
                      </td>
                      <td className="px-2 py-2.5 text-[#4E6077]">{company.sector}</td>
                      <td className="px-2 py-2.5 text-right font-mono font-semibold text-[#06182C] tabular-nums">
                        {company.marketCapBillionRmb.toLocaleString()}
                      </td>
                      <td className="px-2 py-2.5 text-right font-mono tabular-nums">
                        <span
                          className={
                            company.overseasRevPct >= 30
                              ? 'font-semibold text-[#0891B2]'
                              : 'text-[#334155]'
                          }
                        >
                          {company.overseasRevPct.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-2 py-2.5 text-right font-mono text-[#334155] tabular-nums">
                        {company.rdRatioPct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 pl-2 pr-3 text-right font-mono font-semibold text-[#0F52BA] tabular-nums">
                        {company.roePct.toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 4 Columns: Multi-Dimensional Radar Benchmark */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D5DFE9] bg-white p-5 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between text-xs text-[#4E6077]">
              <span>五维竞争力雷达对比</span>
              <span className="font-mono text-[#0F52BA]">{activeCompany.ticker}</span>
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <h3 className="text-xl font-bold text-[#06182C]">{activeCompany.name}</h3>
              <span className="text-xs text-[#64748B]">
                年营收 <span className="font-mono font-semibold text-[#06182C]">{activeCompany.revenueBillionRmb}</span> 亿
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#0891B2]">
              {activeCompany.bankRelationshipTag}
            </p>

            {/* Radar Chart */}
            <div className="mt-2 h-[225px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="52%" outerRadius="74%" data={radarData}>
                  <PolarGrid stroke="#DCE4EE" />
                  <PolarAngleAxis
                    dataKey="axis"
                    tick={{ fill: '#334155', fontSize: 11, fontWeight: 500 }}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const pt = payload[0].payload;
                      return (
                        <div className="rounded-lg border border-[#D5DFE9] bg-[#06182C] px-3 py-2 text-xs text-white shadow-lg">
                          <div className="font-semibold text-[#38BDF8]">{pt.axis}</div>
                          <div className="mt-1 font-mono tabular-nums">
                            {activeCompany.name}: {pt.rawCompany}
                          </div>
                          <div className="font-mono text-[#94A8C0] tabular-nums">
                            深圳Top50均值: {pt.rawBench}
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Radar
                    name="深圳Top50均值"
                    dataKey="benchmark"
                    stroke="#94A3B8"
                    strokeDasharray="4 3"
                    fill="#94A3B8"
                    fillOpacity={0.14}
                  />
                  <Radar
                    name={activeCompany.name}
                    dataKey="company"
                    stroke="#0F52BA"
                    strokeWidth={2}
                    fill="#0F52BA"
                    fillOpacity={0.28}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-center gap-5 text-[11px] text-[#4E6077]">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#0F52BA]" />
                {activeCompany.name}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#94A3B8]" />
                深圳 Top50 均值
              </span>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-[#06182C] p-4 text-white">
            <div className="text-[11px] font-medium text-[#38BDF8]">
              外资银行客户切入洞察 · Coverage Note
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D8E5F2]">
              {activeCompany.keyInsight}
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
