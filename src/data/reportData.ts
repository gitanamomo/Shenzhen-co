export interface SlideMeta {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  englishSubtitle: string;
  theme: 'dark' | 'light';
}

export const SLIDES: SlideMeta[] = [
  {
    id: 'cover',
    index: '01',
    shortTitle: '封面',
    title: '深圳市上市公司及重点产业发展分析',
    englishSubtitle: 'Shenzhen Listed Companies & Key Industry Development Briefing',
    theme: 'dark',
  },
  {
    id: 'macro',
    index: '02',
    shortTitle: '宏观全景',
    title: '资本市场“深圳板块”宏观规模与研发动能',
    englishSubtitle: 'Macro Panorama & Capital Market Expansion (2019–2025E)',
    theme: 'light',
  },
  {
    id: 'tiers',
    index: '03',
    shortTitle: '板块分层',
    title: '多层次上市结构与市值梯度分布',
    englishSubtitle: 'Multi-Tier Exchange Distribution & Market Cap Stratification',
    theme: 'light',
  },
  {
    id: 'clusters',
    index: '04',
    shortTitle: '20+8产业',
    title: '“20+8”重点产业集群规模与成长象限',
    englishSubtitle: 'Strategic Emerging Industry Clusters: Scale vs. Growth Matrix',
    theme: 'light',
  },
  {
    id: 'districts',
    index: '05',
    shortTitle: '空间布局',
    title: '区域集聚格局：南山—福田—宝安多核联动',
    englishSubtitle: 'Spatial Agglomeration Across Shenzhen Core Districts',
    theme: 'light',
  },
  {
    id: 'leaders',
    index: '06',
    shortTitle: '龙头画像',
    title: '核心标杆上市公司财务稳健度与出海特征',
    englishSubtitle: 'Flagship Listed Enterprises: Financial Health & Global Footprint',
    theme: 'light',
  },
  {
    id: 'crossborder',
    index: '07',
    shortTitle: '出海跨境',
    title: '深圳龙头出海浪潮与深港跨境金融机遇测算',
    englishSubtitle: 'Going-Global Expansion & Cross-Border Banking Wallet Simulator',
    theme: 'light',
  },
  {
    id: 'strategy',
    index: '08',
    shortTitle: '银行策略',
    title: '外资银行大湾区重点客群深耕策略与行动路线',
    englishSubtitle: 'Foreign Bank Institutional Coverage & Strategic Action Roadmap',
    theme: 'dark',
  },
];

export const ASSETS = {
  coverSkyline: '/src/assets/images/shenzhen_bay_skyline_1796471967500.jpg',
  closingCorridor: '/src/assets/images/gba_maritime_corridor_1796471968247.jpg',
};

// Slide 02: Macro historical trend (2019-2025E)
export interface MacroYearPoint {
  year: string;
  aShareCount: number;
  overseasCount: number;
  totalCount: number;
  totalMarketCapTrillion: number; // RMB Trillion
  rdIntensityPct: number; // % of GDP
  gdpTrillion: number;
}

export const MACRO_TREND_DATA: MacroYearPoint[] = [
  { year: '2019', aShareCount: 299, overseasCount: 112, totalCount: 411, totalMarketCapTrillion: 11.4, rdIntensityPct: 4.93, gdpTrillion: 2.69 },
  { year: '2020', aShareCount: 335, overseasCount: 120, totalCount: 455, totalMarketCapTrillion: 16.1, rdIntensityPct: 5.46, gdpTrillion: 2.77 },
  { year: '2021', aShareCount: 374, overseasCount: 129, totalCount: 503, totalMarketCapTrillion: 16.9, rdIntensityPct: 5.49, gdpTrillion: 3.07 },
  { year: '2022', aShareCount: 405, overseasCount: 136, totalCount: 541, totalMarketCapTrillion: 14.3, rdIntensityPct: 5.81, gdpTrillion: 3.24 },
  { year: '2023', aShareCount: 418, overseasCount: 143, totalCount: 561, totalMarketCapTrillion: 14.9, rdIntensityPct: 6.46, gdpTrillion: 3.46 },
  { year: '2024', aShareCount: 424, overseasCount: 148, totalCount: 572, totalMarketCapTrillion: 16.8, rdIntensityPct: 6.52, gdpTrillion: 3.68 },
  { year: '2025E', aShareCount: 438, overseasCount: 156, totalCount: 594, totalMarketCapTrillion: 18.2, rdIntensityPct: 6.65, gdpTrillion: 3.89 },
];

