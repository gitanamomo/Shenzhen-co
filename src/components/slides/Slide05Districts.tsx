import React, { useState } from 'react';
import { SlideFrame } from '../SlideFrame';
import { SHENZHEN_DISTRICTS, DistrictData, SLIDES } from '../../data/reportData';

export const Slide05Districts: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('nanshan');

  const activeDistrict: DistrictData =
    SHENZHEN_DISTRICTS.find((d) => d.id === selectedId) ?? SHENZHEN_DISTRICTS[0];

  const getFillColor = (district: DistrictData, isSelected: boolean) => {
    if (isSelected) return '#0F52BA';
    if (district.listedCount >= 180) return '#163E6C';
    if (district.listedCount >= 75) return '#1E4E7F';
    if (district.listedCount >= 45) return '#275E94';
    return '#316CA3';
  };

  return (
    <SlideFrame
      slide={SLIDES[4]}
      sourceNote="深圳市各区统计公报及注册地上市公司口径汇总（含深汕及前海政策叠加区）"
    >
      <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
        {/* Left 7 Columns: Interactive Shenzhen Architectural District Map */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D5DFE9] bg-white p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#06182C] sm:text-base">
                深圳市各区上市公司空间集聚交互图谱
              </h3>
              <p className="mt-0.5 text-xs text-[#64748B]">
                点击地图板块或下方区域切换分析 · 南山、福田、宝安三区合计集聚全市 65.7% 上市公司
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
              <span className="flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#0F52BA]" />
                当前选中
              </span>
              <span className="flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#163E6C]" />
                高密度核
              </span>
              <span className="flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#316CA3]" />
                成长联动区
              </span>
            </div>
          </div>

          {/* Interactive Vector Map Stage */}
          <div className="relative mt-3 overflow-hidden rounded-lg bg-[#06182C] p-3 sm:p-4 fintech-grid-dark">
            <svg
              viewBox="0 0 600 325"
              className="h-[220px] w-full sm:h-[265px]"
              role="img"
              aria-label="深圳市各行政区上市公司分布交互地图"
            >
              {/* Subtle Pearl River Estuary & Shenzhen Bay water contour lines */}
              <path
                d="M 10 215 Q 70 250 118 292 T 235 284 T 380 264 T 585 275"
                fill="none"
                stroke="rgba(56, 189, 248, 0.22)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x="44"
                y="272"
                fill="rgba(148, 168, 192, 0.72)"
                fontSize="10"
                fontFamily="IBM Plex Mono"
              >
                PEARL RIVER ESTUARY
              </text>
              <text
                x="198"
                y="308"
                fill="rgba(56, 189, 248, 0.75)"
                fontSize="10"
                fontFamily="IBM Plex Mono"
              >
                SHENZHEN BAY — HONG KONG SAR CORRIDOR
              </text>

              {/* Cross-border Financial Corridor Links (Nanshan/Qianhai & Futian to HK) */}
              <line
                x1="162"
                y1="265"
                x2="190"
                y2="296"
                stroke="#38BDF8"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                opacity="0.7"
              />
              <line
                x1="245"
                y1="255"
                x2="256"
                y2="296"
                stroke="#38BDF8"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                opacity="0.7"
              />

              {/* District Polygons */}
              {SHENZHEN_DISTRICTS.map((district) => {
                const isSelected = district.id === activeDistrict.id;
                return (
                  <g
                    key={district.id}
                    onClick={() => setSelectedId(district.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(district.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${district.name}，上市公司${district.listedCount}家`}
                    className="cursor-pointer outline-none"
                  >
                    <path
                      d={district.path}
                      fill={getFillColor(district, isSelected)}
                      stroke={isSelected ? '#38BDF8' : 'rgba(255,255,255,0.28)'}
                      strokeWidth={isSelected ? 2.2 : 1}
                      className="transition-all duration-150 hover:brightness-115"
                    />
                    {/* District Name & Tabular Count */}
                    <text
                      x={district.cx}
                      y={district.cy - 4}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize={district.id === 'pingshan_guangming' ? '10.5' : '12'}
                      fontWeight="600"
                    >
                      {district.id === 'pingshan_guangming' ? '坪山·光明·东部' : district.name}
                    </text>
                    <text
                      x={district.cx}
                      y={district.cy + 13}
                      textAnchor="middle"
                      fill={isSelected ? '#BAE6FD' : '#94B4D4'}
                      fontSize="11"
                      fontFamily="IBM Plex Mono"
                      fontWeight="600"
                    >
                      {district.listedCount}家
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Horizontal Share Breakdown Bars */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SHENZHEN_DISTRICTS.map((district) => {
              const isSelected = district.id === activeDistrict.id;
              return (
                <button
                  key={district.id}
                  type="button"
                  onClick={() => setSelectedId(district.id)}
                  className={`rounded-md border px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'border-[#0F52BA] bg-[#EDF4FC]'
                      : 'border-[#E5ECF4] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-xs">
                    <span className="truncate font-semibold text-[#06182C]">{district.name}</span>
                    <span className="font-mono font-semibold text-[#0F52BA] tabular-nums shrink-0">
                      {district.listedCount}家
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{
                        width: `${Math.min(100, (district.listedCount / 220) * 100)}%`,
                        backgroundColor: isSelected ? '#0F52BA' : '#64748B',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 5 Columns: Selected District Intelligence Panel */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D5DFE9] bg-white p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs text-[#4E6077]">
              <span>区域产业集群透视</span>
              <span className="font-mono text-[#0F52BA] tabular-nums">
                占全市 {activeDistrict.shareListedPct}%
              </span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-2.5">
              <h3 className="text-xl font-bold text-[#06182C]">{activeDistrict.name}</h3>
              <span className="text-xs text-[#64748B]">{activeDistrict.english}</span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#0F52BA]">{activeDistrict.positioning}</p>

            {/* 3 Tabular KPI Metrics */}
            <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[#E5ECF4] py-4">
              <div>
                <div className="text-[11px] text-[#64748B]">上市公司</div>
                <div className="mt-1 font-mono text-xl font-semibold text-[#06182C] tabular-nums sm:text-2xl">
                  {activeDistrict.listedCount}
                  <span className="ml-0.5 font-sans text-[11px] font-normal text-[#64748B]">家</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B]">合计总市值</div>
                <div className="mt-1 font-mono text-xl font-semibold text-[#0F52BA] tabular-nums sm:text-2xl">
                  {activeDistrict.marketCapTrillion.toFixed(2)}
                  <span className="ml-0.5 font-sans text-[11px] font-normal text-[#64748B]">万亿</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B]">2024年GDP</div>
                <div className="mt-1 font-mono text-xl font-semibold text-[#0891B2] tabular-nums sm:text-2xl">
                  {activeDistrict.gdpBillion.toFixed(0)}
                  <span className="ml-0.5 font-sans text-[11px] font-normal text-[#64748B]">亿</span>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#06182C]">区域核心主导产业</div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#334155]">
                  {activeDistrict.dominantSectors.map((sector, idx) => (
                    <React.Fragment key={sector}>
                      <span>{sector}</span>
                      {idx < activeDistrict.dominantSectors.length - 1 && (
                        <span className="text-[#CBD5E1]" aria-hidden="true">
                          /
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#06182C]">辖区核心上市龙头</div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0F52BA]">
                  {activeDistrict.flagships.map((company, idx) => (
                    <React.Fragment key={company}>
                      <span>{company}</span>
                      {idx < activeDistrict.flagships.length - 1 && (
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
              外资银行大湾区网点与客群覆盖建议
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D8E5F2]">
              {activeDistrict.bankHubNote}
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
