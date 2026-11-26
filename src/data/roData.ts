import {
  CaseStudy,
  FaqItem,
  MembraneSpec,
  ProcessStage,
  RegionalHub,
  ServiceItem,
  SolutionSystem,
  TelemetrySite,
  Testimonial,
} from '../types';

export const BRAND_ASSETS = {
  headerLogo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBm5T11RUsghHpxVWhAxkkyLDMbjMBv1h6KLuJqpnIm7KsmbjF1IxXvzeh9eXLvfZXCFQ3asOyozKWafQN3efAa6Iu9f3rFDFQKhhKFLX4gwWuP3UBT1vbEqsFnpE0qM22q__J5IAUOG4jA6OCg2zeECQgZRj9BmMAFLpSP05c2zcU67RzMSo5aThJSwAI-5kBVccUIBQXV9dbz1bADgc6yh_kzzBypm5ZFl8qWj8RoJ5CaoPiFu73B',
  footerLogo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDScGBVOZXSlAF5QgOfLYvsyTW38O16SrZEn7-1Xk3OqlLiwZ3BPoIA8FUQLceNe7FGBbvQddKevlMxg3raKekVLasWLvokh1l-6dUrqwKdIOCkW3gqox4_RfUIk4_3CRBuWzwqU27izYLNFZK9P-9Oeg6AlcRANCkOqYj777QhDCpDpCvKx_fIboM2JnvpdbCyCFbqavH9JPPHYkHpzN6AoyeUiYzeb_1iLdu1VRM8',
  phoneDisplay: '010-7126-3232',
  phoneTel: 'tel:010-7126-3232',
  officePhone: '010-7126-3232',
  fax: '031-314-2322',
  email: 'yjw2141@naver.com',
  address: '본사:경기도 시흥시 신현로 342 공장:경기도 화성시 정남면 괘랑2길 94-18',
};

export const TELEMETRY_SITES: TelemetrySite[] = [
  {
    id: 'hwaseong-402',
    code: 'SYS-ONLINE #402',
    name: '화성 반도체 소재 2라인 UPW',
    location: '경기 화성',
    uptime: '99.9%',
    statusLabel: '안정 가동 유지중',
    flowRate: '50 ~ 10,000 m³/day',
    tdsRejection: '99.5% 이상 지속',
    differentialPressure: '1.2 ~ 1.5 bar (정상)',
    dpNumeric: 1.32,
    recoveryRate: 78.4,
    temperatureC: 24.6,
    feedConductivity: 312,
    permeateConductivity: 1.4,
    lastCipDate: '2026-09-18',
    nextScheduledCip: '2026-12-20',
    dpHistory: [
      { day: '10/20', dp: 1.18, normalizedFlow: 100 },
      { day: '10/27', dp: 1.21, normalizedFlow: 99.4 },
      { day: '11/03', dp: 1.24, normalizedFlow: 98.9 },
      { day: '11/10', dp: 1.27, normalizedFlow: 98.3 },
      { day: '11/17', dp: 1.3, normalizedFlow: 97.9 },
      { day: '11/24', dp: 1.32, normalizedFlow: 97.6 },
    ],
  },
  {
    id: 'osong-108',
    code: 'SYS-ONLINE #108',
    name: '오송 바이오 GMP 정제수(PW) 1기',
    location: '충북 오송',
    uptime: '99.94%',
    statusLabel: 'GMP 규격 적합',
    flowRate: '240 m³/day (실시간 10.2 m³/h)',
    tdsRejection: '99.8% (TOC 7 ppb)',
    differentialPressure: '1.1 ~ 1.3 bar (정상)',
    dpNumeric: 1.16,
    recoveryRate: 75.0,
    temperatureC: 22.1,
    feedConductivity: 245,
    permeateConductivity: 0.5,
    lastCipDate: '2026-10-12',
    nextScheduledCip: '2027-01-12',
    dpHistory: [
      { day: '10/20', dp: 1.08, normalizedFlow: 100 },
      { day: '10/27', dp: 1.1, normalizedFlow: 99.7 },
      { day: '11/03', dp: 1.12, normalizedFlow: 99.5 },
      { day: '11/10', dp: 1.13, normalizedFlow: 99.2 },
      { day: '11/17', dp: 1.15, normalizedFlow: 99.0 },
      { day: '11/24', dp: 1.16, normalizedFlow: 98.8 },
    ],
  },
  {
    id: 'gwangyang-315',
    code: 'SYS-ONLINE #315',
    name: '광양 발전 플랜트 SWRO + ERD',
    location: '전남 광양',
    uptime: '99.85%',
    statusLabel: '고효율 ERD 가동',
    flowRate: '4,800 m³/day',
    tdsRejection: '99.7% (해수 원수)',
    differentialPressure: '1.4 ~ 1.8 bar (정상)',
    dpNumeric: 1.54,
    recoveryRate: 46.2,
    temperatureC: 18.4,
    feedConductivity: 48200,
    permeateConductivity: 145,
    lastCipDate: '2026-08-30',
    nextScheduledCip: '2026-12-05',
    dpHistory: [
      { day: '10/20', dp: 1.38, normalizedFlow: 100 },
      { day: '10/27', dp: 1.42, normalizedFlow: 99.1 },
      { day: '11/03', dp: 1.46, normalizedFlow: 98.4 },
      { day: '11/10', dp: 1.49, normalizedFlow: 97.6 },
      { day: '11/17', dp: 1.52, normalizedFlow: 97.1 },
      { day: '11/24', dp: 1.54, normalizedFlow: 96.7 },
    ],
  },
];