export const MACRO_KPIS = [
  {
    label: '境内外上市公司总数',
    value: '572',
    unit: '家',
    delta: '+11家 YoY',
    context: 'A股 424家 · 港股及海外 148家',
  },
  {
    label: '境内外总市值规模',
    value: '16.8',
    unit: '万亿元',
    delta: '+12.8% YoY',
    context: '稳居全国大中城市第二位',
  },
  {
    label: '研发投入占GDP比重',
    value: '6.52',
    unit: '%',
    delta: '+0.06 pct',
    context: '企业研发占比超 93%，连续十年领跑',
  },
  {
    label: '战略性新兴产业占比',
    value: '42.3',
    unit: '%',
    delta: '+1.4 pct',
    context: '2024年增加值突破 1.55 万亿元',
  },
];

// Slide 03: Multi-Tier Exchange & Market Cap Stratification
export interface MarketTierItem {
  id: string;
  name: string;
  count: number;
  sharePct: number;
  marketCapTrillion: number;
  avgOverseasRevPct: number;
  medianPe: number;
  color: string;
  keyFocus: string;
  representatives: string[];
  bankingOpportunity: string;
}

export const EXCHANGE_TIERS: MarketTierItem[] = [
  {
    id: 'gem',
    name: '深交所创业板',
    count: 178,
    sharePct: 31.1,
    marketCapTrillion: 3.45,
    avgOverseasRevPct: 34.2,
    medianPe: 31.5,
    color: '#0F52BA',
    keyFocus: '高端制造、医疗器械、工控自动化、消费电子精密组件',
    representatives: ['迈瑞医疗', '汇川技术', '欣旺达', '亿纬锂能(湾)', '稳健医疗'],
    bankingOpportunity: '跨境并购融资、欧洲/东南亚设厂项目银团、多币种司库外汇套保',
  },
  {
    id: 'main',
    name: 'A股主板',
    count: 171,
    sharePct: 29.9,
    marketCapTrillion: 6.72,
    avgOverseasRevPct: 28.6,
    medianPe: 18.4,
    color: '#0A2240',
    keyFocus: '新能源汽车整车、金融保险、现代物流、通信设备龙头',
    representatives: ['比亚迪', '中国平安', '招商银行', '顺丰控股', '立讯精密', '中兴通讯'],
    bankingOpportunity: '全球财资中心(GTC)现金池、境外绿色债券承销、供应链应收账款证券化',
  },
  {
    id: 'hk_overseas',
    name: '港股及美股/海外',
    count: 148,
    sharePct: 25.9,
    marketCapTrillion: 5.48,
    avgOverseasRevPct: 41.8,
    medianPe: 21.2,
    color: '#0891B2',
    keyFocus: '数字科技平台、生物医药创新药、跨境电商与智能硬件出海',
    representatives: ['腾讯控股', '富途控股', '优必选', '康方生物(湾)', '蓝思/瑞声生态'],
    bankingOpportunity: '离岸美元/港元俱乐部贷款、港股IPO基石与保荐协同、股权质押及结构性衍生品',
  },
  {
    id: 'star',
    name: '上交所科创板',
    count: 47,
    sharePct: 8.2,
    marketCapTrillion: 0.96,
    avgOverseasRevPct: 46.5,
    medianPe: 44.8,
    color: '#3B82F6',
    keyFocus: '新兴市场智能终端、集成电路设计、AI算力模组与工业软件',
    representatives: ['传音控股', '影石生态', '光峰科技', '峰岹科技', '亚辉龙'],
    bankingOpportunity: '新兴市场本币结算与NDF对冲、科创投贷联动、知识产权与跨境贸易融资',
  },
  {
    id: 'bse',
    name: '北交所专精特新',
    count: 28,
    sharePct: 4.9,
    marketCapTrillion: 0.19,
    avgOverseasRevPct: 22.4,
    medianPe: 27.6,
    color: '#64748B',
    keyFocus: '国家级专精特新“小巨人”、锂电负极材料、精密检测仪器',
    representatives: ['贝特瑞', '连城数控生态', '鼎智科技生态', '朗鸿科技生态'],
    bankingOpportunity: '核心企业上游供应链保理、低成本跨境直贷、成长期外汇锁定工具',
  },
];

export const MARKET_CAP_PYRAMID = [
  { tier: '千亿级以上领军', count: 24, shareCapPct: 64.2, avgOverseas: 38.5, bankPriority: '战略总行级直客 (Global Relationship)' },
  { tier: '300亿–1000亿中坚', count: 52, shareCapPct: 16.8, avgOverseas: 35.1, bankPriority: '大湾区核心成长客群 (Regional Core)' },
  { tier: '100亿–300亿高成长', count: 148, shareCapPct: 11.4, avgOverseas: 31.8, bankPriority: '出海专精特新猎手目标 (Mid-Cap Global)' },
  { tier: '100亿以下专精特新', count: 348, shareCapPct: 7.6, avgOverseas: 24.0, bankPriority: '依托核心链主批量获客 (Ecosystem Supply Chain)' },
];

// Slide 04: "20+8" Industry Clusters Matrix
export interface IndustryCluster {
  id: string;
  name: string;
  shortName: string;
  listedCount: number;
  marketCapBillion: number; // 千亿元 -> e.g. 54.2 = 5.42万亿
  cagr3Yr: number; // %
  overseasSharePct: number;
  rdRatioPct: number;
  quadrant: '核心压舱石' | '高增长引擎' | '前沿跃升赛道' | '稳健现金牛';
  color: string;
  leaders: string[];
  driverSummary: string;
  bankWalletFocus: string;
}