export const CERTIFICATIONS = [
  { icon: 'verified', accent: 'primary', label: 'ISO 9001 (품질경영)' },
  { icon: 'eco', accent: 'tertiary', label: 'ISO 14001 (환경경영)' },
  { icon: 'water', accent: 'primary', label: 'K-Water 수처리 기술 인증' },
  { icon: 'engineering', accent: 'tertiary', label: '산업통상자원부 NET 신기술' },
  { icon: 'health_and_safety', accent: 'primary', label: 'NSF / ANSI 61 공인' },
] as const;

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01. 전처리 유닛',
    title: 'Sand / 활성탄 필터',
    subtitle: '부유물질 및 잔류염소 제거',
    metric: 'SDI < 3.0 유지',
    accent: 'neutral',
    details:
      '다층 여과(MMF) 및 활성탄(ACF) 여과탑을 통해 원수 내 콜로이드, 탁도, 잔류 염소를 선제 제거하여 RO 멤브레인의 산화 손상과 초기 막힘을 방지합니다.',
    sensors: ['탁도계 (NTU)', '잔류염소 ORP 센서', '전후단 차압 스위치'],
    targetSpec: '탁도 < 0.5 NTU / 잔류염소 < 0.05 ppm',
  },
  {
    step: '02. 정밀 여과',
    title: '마이크로 카트리지',
    subtitle: '미세 부유 입자 최종 차단',
    metric: '1~5 μm 미세입자 포집',
    accent: 'neutral',
    details:
      '안티스케일런트(스케일 방지제) 정밀 약품 주입 직후 1~5 μm 절대 여과 등급 카트리지 필터를 통과시켜 고압 펌프 임펠러와 멤브레인 스페이서를 보호합니다.',
    sensors: ['하우징 차압 트랜스미터', '약품 정량 주입 펄스 카운터'],
    targetSpec: '교체 기준 차압 ΔP ≤ 1.0 bar',
  },
  {
    step: '03. 고압 펌프 가압',
    title: 'High-Pressure Skid',
    subtitle: '삼투압 극복 및 에너지 회수',
    metric: '압력 15~65 bar 제어',
    accent: 'primary',
    details:
      'VFD 인버터 제어 다단 원심 고압 펌프와 에너지 회수 장치(ERD)를 연동하여 수온 및 원수 TDS 변동에 따라 최적의 운전 압력을 자동 추종합니다.',
    sensors: ['인버터 주파수(Hz)', '토출 압력계(PT)', '진동/전류 모니터링'],
    targetSpec: '펌프 효율 ≥ 82% / 소비전력 28% 저감',
  },
  {
    step: '04. 막 분리 공정',
    title: '1st & 2nd Pass RO',
    subtitle: '고염제거 나권형 멤브레인',
    metric: 'TDS 99.8% 제거율',
    accent: 'primary',
    details:
      '2단(2-Pass) 배열 및 농축수 2-Stage 회수 설계로 이온성 물질, 실리카, 유기물(TOC)을 99.8% 이상 배제하고 설계 회수율을 일정하게 유지합니다.',
    sensors: ['단별 차압(ΔP)', '생산수/농축수 전자유량계', '온라인 전도도계'],
    targetSpec: '투과수 전도도 < 2.0 μS/cm (2-Pass 기준)',
  },
  {
    step: '05. 고순도 폴리싱',
    title: 'EDI 초순수 시스템',
    subtitle: '무약품 연속 전기탈이온',
    metric: '비저항 18.2 MΩ·cm',
    accent: 'tertiary',
    details:
      '전기탈이온(EDI) 스택과 UV 살균기, 서브마이크론 멤브레인 필터를 결합하여 산·알칼리 재생 약품 없이 반도체 및 바이오 등급 초순수를 연속 생산합니다.',
    sensors: ['초순수 비저항계 (MΩ·cm)', '실리카 분석기', '온라인 TOC 분석기'],
    targetSpec: '비저항 ≥ 18.0 MΩ·cm / TOC < 10 ppb',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'turnkey',
    icon: 'precision_manufacturing',
    accent: 'primary',
    title: '산업용 RO 설비 턴키 구축',
    description:
      '공장 유휴 부지와 공정에 최적화된 스키드(Skid) 및 컨테이너형 RO 플랜트 맞춤 설계 및 현장 감리 시공.',
    linkLabel: '스마트 스키드 솔루션',
    targetRoute: 'ro-solutions',
    deliverables: ['3D 배관·P&ID 공정 설계', 'SUS316L/PVDF 스키드 제작', '현장 시운전 및 성능 보증'],
  },
  {
    id: 'cip',
    icon: 'cleaning_services',
    accent: 'tertiary',
    title: 'RO 멤브레인 화학 세정(CIP)',
    description:
      '오염 물질 분석(스케일, 바이오필름, 유기물)을 통한 맞춤 알칼리/산성 약품 세정 및 막 투수율 재생 서비스.',
    linkLabel: '정밀 CIP 클리닝',
    targetRoute: 'maintenance-om',
    deliverables: ['파울링 샘플 부검(Autopsy)', '온사이트 이동식 CIP 펌핑', '세정 전후 정규화 리포트'],
  },
  {
    id: 'monitoring',
    icon: 'sensors',
    accent: 'primary',
    title: '24/7 원격 수질 모니터링',
    description:
      'IoT 센서 기반 유량, 전기전도도(TDS), 전후단 차압(ΔP), 수온 데이터를 클라우드로 수집 및 이상 징후 조기 알림.',
    linkLabel: '클라우드 SaaS 원격관제',
    targetRoute: 'maintenance-om',
    deliverables: ['ASTM D4516 유량 정규화', '차압 급상승 조기 경보', '월간 운전 KPI 리포트'],
  },
  {
    id: 'consumables',
    icon: 'swap_horizontal_circle',
    accent: 'primary',
    title: '소모품 & 부품 정기 교체',
    description:
      '정품 멤브레인(Dow, Toray 등), 마이크로 카트리지, 안티스케일런트(스케일 방지제)의 주기적 납품 및 교체 작업.',
    linkLabel: '정기 소모품 케어',
    targetRoute: 'specs-docs',
    deliverables: ['정품 멤브레인 직공급', '베셀 O-링/인젝터 점검', 'LSI 기반 약품 주입량 튜닝'],
  },
  {
    id: 'retrofit',
    icon: 'upgrade',
    accent: 'tertiary',
    title: '노후 RO 플랜트 리트로핏',
    description:
      '에너지 회수장치(ERD) 증설, 고효율 인버터 펌프 교체, 배관 라인 재설계로 가동 효율 극대화 및 탄소 배출 저감.',
    linkLabel: '에너지 최적화 개보수',
    targetRoute: 'ro-solutions',
    deliverables: ['에너지 소비 진단 및 ROI 산출', '무정전 단계별 라인 절체', 'PLC 제어 로직 고도화'],
  },
  {
    id: 'emergency',
    icon: 'emergency',
    accent: 'primary',
    title: '긴급 출동 O&M',
    description:
      '예기치 못한 플랜트 다운 시 이동식 모바일 RO 트럭 급파 및 전문 엔지니어 4시간 내 현장 파견 긴급 지원.',
    linkLabel: '24/7 모바일 순수 지원',
    targetRoute: 'support',
    deliverables: ['모바일 컨테이너 RO 급파', '예비 펌프·인버터 긴급 교체', '24시간 핫라인 직통 대응'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-h',
    industry: '반도체·전자',
    badge: '생산 수량 98.5% 복원',
    client: '반도체 부품 H사 (경기 화성)',
    issue: '실리카(SiO₂) 및 무기물 스케일링으로 인한 2단 RO 차압 2.8 bar 급상승 이슈.',
    action: '특수 킬레이트제 투입 온사이트 CIP',
    savings: '막 교체 비용 6,500만원 절약',
    bottomMetric: 'ΔP 복원: 2.8 bar → 1.2 bar',
    bottomStatus: '정상 가동',
    beforeStats: [
      { label: '2단 차압 (ΔP)', value: '2.8 bar (한계 초과)' },
      { label: '정규화 투과 유량', value: '64.2% (급감)' },
      { label: '생산수 전도도', value: '14.8 μS/cm' },
    ],
    afterStats: [
      { label: '2단 차압 (ΔP)', value: '1.2 bar (정상)' },
      { label: '정규화 투과 유량', value: '98.5% 복원' },
      { label: '생산수 전도도', value: '1.3 μS/cm' },
    ],
    engineeringSummary:
      '원수 내 콜로이달 실리카 농도 상승 및 기존 스케일 방지제 희석비 오류로 2단 후단 베셀에 규산염 침전이 발생했습니다. 35°C 가온 고pH 킬레이트 순환 세정과 산성 린스를 순차 적용해 8시간 만에 멤브레인 48본을 전량 복원했습니다.',
  },
  {
    id: 'case-d',
    industry: '제약·바이오',
    badge: '미생물 생균수 Zero 달성',
    client: '제약·바이오 D사 (충북 오송)',
    issue: 'RO 투과수 바이오파울링 및 미생물막 형성으로 의약품 주사용수(WFI) 기준 미달 위기.',
    action: 'FDA 승인 과초산 살균 및 순환 세정',
    savings: 'GMP 검증 기준 100% 충족',
    bottomMetric: 'TOC 수치: 8 ppb 이하 달성',
    bottomStatus: 'GMP 승인 완료',
    beforeStats: [
      { label: 'TOC (총유기탄소)', value: '62 ppb (경고)' },
      { label: '생균수 (CFU/100mL)', value: '18 CFU' },
      { label: '1단 차압 (ΔP)', value: '2.1 bar' },
    ],
    afterStats: [
      { label: 'TOC (총유기탄소)', value: '7.4 ppb (적합)' },
      { label: '생균수 (CFU/100mL)', value: '0 CFU (불검출)' },
      { label: '1단 차압 (ΔP)', value: '1.1 bar' },
    ],
    engineeringSummary:
      '위생용 스테인리스 루프(Sanitary Loop)와 RO 1차 막 계면에서 바이오필름 증식이 관찰되었습니다. 비산화성 바이오필름 박리제와 과초산(PAA) 기반 저온 살균 프로토콜을 적용하고, 열수 살균형 멤브레인으로 부분 업그레이드하여 정기 GMP 실사를 통과했습니다.',
  },
  {
    id: 'case-p',
    industry: '발전·해수담수화',
    badge: '소비 전력 28% 절감',
    client: '발전 플랜트 P사 (전남 광양)',
    issue: '해수담수화(SWRO) 설비의 높은 펌프 전력비 및 잦은 고압배관 진동 문제.',
    action: 'PX 에너지 회수장비(ERD) 도입 리트로핏',
    savings: '연 1억 2천만원 전력비 절감',
    bottomMetric: '에너지 회수율: 96%',
    bottomStatus: '고효율 인증',
    beforeStats: [
      { label: '원수 비에너지 소비', value: '4.1 kWh/m³' },
      { label: '에너지 회수율', value: '미적용 (0%)' },
      { label: '배관 진동 속도', value: '7.4 mm/s' },
    ],
    afterStats: [
      { label: '원수 비에너지 소비', value: '2.95 kWh/m³' },
      { label: '에너지 회수율', value: '96.0%' },
      { label: '배관 진동 속도', value: '1.8 mm/s' },
    ],
    engineeringSummary:
      '고압 농축수(62 bar)의 잔여 압력을 대기압으로 버리던 기존 스로틀 밸브 구조를 Isobaric Pressure Exchanger(PX)와 부스터 펌프 조합으로 개조했습니다. 동시에 서지 탱크와 VFD 램프 제어를 적용해 배관 진동과 연간 전력 비용을 대폭 낮췄습니다.',
  },
  {
    id: 'case-f',
    industry: '식품·정밀화학',
    badge: '회수율 82% 상향 및 폐수 절감',
    client: '식품음료 L사 (충남 천안)',
    issue: '지하수 원수 계절별 경도 상승으로 인한 CaCO₃ 스케일 및 농축수 배출량 과다.',
    action: '3-Stage 배열 변경 및 고회수용 멤브레인 교체',
    savings: '연간 원수·하수 비용 4,800만원 절감',
    bottomMetric: '시스템 회수율: 68% → 82%',
    bottomStatus: '안정 운영중',
    beforeStats: [
      { label: '시스템 회수율', value: '68%' },
      { label: '월간 CIP 횟수', value: '월 2회' },
      { label: '농축수 배출량', value: '160 m³/day' },
    ],
    afterStats: [
      { label: '시스템 회수율', value: '82%' },
      { label: '월간 CIP 횟수', value: '분기 1회' },
      { label: '농축수 배출량', value: '90 m³/day' },
    ],
    engineeringSummary:
      '원수 칼슘 경도와 알칼리도 변동에 대응하기 위해 인산염계/폴리머 복합 스케일 방지제 정밀 도징과 농축수 재순환 루프를 신설했습니다. 음료 배합수 규격(TDS < 10 ppm)을 유지하면서 폐수 배출량을 43% 줄였습니다.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    initial: '이',
    accent: 'primary',
    quote:
      '“RO 멤브레인 차압이 며칠 만에 급상승해 생산 라인이 멈출 뻔했는데, 4시간 만에 긴급 출동해 원인인 실리카 스케일을 정밀 세정으로 완벽히 제거해 주셨습니다. 멤브레인 전량 교체 비용을 아낄 수 있었습니다.”',
    name: '이진우 공장장',
    company: '정밀화학 S사 설비운영팀',
  },
  {
    initial: '박',
    accent: 'tertiary',
    quote:
      '“24/7 원격 모니터링 시스템을 도입한 이후, 엔지니어가 직접 오지 않아도 미세한 플럭스 저하나 온도 변화에 따른 스케일링 전조 증상을 미리 알려주어 정기 보전 계획을 세우기가 훨씬 수월해졌습니다.”',
    name: '박성현 수석연구원',
    company: '바이오의약 C사 생산기술본부',
  },
  {
    initial: '최',
    accent: 'primary',
    quote:
      '“기존 타사 시공 노후 RO 설비의 잦은 고장 때문에 골머리를 앓았는데, 귀사의 컨설팅을 통해 펌프와 에너지회수장치 교체만으로 전력 소비를 25% 이상 줄일 수 있었습니다.”',
    name: '최원석 플랜트 디렉터',
    company: '식품제조 D사 기술인프라팀',
  },
  {
    initial: '김',
    accent: 'tertiary',
    quote:
      '“무료 현장 수질 진단부터 리포트 수준이 타사와 차원이 달랐습니다. 주기적인 소통으로 장치 설비에 대한 책임감을 느낄 수 있었습니다.”',
    name: '김도형 팀장',
    company: '반도체 소재 K사 환경안전팀',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'RO 멤브레인의 적정 교체 주기와 세정(CIP) 주기는 어떻게 되나요?',
    answer:
      '원수의 탁도 및 전처리 상태에 따라 상이하나, 일반적으로 표준 CIP 세정 주기는 3~6개월(정규 투과유량이 10~15% 감소하거나 정규 차압이 15% 상승할 때)입니다. 적기에 올바른 약품으로 CIP를 시행할 경우 멤브레인 모듈 수명은 평균 3~5년까지 무리 없이 연장됩니다.',
    defaultOpen: true,
  },
  {
    id: 'faq-2',
    question: '기존에 타사에서 설치한 노후 RO 설비도 유지보수 및 원격 모니터링이 가능한가요?',
    answer:
      '네, 가능합니다. 하이드로퓨어의 스마트 원격 진단 킷(Retrofit IoT Gateway)은 기존 계측기나 PLC 브랜드와 무관하게 4-20mA, Modbus 신호를 수집하여 즉시 연동됩니다. 배관 노후도 진단 및 펌프 효율 분석을 거쳐 리트로핏 솔루션도 함께 제안해 드립니다.',
  },
  {
    id: 'faq-3',
    question: '수질 오염이나 급작스러운 차압(ΔP) 상승 시 긴급 대응 시간은 얼마나 걸리나요?',
    answer:
      '수도권 및 중부권(충청/오송/화성 등 주요 산업단지)의 경우 접수 후 2~4시간 이내 엔지니어 긴급 현장 도착을 원칙으로 합니다. 남부권 역시 권역별 파트너 거점을 통해 신속 출동하며, 설비 셧다운 위험 시 비상 모바일 순수 공급 유닛을 병행 투입합니다.',
  },
  {
    id: 'faq-4',
    question: '현장 수질 정밀 진단 및 견적 산출 시 별도의 출장 비용이 발생하나요?',
    answer:
      '아닙니다. 산업 플랜트 대상 1회차 현장 정밀 진단(원수 분석, 막오염 지수 SDI 측정, 운전 차압 점검, O&M 최적화 진단 리포트 발송)은 전액 무료로 제공됩니다. 하단의 무료 진단 신청 양식을 작성해주시면 담당 엔지니어가 사전 연락 후 방문 일정을 조율합니다.',
  },
];