export const INDUSTRY_CLUSTERS: IndustryCluster[] = [
  {
    id: 'ict',
    name: '新一代电子信息与数字科技',
    shortName: '电子信息/ICT',
    listedCount: 164,
    marketCapBillion: 56.8,
    cagr3Yr: 11.4,
    overseasSharePct: 44.2,
    rdRatioPct: 9.8,
    quadrant: '核心压舱石',
    color: '#0A2240',
    leaders: ['腾讯控股', '立讯精密', '中兴通讯', '工业富联', '鹏鼎控股', '传音控股'],
    driverSummary: '端侧AI终端换机潮与AI服务器液冷/高速互联驱动全球订单扩容，海外交付基地加速向越南、印度、墨西哥延伸。',
    bankWalletFocus: '全球多币种资金归集、东南亚及墨西哥建厂银团、大额进出口外汇掉期。',
  },
  {
    id: 'nev',
    name: '新能源与智能网联汽车',
    shortName: '新能源与智驾',
    listedCount: 68,
    marketCapBillion: 23.4,
    cagr3Yr: 28.6,
    overseasSharePct: 33.8,
    rdRatioPct: 7.6,
    quadrant: '高增长引擎',
    color: '#0F52BA',
    leaders: ['比亚迪', '欣旺达', '贝特瑞', '星源材质', '德方纳米', '航盛生态'],
    driverSummary: '深圳登顶“新能源汽车第一城”，整车及锂电产业链加速在泰国、巴西、匈牙利本土化建厂，出海资本开支旺盛。',
    bankWalletFocus: '境外绿色银团贷款、ESG可持续发展挂钩债券(SLB)、欧洲/拉美经销商汽车金融合作。',
  },
  {
    id: 'ai_semi',
    name: '人工智能与半导体集成电路',
    shortName: 'AI与半导体',
    listedCount: 54,
    marketCapBillion: 14.2,
    cagr3Yr: 24.8,
    overseasSharePct: 29.4,
    rdRatioPct: 16.5,
    quadrant: '高增长引擎',
    color: '#0891B2',
    leaders: ['汇顶科技', '江波龙', '国民技术', '深南电路', '云天励飞', '奥比中光'],
    driverSummary: '国产算力芯片、存储模组及端侧AI视觉加速商业化落地，高研发投入与设备采购带来中长期并购与科创融资需求。',
    bankWalletFocus: '境内外研发中心跨境资金池、设备进口融资租赁联动、科创股权结构化融资。',
  },
  {
    id: 'medtech',
    name: '高端医疗器械与生物医药',
    shortName: '医疗器械/生科',
    listedCount: 46,
    marketCapBillion: 11.8,
    cagr3Yr: 16.2,
    overseasSharePct: 41.5,
    rdRatioPct: 11.2,
    quadrant: '高增长引擎',
    color: '#1D6FD8',
    leaders: ['迈瑞医疗', '新产业', '华大智造', '稳健医疗', '微芯生物', '信立泰'],
    driverSummary: '高端医学影像与体外诊断(IVD)已进入欧美主流医院体系，高频跨境收并购成为补齐海外渠道与技术的核心路径。',
    bankWalletFocus: '跨境并购过桥贷款(M&A Bridge)、欧元/美元应收账款保理、海外子公司现金管理。',
  },
  {
    id: 'robotics',
    name: '高端装备、工控与具身智能',
    shortName: '高端装备/机器人',
    listedCount: 52,
    marketCapBillion: 9.6,
    cagr3Yr: 21.4,
    overseasSharePct: 27.9,
    rdRatioPct: 10.4,
    quadrant: '前沿跃升赛道',
    color: '#2563EB',
    leaders: ['汇川技术', '大族激光', '优必选', '雷赛智能', '拓斯达生态', '中集集团'],
    driverSummary: '工控伺服系统国产替代深化，具身智能与人形机器人整机及灵巧手供应链在深圳形成全球最密集群。',
    bankWalletFocus: '海外工程保函与履约担保、欧洲技术型标的并购顾问、中长期固定资产银团。',
  },
  {
    id: 'low_altitude',
    name: '低空经济与商业航天',
    shortName: '低空经济/无人机',
    listedCount: 26,
    marketCapBillion: 4.8,
    cagr3Yr: 32.5,
    overseasSharePct: 38.0,
    rdRatioPct: 13.8,
    quadrant: '前沿跃升赛道',
    color: '#0EA5E9',
    leaders: ['顺丰控股(丰翼)', '中信海直', '道通科技', '深城交', '光启技术', '大疆生态链'],
    driverSummary: '深圳低空经济立法先行，消费级与工业级无人机占全球主导地位，低空物流与eVTOL商业化试飞领跑全国。',
    bankWalletFocus: '航空器及无人机队经营性租赁融资、基础设施专项债配资、出海专利保险协同。',
  },
  {
    id: 'finance_logistics',
    name: '现代金融与全球供应链服务',
    shortName: '金融与供应链',
    listedCount: 44,
    marketCapBillion: 36.2,
    cagr3Yr: 6.8,
    overseasSharePct: 18.6,
    rdRatioPct: 3.1,
    quadrant: '稳健现金牛',
    color: '#475569',
    leaders: ['中国平安', '招商银行', '顺丰控股', '中信证券', '平安银行', '怡亚通'],
    driverSummary: '深港金融互联互通与跨境电商物流枢纽构筑极强现金流底座，头部物流企业正加速航空货运及东南亚本土网络整合。',
    bankWalletFocus: '同业授信与金融市场做市、跨境债券承销与托管、全球航空机队跨境融资。',
  },
];

// Slide 05: Spatial Distribution Across Shenzhen Districts
export interface DistrictData {
  id: string;
  name: string;
  english: string;
  listedCount: number;
  marketCapTrillion: number;
  gdpBillion: number;
  shareListedPct: number;
  positioning: string;
  dominantSectors: string[];
  flagships: string[];
  bankHubNote: string;
  // Coordinates on stylized 600x340 Shenzhen map SVG
  cx: number;
  cy: number;
  path: string;
}

export const SHENZHEN_DISTRICTS: DistrictData[] = [
  {
    id: 'nanshan',
    name: '南山区',
    english: 'Nanshan District',
    listedCount: 216,
    marketCapTrillion: 7.42,
    gdpBillion: 950.1,
    shareListedPct: 37.8,
    positioning: '全球科创总部高地 · 上市密度全国第一区',
    dominantSectors: ['数字科技与软件', '高端医疗器械', '半导体芯片', '海洋与智能终端'],
    flagships: ['腾讯控股', '迈瑞医疗', '中兴通讯', '传音控股', '顺丰控股'],
    bankHubNote: '外资银行大湾区科技金融与财资中心首要阵地，前海—后海—高新园三核集聚超半数高市值民营科技龙头。',
    cx: 162,
    cy: 235,
    path: 'M 118 205 L 188 188 L 210 218 L 200 268 L 165 294 L 128 282 L 106 244 Z',
  },
  {
    id: 'futian',
    name: '福田区',
    english: 'Futian District',
    listedCount: 82,
    marketCapTrillion: 4.18,
    gdpBillion: 594.9,
    shareListedPct: 14.3,
    positioning: '金融总部核心区 · 河套深港科技创新合作区',
    dominantSectors: ['持牌金融机构', '大型央国企总部', '时尚消费与现代服务', '河套跨境科研'],
    flagships: ['中国平安', '招商银行', '中信证券', '平安银行', '深科技'],
    bankHubNote: '金融机构与大型央国企总部集中，重点拓展同业金融市场、境外发债承销及深港河套科研企业跨境账户。',
    cx: 245,
    cy: 232,
    path: 'M 210 218 L 278 212 L 284 252 L 238 265 L 200 268 Z',
  },
  {
    id: 'baoan',
    name: '宝安区',
    english: 'Baoan District',
    listedCount: 78,
    marketCapTrillion: 1.54,
    gdpBillion: 530.0,
    shareListedPct: 13.6,
    positioning: '先进制造与智能硬件基石 · 空港出海门户',
    dominantSectors: ['精密消费电子', '智能装备制造', '新能源电池模组', '跨境航空物流'],
    flagships: ['立讯精密', '鹏鼎控股', '欣旺达', '顺络电子', '大族激光'],
    bankHubNote: '出口导向型精密制造集群高度密集，客户在东南亚、墨西哥设厂需求高频，外汇避险与跨境银团渗透空间大。',
    cx: 112,
    cy: 145,
    path: 'M 55 96 L 145 84 L 178 134 L 188 188 L 118 205 L 74 176 L 52 135 Z',
  },
  {
    id: 'longgang',
    name: '龙岗区',
    english: 'Longgang District',
    listedCount: 46,
    marketCapTrillion: 1.18,
    gdpBillion: 515.4,
    shareListedPct: 8.0,
    positioning: 'ICT制造重镇 · 工业大区转型升级标杆',
    dominantSectors: ['ICT通信产业链', '低碳新能源', '跨境电商龙头', '智能家居硬件'],
    flagships: ['比亚迪电子生态', '深南电路', '兆驰股份', '赛维时代', '康冠科技'],
    bankHubNote: '依托ICT与跨境电商生态，切入亚马逊/独立站卖家多币种收款、海外仓供应链金融与设备技改融资。',
    cx: 356,
    cy: 152,
    path: 'M 282 114 L 408 98 L 434 152 L 402 198 L 328 202 L 280 176 Z',
  },
  {
    id: 'longhua',
    name: '龙华区',
    english: 'Longhua District',
    listedCount: 38,
    marketCapTrillion: 0.89,
    gdpBillion: 315.4,
    shareListedPct: 6.6,
    positioning: '数字经济核心区 · 高端工业互联网枢纽',
    dominantSectors: ['工业互联网与算力', '工控自动化', '医疗器械精密制造', '时尚数字消费'],
    flagships: ['工业富联', '汇川技术', '稳健医疗', '宝明科技', '银星智能生态'],
    bankHubNote: '头部工业制造与自动化龙头汇聚，聚焦应收账款买断型保理、跨国采购信用证及自动化产线绿色信贷。',
    cx: 232,
    cy: 148,
    path: 'M 178 134 L 245 102 L 282 114 L 280 176 L 278 212 L 210 218 L 188 188 Z',
  },
  {
    id: 'pingshan_guangming',
    name: '坪山·光明·前海/其他',
    english: 'Pingshan, Guangming & Luohu/Yantian',
    listedCount: 112,
    marketCapTrillion: 1.59,
    gdpBillion: 774.2,
    shareListedPct: 19.7,
    positioning: '新能源整车策源地 · 光明科学城 · 罗湖/盐田现代服务',
    dominantSectors: ['新能源汽车整车(坪山)', '超高清显示与新材料(光明)', '黄金珠宝与航运(罗湖/盐田)'],
    flagships: ['比亚迪(坪山)', '贝特瑞(光明)', '华星光电生态', '盐田港', '周大生'],
    bankHubNote: '坪山比亚迪全球总部与光明科学城构成高潜力增量池，叠加前海跨境金融先行政策，具备极高战略价值。',
    cx: 468,
    cy: 205,
    path: 'M 402 198 L 434 152 L 516 168 L 552 218 L 512 268 L 438 256 L 382 232 Z',
  },
];