export const SOLUTION_SYSTEMS: SolutionSystem[] = [
  {
    id: 'upw-2pass',
    category: '반도체 · 전자 · 정밀화학',
    name: 'UPW-2P 초순수 2-Pass RO + EDI 스키드',
    capacityRange: '50 ~ 10,000 m³/day',
    targetQuality: '비저항 18.2 MΩ·cm / TOC < 5 ppb',
    recoveryRange: '75 ~ 85%',
    summary:
      '초미세 반도체 세정 및 디스플레이 공정용 고순도 초순수 패키지. 탈기막(MDG)과 2단 역삼투, EDI 연속 탈이온을 일체형 스키드로 구성합니다.',
    keyModules: ['2-Pass 고염제거 BWRO', '용존산소 제거 탈기막(MDG)', '무약품 연속 EDI 스택'],
    applications: ['웨이퍼 린스 공정', '이차전지 전해액 제조', '고압 보일러 급수'],
  },
  {
    id: 'pharma-sanitary',
    category: '제약 · 바이오 GMP',
    name: 'Sanitary PW / WFI 열수살균 위생 RO',
    capacityRange: '20 ~ 1,500 m³/day',
    targetQuality: 'USP/EP Purified Water · 생균수 0 CFU',
    recoveryRange: '70 ~ 80%',
    summary:
      '사각지대(Dead-leg) 없는 SUS316L 오비탈 용접 배관과 85°C 열수 살균(Hot Water Sanitization) 대응 멤브레인으로 GMP 밸리데이션을 완벽 지원합니다.',
    keyModules: ['열수 살균용 멤브레인', '위생용 Tri-Clamp 사양', 'IQ/OQ/PQ 밸리데이션 문서'],
    applications: ['주사용수(WFI) 전처리', '세포 배양 배지 제조', '바이오 의약품 세정수'],
  },
  {
    id: 'swro-erd',
    category: '발전 · 임해 플랜트',
    name: 'SWRO-PX 고효율 해수담수화 시스템',
    capacityRange: '500 ~ 25,000 m³/day',
    targetQuality: 'TDS < 300 ppm / 붕소(B) < 0.5 ppm',
    recoveryRange: '42 ~ 50%',
    summary:
      '고내압 Duplex 2205 스테인리스 배관과 Isobaric PX 에너지 회수장치를 기본 탑재하여 해수담수화 전력 소비량을 최대 28~35% 절감합니다.',
    keyModules: ['PX 압력교환식 에너지 회수장치', 'Super Duplex 고압 매니폴드', '고내압 SWRO 멤브레인'],
    applications: ['발전소 공정수·냉각수', '임해 공단 공업용수', '도서 지역 식수 플랜트'],
  },
  {
    id: 'zld-reuse',
    category: '폐수 재이용 · ESG',
    name: 'ZLD-RO 산업폐수 고회수 재이용 플랜트',
    capacityRange: '100 ~ 5,000 m³/day',
    targetQuality: '재이용률 ≥ 85% / 폐수 방류량 70% 감축',
    recoveryRange: '80 ~ 90%',
    summary:
      'UF 한외여과 전처리와 저오염(Low-Fouling) RO 멤브레인을 결합하여 방류수를 공정 용수로 재순환시켜 용수비와 폐수 위탁처리비를 동시에 절감합니다.',
    keyModules: ['가압식 PVDF UF 모듈', 'FR(파울링 저감) RO 멤브레인', '고농축 2차 회수 어레이'],
    applications: ['도금·표면처리 공정수 회수', '식품·제지 공정수 재이용', 'ESG 탄소·용수 감축'],
  },
];