// Slide 06: Flagship Enterprise Matrix & Radar Benchmark
export interface FlagshipCompany {
  id: string;
  name: string;
  ticker: string;
  exchange: '港股' | 'A股主板' | '创业板' | '科创板';
  sector: '电子信息/ICT' | '新能源与智驾' | '医疗器械' | '高端装备' | '金融与物流';
  marketCapBillionRmb: number;
  revenueBillionRmb: number;
  overseasRevPct: number;
  rdRatioPct: number;
  roePct: number;
  cashRatioScore: number; // 0-100 normalized for radar
  esgScore: number; // 0-100 normalized for radar
  bankRelationshipTag: string;
  keyInsight: string;
}

export const FLAGSHIP_COMPANIES: FlagshipCompany[] = [
  {
    id: 'tencent',
    name: '腾讯控股',
    ticker: '0700.HK',
    exchange: '港股',
    sector: '电子信息/ICT',
    marketCapBillionRmb: 3580,
    revenueBillionRmb: 660.3,
    overseasRevPct: 14.5,
    rdRatioPct: 10.6,
    roePct: 21.8,
    cashRatioScore: 96,
    esgScore: 88,
    bankRelationshipTag: '美元债常客 · 全球财资',
    keyInsight: '海外游戏与云业务加速扩张，拥有充沛离岸美元流动性与全球投资并购高频需求。',
  },
  {
    id: 'byd',
    name: '比亚迪',
    ticker: '002594.SZ',
    exchange: 'A股主板',
    sector: '新能源与智驾',
    marketCapBillionRmb: 885,
    revenueBillionRmb: 777.1,
    overseasRevPct: 28.4,
    rdRatioPct: 6.9,
    roePct: 24.5,
    cashRatioScore: 88,
    esgScore: 91,
    bankRelationshipTag: '海外建厂银团 · 绿色金融',
    keyInsight: '泰国、巴西、匈牙利基地密集投产，境外项目融资、拉美/欧洲本币外汇避险及绿色供应链金融潜力巨大。',
  },
  {
    id: 'cmb',
    name: '招商银行',
    ticker: '600036.SH',
    exchange: 'A股主板',
    sector: '金融与物流',
    marketCapBillionRmb: 980,
    revenueBillionRmb: 337.5,
    overseasRevPct: 6.2,
    rdRatioPct: 4.3,
    roePct: 15.1,
    cashRatioScore: 92,
    esgScore: 90,
    bankRelationshipTag: '同业金融市场 · 跨境托管',
    keyInsight: '境内外财富管理与离岸银行业务领跑股份行，具备高频外汇做市、同业拆借与境外债协同机会。',
  },
  {
    id: 'pingan',
    name: '中国平安',
    ticker: '601318.SH',
    exchange: 'A股主板',
    sector: '金融与物流',
    marketCapBillionRmb: 945,
    revenueBillionRmb: 1028.9,
    overseasRevPct: 5.4,
    rdRatioPct: 2.1,
    roePct: 13.8,
    cashRatioScore: 90,
    esgScore: 92,
    bankRelationshipTag: '全球资管配置 · 衍生品对冲',
    keyInsight: '庞大的险资全球配置需求，在外汇掉期、海外固收资产托管与ESG主题投资方面与外资行高度互补。',
  },
  {
    id: 'mindray',
    name: '迈瑞医疗',
    ticker: '300760.SZ',
    exchange: '创业板',
    sector: '医疗器械',
    marketCapBillionRmb: 312,
    revenueBillionRmb: 367.3,
    overseasRevPct: 43.8,
    rdRatioPct: 10.8,
    roePct: 31.2,
    cashRatioScore: 95,
    esgScore: 89,
    bankRelationshipTag: '跨境并购 · 全球现金池',
    keyInsight: '连续并购欧洲及北美诊断与医疗器械标的，全球50+子公司资金归集与欧元/美元套保需求极为成熟。',
  },
  {
    id: 'luxshare',
    name: '立讯精密',
    ticker: '002475.SZ',
    exchange: 'A股主板',
    sector: '电子信息/ICT',
    marketCapBillionRmb: 294,
    revenueBillionRmb: 268.8,
    overseasRevPct: 86.2,
    rdRatioPct: 3.4,
    roePct: 20.6,
    cashRatioScore: 84,
    esgScore: 85,
    bankRelationshipTag: '东南亚产线融资 · 供应链保理',
    keyInsight: '全球消费电子与汽车线束核心制造龙头，越南/印度/德国多地交付，极度依赖外资行跨境应收保理与美元授信。',
  },
  {
    id: 'inovance',
    name: '汇川技术',
    ticker: '300124.SZ',
    exchange: '创业板',
    sector: '高端装备',
    marketCapBillionRmb: 178,
    revenueBillionRmb: 37.1,
    overseasRevPct: 12.6,
    rdRatioPct: 8.9,
    roePct: 18.4,
    cashRatioScore: 87,
    esgScore: 86,
    bankRelationshipTag: '欧洲匈牙利基地 · 工业出海',
    keyInsight: '工控自动化与新能源汽车电驱双龙头，正加速推进欧洲匈牙利工厂与海外渠道本土化布局。',
  },
  {
    id: 'sfholding',
    name: '顺丰控股',
    ticker: '002352.SZ',
    exchange: 'A股主板',
    sector: '金融与物流',
    marketCapBillionRmb: 215,
    revenueBillionRmb: 284.4,
    overseasRevPct: 24.8,
    rdRatioPct: 1.4,
    roePct: 11.2,
    cashRatioScore: 86,
    esgScore: 87,
    bankRelationshipTag: 'A+H双平台 · 东南亚物流整合',
    keyInsight: '完成港股二次上市并整合嘉里物流，东南亚及国际空运货运网络带来高频多币种结算与飞机融资需求。',
  },
  {
    id: 'zte',
    name: '中兴通讯',
    ticker: '000063.SZ',
    exchange: 'A股主板',
    sector: '电子信息/ICT',
    marketCapBillionRmb: 168,
    revenueBillionRmb: 121.3,
    overseasRevPct: 31.5,
    rdRatioPct: 19.8,
    roePct: 13.6,
    cashRatioScore: 89,
    esgScore: 88,
    bankRelationshipTag: '海外电信保函 · 算力出海',
    keyInsight: '全球电信设备与算力基建核心供应商，对亚非拉及中东地区项目履约保函、出口买方信贷依赖度高。',
  },
  {
    id: 'transsion',
    name: '传音控股',
    ticker: '688036.SH',
    exchange: '科创板',
    sector: '电子信息/ICT',
    marketCapBillionRmb: 112,
    revenueBillionRmb: 68.7,
    overseasRevPct: 98.4,
    rdRatioPct: 3.7,
    roePct: 28.9,
    cashRatioScore: 91,
    esgScore: 82,
    bankRelationshipTag: '新兴市场小币种结算 · NDF对冲',
    keyInsight: '非洲及南亚智能机绝对龙头，近100%海外收入，亟需外资行在非洲、南亚、拉美提供小币种清算与汇率锁定。',
  },
];

export const SZ_TOP50_BENCHMARK = {
  roe: 16.5,
  rdRatio: 7.2,
  overseasRev: 34.0,
  cashHealth: 82,
  esg: 80,
};

// Slide 07: Overseas Revenue Expansion by Region (RMB 100B / 千亿元)
export interface OverseasRegionYear {
  year: string;
  asean: number;
  europe: number;
  americas: number;
  mea: number; // Middle East & Africa
  otherAsia: number;
}

export const OVERSEAS_EXPANSION_DATA: OverseasRegionYear[] = [
  { year: '2020', asean: 2.9, europe: 4.1, americas: 4.6, mea: 1.4, otherAsia: 2.8 },
  { year: '2021', asean: 3.6, europe: 4.8, americas: 5.1, mea: 1.8, otherAsia: 3.2 },
  { year: '2022', asean: 4.4, europe: 5.4, americas: 5.2, mea: 2.3, otherAsia: 3.5 },
  { year: '2023', asean: 5.3, europe: 6.1, americas: 5.0, mea: 2.9, otherAsia: 3.9 },
  { year: '2024', asean: 6.5, europe: 6.9, americas: 5.3, mea: 3.6, otherAsia: 4.4 },
  { year: '2025E', asean: 7.9, europe: 7.8, americas: 5.5, mea: 4.4, otherAsia: 4.9 },
];