export const MEMBRANE_SPECS: MembraneSpec[] = [
  {
    model: 'CW-BW30XFR-400',
    manufacturer: 'CleanWaterTech / FilmTec 호환',
    category: '고염제거 순수',
    diameter: '8인치 (8040)',
    activeArea: '400 ft² (37.2 m²)',
    permeateFlow: '43.5 m³/day',
    saltRejection: '99.7%',
    maxPressure: '41 bar',
    phRange: '2 ~ 11 (CIP 1 ~ 13)',
  },
  {
    model: 'CW-ULE-440i',
    manufacturer: 'CleanWaterTech / Toray 호환',
    category: '초저압 고유량',
    diameter: '8인치 (8040)',
    activeArea: '440 ft² (40.9 m²)',
    permeateFlow: '53.0 m³/day',
    saltRejection: '99.5%',
    maxPressure: '41 bar',
    phRange: '2 ~ 11 (CIP 1 ~ 12)',
  },
  {
    model: 'CW-SW30HRLE-400',
    manufacturer: 'CleanWaterTech / Marine Series',
    category: '해수담수화 SWRO',
    diameter: '8인치 (8040)',
    activeArea: '400 ft² (37.2 m²)',
    permeateFlow: '28.4 m³/day',
    saltRejection: '99.8%',
    maxPressure: '83 bar',
    phRange: '2 ~ 11 (CIP 1 ~ 13)',
  },
  {
    model: 'CW-SAN-8040HS',
    manufacturer: 'CleanWaterTech / Pharma Grade',
    category: '고온·위생용',
    diameter: '8인치 (Full-Fit)',
    activeArea: '365 ft² (33.9 m²)',
    permeateFlow: '34.1 m³/day',
    saltRejection: '99.6%',
    maxPressure: '41 bar',
    phRange: '3 ~ 10 (85°C 열수 살균 대응)',
  },
  {
    model: 'CW-BW30-4040',
    manufacturer: 'CleanWaterTech / Compact Skid',
    category: '고염제거 순수',
    diameter: '4인치 (4040)',
    activeArea: '85 ft² (7.9 m²)',
    permeateFlow: '9.1 m³/day',
    saltRejection: '99.5%',
    maxPressure: '41 bar',
    phRange: '2 ~ 11 (CIP 1 ~ 13)',
  },
];

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    region: '수도권 거점',
    centerName: '가산 · 화성 엔지니어링 센터',
    responseSla: '2시간 이내 현장 도착',
    coverage: '서울, 경기 남부(화성·평택·이천), 인천',
    mobileUnits: 4,
    leadEngineer: '정태호 상하수도기술사',
  },
  {
    region: '중부권 거점',
    centerName: '오송 · 천안 바이오·화학 지원팀',
    responseSla: '3시간 이내 현장 도착',
    coverage: '충북 오송·청주, 충남 천안·아산·대산',
    mobileUnits: 3,
    leadEngineer: '한승민 화공기술사',
  },
  {
    region: '영남 · 호남 거점',
    centerName: '울산 · 광양 플랜트 O&M 본부',
    responseSla: '4시간 이내 현장 도착',
    coverage: '전남 광양·여수, 울산·부산·구미 산업단지',
    mobileUnits: 3,
    leadEngineer: '윤재훈 수처리 수석엔지니어',
  },
];