// Slide 08: Foreign Bank Coverage Strategy Pillars
export interface StrategyPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  targetSegments: string[];
  coreProducts: { name: string; detail: string }[];
  kpi2026: string;
  priorityDistricts: string;
}

export const STRATEGY_PILLARS: StrategyPillar[] = [
  {
    id: 'crossborder',
    index: '01',
    title: '中企出海全球网络护航',
    subtitle: 'Global Corridor & Multi-Currency Treasury',
    targetSegments: ['新能源整车及锂电出海龙头', '电子信息/精密制造东南亚布局企业', '新兴市场智能终端及跨境电商'],
    coreProducts: [
      { name: '全球财资中心(GTC)与跨国现金池', detail: '依托前海与香港双枢纽，实现本外币一体化资金归集与日间透支。' },
      { name: '东盟/欧洲/拉美本土建厂银团', detail: '利用外资行海外分行网络提供当地货币固定资产贷款及税务合规联动。' },
      { name: '新兴市场小币种FX与NDF对冲', detail: '针对巴西雷亚尔、泰铢、匈牙利福林、非洲货币提供定制化汇率锁汇。' },
    ],
    kpi2026: '目标覆盖 85+ 深圳出海核心上市母公司及海外子公司账户',
    priorityDistricts: '南山高新园 · 宝安空港 · 坪山新能源基地',
  },
  {
    id: 'industry_ibd',
    index: '02',
    title: '“20+8”硬科技投商行联动',
    subtitle: 'Sector-Focused CIB & Cross-Border M&A',
    targetSegments: ['医疗器械与IVD出海领军', '半导体/AI算力高研发科创板企业', '高端工控与具身智能专精特新'],
    coreProducts: [
      { name: '跨境并购顾问与过桥银团(M&A)', detail: '协助迈瑞式龙头收购欧洲/北美医疗、精密制造及渠道标的。' },
      { name: '离岸债券承销(美元债/点心债)', detail: '把握美元利率拐点与港股/A+H二次上市窗口，承销投资级与可转债。' },
      { name: '链主驱动型数字化供应链金融', detail: '围绕比亚迪、立讯、顺丰等核心链主，批量渗透北交所与创业板上游。' },
    ],
    kpi2026: '牵头落地 12+ 笔大湾区硬科技跨境银团与境外发债交易',
    priorityDistricts: '南山后海 · 龙华数字经济区 · 光明科学城',
  },
  {
    id: 'esg_gba',
    index: '03',
    title: '深港绿色金融与ESG转型赋能',
    subtitle: 'Green Transition Finance & GBA Wealth Synergy',
    targetSegments: ['欧盟碳关税(CBAM)及新电池法相关出口企业', '低碳能源与储能上市集团', '高净值创始人家族办公室'],
    coreProducts: [
      { name: '可持续发展挂钩贷款(SLL)与绿色债', detail: '将利率优惠与碳排放强度、绿电比例挂钩，降低欧洲市场合规成本。' },
      { name: '深港“跨境理财通”与创始人私行联动', detail: '联动企业主境内外股权激励(ESOP)托管、家族信托及全球资产配置。' },
      { name: '绿色贸易融资与碳资产质押创新', detail: '为锂电、光伏及电动商用车出口提供经国际认证的绿色信用证额度。' },
    ],
    kpi2026: '绿色及转型金融信贷余额占比提升至深圳对公总组合的 30%+',
    priorityDistricts: '福田金融总部 · 前海深港合作区 · 河套合作区',
  },
];
