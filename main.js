const state = {
  locale: localStorage.getItem("lumacore-locale") || "zh",
  theme: document.documentElement.dataset.theme || "light",
  solutionFilters: {
    industry: "all",
    scene: "all",
    type: "all",
    query: "",
    sort: "featured",
  },
  caseIndustry: "all",
  compare: [],
  faqQuery: "",
  insightTab: "news",
  searchQuery: "",
};

const params = new URLSearchParams(window.location.search);
const allowedIndustries = new Set(["all", "new-energy", "medical", "semiconductor", "aerospace"]);
const allowedScenes = new Set(["all", "assembly", "machining", "inspection"]);
const allowedTypes = new Set(["all", "cell", "inspection", "machining", "system"]);
const allowedSorts = new Set(["featured", "newest", "popular"]);
const allowedTabs = new Set(["news", "thoughts", "downloads"]);

if (params.get("lang") === "en") state.locale = "en";
if (allowedIndustries.has(params.get("industry"))) state.solutionFilters.industry = params.get("industry");
if (allowedScenes.has(params.get("scene"))) state.solutionFilters.scene = params.get("scene");
if (allowedTypes.has(params.get("type"))) state.solutionFilters.type = params.get("type");
if (allowedSorts.has(params.get("sort"))) state.solutionFilters.sort = params.get("sort");
if (allowedIndustries.has(params.get("case"))) state.caseIndustry = params.get("case");
if (allowedTabs.has(params.get("tab"))) state.insightTab = params.get("tab");
if (typeof params.get("q") === "string" && params.get("q")) state.solutionFilters.query = params.get("q");

const copy = {
  zh: {
    brandTag: "Precision Systems for Emerging Industry",
    navSolutions: "解决方案",
    navCases: "客户案例",
    navTech: "技术能力",
    navAbout: "关于我们",
    navInsights: "新闻中心",
    navContact: "联系我们",
    searchButton: "智能搜索",
    themeToggleLight: "日间模式",
    themeToggleDark: "夜间模式",
    localeButton: "EN",
    ctaQuote: "立即询价",
    heroEyebrow: "EMERGING MANUFACTURING SYSTEM",
    heroTitle: "为高标准产业链打造更快落地的精密制造能力",
    heroDescription:
      "覆盖精密加工、自动化装配、质量检测与全球交付，让新能源、医疗器械、半导体和航空航天项目从样件验证一路顺滑迈向量产。",
    ctaExplore: "了解解决方案",
    ctaDiscuss: "获取项目报价",
    heroCardLabel: "FLAGSHIP CELL",
    heroCardTitle: "柔性电驱总成装配岛",
    heroCardDescription: "模块化工位在 48 小时内切换工艺，支持多品类并线生产。",
    heroMetricPrecision: "定位精度",
    heroMetricYield: "量产良率",
    heroLabLabel: "LIVE FACTORY DATA",
    heroDataRamp: "项目爬坡周期",
    heroDataDelivery: "年度交付模组",
    heroDataCountries: "服务国家",
    commandEyebrow: "OPERATING PRINCIPLES",
    commandTitle: "把复杂制造项目拆成可沟通、可验证、可复制的执行单元",
    commandCard1Title: "行业场景优先",
    commandCard1Text: "从行业约束、应用场景和量产目标切入，而不是先推单一设备。",
    commandCard2Title: "交付节奏可视化",
    commandCard2Text: "把需求校准、样机验证、FAT 和量产爬坡拆成客户能实时理解的里程碑。",
    commandCard3Title: "质量体系前置",
    commandCard3Text: "在方案阶段同步考虑追溯、认证、审厂与合规，减少后期返工。",
    trustEyebrow: "TRUST SIGNALS",
    trustTitle: "把可信交付转化为可以快速理解的数据语言",
    solutionsEyebrow: "SOLUTIONS CENTER",
    solutionsTitle: "按行业与场景组织产品，而不是仅仅罗列设备",
    solutionsDescription: "结合站内搜索、实时筛选与参数对比，帮助客户在 3 次点击内定位适配方案。",
    filterSearchLabel: "搜索",
    filterIndustryLabel: "行业",
    filterSceneLabel: "场景",
    filterTypeLabel: "类型",
    sortLabel: "排序",
    compareEyebrow: "COMPARE",
    compareTitle: "参数对比",
    clearCompare: "清空",
    compareEmpty: "最多勾选 4 个方案进行参数对比。",
    techEyebrow: "TECHNOLOGY CAPABILITY",
    techTitle: "研发、制造、品控与交付，用完整链路定义硬实力",
    techDescription: "从实验室验证到产线爬坡，我们把关键节点拆成可追踪、可证明、可复用的能力模块。",
    processEyebrow: "DELIVERY FLOW",
    certEyebrow: "QUALITY STACK",
    casesEyebrow: "CASE LIBRARY",
    casesTitle: "让客户成果成为说服下一位客户的最好证据",
    casesDescription: "用行业标签、挑战拆解、成果数据和项目周期，快速构建可信度。",
    aboutEyebrow: "ABOUT US",
    aboutTitle: "从工艺工程师文化出发，形成面向未来制造的组织能力",
    aboutDescription: "这里不仅展示企业简介，也呈现发展里程碑、使命愿景和关键团队。",
    aboutStory:
      "曜科智造成立于 2012 年，起步于高精度夹治具研发，现已成长为面向新能源、医疗器械、半导体与航空航天的制造系统供应商。",
    timelineEyebrow: "TIMELINE",
    insightsEyebrow: "INSIGHTS & RESOURCES",
    insightsTitle: "让官网从静态名片升级为持续生长的知识库",
    insightsDescription: "企业新闻、行业洞察与下载中心统一收纳，为 SEO 和销售转化提供长期资产。",
    conversionEyebrow: "PROJECT CONVERSION",
    conversionTitle: "如果你已经有目标节拍、工艺边界或交付期限，我们可以直接进入方案校准",
    conversionDescription: "适合正在准备打样、量产切换、产线升级或海外项目导入的团队。",
    conversionPrimary: "提交项目需求",
    conversionSecondary: "先看解决方案",
    contactEyebrow: "CONTACT & INQUIRY",
    contactTitle: "让询盘入口始终可见，也让填写动作尽量轻量",
    contactDescription: "提供在线留言、业务部门联系方式、FAQ 搜索和附件上传能力。",
    contactInfoTitle: "联系信息",
    contactPrimaryCta: "发起项目咨询",
    faqTitle: "常见问题",
    faqSearchLabel: "搜索 FAQ",
    formTitle: "在线留言",
    fieldName: "姓名",
    fieldCompany: "公司名称",
    fieldPhone: "联系电话",
    fieldEmail: "邮箱",
    fieldDemand: "需求描述",
    fieldAttachment: "附件上传",
    fieldIndustry: "所属行业",
    fieldTimeline: "预期时间",
    submitForm: "提交咨询",
    footerDescription: "以精密制造、自动化装配和质量系统能力，服务下一代高可靠产业链。",
    footerLegal: "ICP备案信息待补充 | 隐私政策 | 法律条款",
    floatingCta: "在线询价",
    askBarTitle: "在线咨询",
    askBarCopy: "告诉我们你的工艺目标、交付周期或认证要求",
    askBarAction: "预约项目沟通",
    searchEyebrow: "SEARCH",
    searchTitle: "跨方案、案例、资讯与 FAQ 的全站搜索",
    searchInputLabel: "输入关键词",
    quoteEyebrow: "PROJECT INQUIRY",
    quoteTitle: "告诉我们你的行业、目标节拍和关键约束",
    submitQuote: "获取报价",
    sortFeatured: "默认",
    sortNewest: "最新",
    sortPopular: "最热门",
    viewDetail: "查看详情",
    compareAction: "加入对比",
    compareRemove: "移出对比",
    compareHeaderMetric: "指标",
    searchPlaceholder: "搜索型号、行业或关键词…",
    faqPlaceholder: "搜索交期、认证、售后或物流问题…",
    globalSearchPlaceholder: "搜索产品名称、行业、认证、文章或常见问题…",
    searchGroupSolutions: "解决方案",
    searchGroupCases: "客户案例",
    searchGroupInsights: "资讯资源",
    searchGroupFaq: "常见问题",
    searchEmpty: "输入关键词后，将在解决方案、案例、资讯与 FAQ 中即时返回结果。",
    searchNoResults: "没有找到匹配项，试试行业名、产品型号或认证关键词。",
    compareLimit: "最多只能加入 4 个方案进行对比。",
    contactSuccess: "提交成功，我们将在 1 个工作日内与你联系。",
    quoteSuccess: "询价已提交，销售工程师会在 2 小时内与你确认需求。",
    compareSpecPrecision: "精度",
    compareSpecThroughput: "产能",
    compareSpecYield: "良率",
    compareSpecCertification: "认证",
  },
  en: {
    brandTag: "Precision Systems for Emerging Industry",
    navSolutions: "Solutions",
    navCases: "Cases",
    navTech: "Technology",
    navAbout: "About",
    navInsights: "Insights",
    navContact: "Contact",
    searchButton: "Search",
    themeToggleLight: "Light mode",
    themeToggleDark: "Dark mode",
    localeButton: "中文",
    ctaQuote: "Get Quote",
    heroEyebrow: "EMERGING MANUFACTURING SYSTEM",
    heroTitle: "Precision manufacturing systems built for high-standard supply chains",
    heroDescription:
      "From precision machining and automated assembly to quality inspection and global delivery, we help new-energy, medical, semiconductor, and aerospace programs scale from pilot to volume.",
    ctaExplore: "Explore Solutions",
    ctaDiscuss: "Request Proposal",
    heroCardLabel: "FLAGSHIP CELL",
    heroCardTitle: "Flexible E-Drive Assembly Cell",
    heroCardDescription: "Modular stations switch process setup in 48 hours and keep mixed-model production stable.",
    heroMetricPrecision: "Positioning",
    heroMetricYield: "Yield",
    heroLabLabel: "LIVE FACTORY DATA",
    heroDataRamp: "Ramp-up cycle",
    heroDataDelivery: "Modules delivered / year",
    heroDataCountries: "Countries served",
    commandEyebrow: "OPERATING PRINCIPLES",
    commandTitle: "Break complex industrial programs into units that are communicable, verifiable, and repeatable",
    commandCard1Title: "Industry scenario first",
    commandCard1Text: "Start from industry constraints, application scenarios, and production targets instead of pushing a single machine.",
    commandCard2Title: "Visible delivery rhythm",
    commandCard2Text: "Turn requirement alignment, pilot verification, FAT, and ramp-up into milestones customers can track in real time.",
    commandCard3Title: "Quality up front",
    commandCard3Text: "Bring traceability, certifications, audits, and compliance into the proposal stage to reduce late rework.",
    trustEyebrow: "TRUST SIGNALS",
    trustTitle: "We turn delivery credibility into data customers can understand in seconds",
    solutionsEyebrow: "SOLUTIONS CENTER",
    solutionsTitle: "Organized by industry and application, not just a long list of machines",
    solutionsDescription: "Site search, live filtering, and side-by-side specs help visitors find the right fit within three clicks.",
    filterSearchLabel: "Search",
    filterIndustryLabel: "Industry",
    filterSceneLabel: "Scenario",
    filterTypeLabel: "Type",
    sortLabel: "Sort",
    compareEyebrow: "COMPARE",
    compareTitle: "Specification Comparison",
    clearCompare: "Clear",
    compareEmpty: "Select up to 4 solutions to compare their key specs.",
    techEyebrow: "TECHNOLOGY CAPABILITY",
    techTitle: "R&D, manufacturing, quality, and delivery as one connected capability chain",
    techDescription: "We translate every critical milestone into a trackable, provable, repeatable capability block.",
    processEyebrow: "DELIVERY FLOW",
    certEyebrow: "QUALITY STACK",
    casesEyebrow: "CASE LIBRARY",
    casesTitle: "Customer outcomes are the strongest proof for the next customer",
    casesDescription: "Industry tags, challenge framing, quantified outcomes, and timeline context make the trust story concrete.",
    aboutEyebrow: "ABOUT US",
    aboutTitle: "Built from an engineering culture and scaled into a future-facing manufacturing organization",
    aboutDescription: "The page combines company story, milestones, mission, and leadership with a clear trust-building narrative.",
    aboutStory:
      "Founded in 2012 as a precision fixture studio, Lumacore Manufacturing now delivers manufacturing systems for new energy, medical devices, semiconductors, and aerospace programs.",
    timelineEyebrow: "TIMELINE",
    insightsEyebrow: "INSIGHTS & RESOURCES",
    insightsTitle: "Turn the website from a static brochure into a living industrial knowledge base",
    insightsDescription: "Company news, technical insights, and gated resources live in one system to support SEO and pipeline conversion.",
    conversionEyebrow: "PROJECT CONVERSION",
    conversionTitle: "If you already have takt targets, process constraints, or a launch deadline, we can move straight into solution alignment",
    conversionDescription: "Designed for teams preparing pilot builds, volume ramp transitions, line upgrades, or overseas rollouts.",
    conversionPrimary: "Submit project brief",
    conversionSecondary: "Browse solutions first",
    contactEyebrow: "CONTACT & INQUIRY",
    contactTitle: "Keep inquiry entry points visible and make forms feel lightweight",
    contactDescription: "Includes contact channels, FAQ search, online forms, and attachment uploads.",
    contactInfoTitle: "Contact Channels",
    contactPrimaryCta: "Start a Project Brief",
    faqTitle: "Frequently Asked Questions",
    faqSearchLabel: "Search FAQ",
    formTitle: "Online Message",
    fieldName: "Name",
    fieldCompany: "Company",
    fieldPhone: "Phone",
    fieldEmail: "Email",
    fieldDemand: "Project Brief",
    fieldAttachment: "Attachment",
    fieldIndustry: "Industry",
    fieldTimeline: "Target Timeline",
    submitForm: "Send Message",
    footerDescription: "Serving next-generation industrial supply chains through precision manufacturing, automated assembly, and quality systems.",
    footerLegal: "ICP pending | Privacy | Legal",
    floatingCta: "Inquiry",
    askBarTitle: "Ask a question",
    askBarCopy: "Share your process target, lead time, or certification requirement",
    askBarAction: "Schedule a project call",
    searchEyebrow: "SEARCH",
    searchTitle: "Search across solutions, case studies, resources, and FAQs",
    searchInputLabel: "Keyword",
    quoteEyebrow: "PROJECT INQUIRY",
    quoteTitle: "Share your industry, takt target, and critical constraints",
    submitQuote: "Request Quote",
    sortFeatured: "Featured",
    sortNewest: "Newest",
    sortPopular: "Most popular",
    viewDetail: "View detail",
    compareAction: "Compare",
    compareRemove: "Remove",
    compareHeaderMetric: "Metric",
    searchPlaceholder: "Search model, industry, or keywords…",
    faqPlaceholder: "Search lead time, certifications, service, or logistics…",
    globalSearchPlaceholder: "Search products, industries, certifications, articles, or FAQs…",
    searchGroupSolutions: "Solutions",
    searchGroupCases: "Case Studies",
    searchGroupInsights: "Insights & Resources",
    searchGroupFaq: "FAQs",
    searchEmpty: "Type a keyword to search instantly across solutions, case studies, insights, and FAQs.",
    searchNoResults: "No matches found. Try an industry, product model, or certification keyword.",
    compareLimit: "You can compare up to 4 solutions at a time.",
    contactSuccess: "Submitted. Our team will reach out within 1 business day.",
    quoteSuccess: "Inquiry submitted. A sales engineer will respond within 2 hours.",
    compareSpecPrecision: "Precision",
    compareSpecThroughput: "Throughput",
    compareSpecYield: "Yield",
    compareSpecCertification: "Certification",
  },
};

const heroBadges = [
  { zhLabel: "打样到量产", enLabel: "Pilot to volume", value: "0-1 to 1-N" },
  { zhLabel: "项目交付", enLabel: "Programs delivered", value: "420+" },
  { zhLabel: "质量体系", enLabel: "Quality stack", value: "ISO / CE / RoHS" },
];

const stats = [
  { value: 27, suffix: "", zhLabel: "服务国家与地区", enLabel: "Countries served" },
  { value: 180, suffix: "万+", zhLabel: "年度交付模组", enLabel: "Modules delivered / year" },
  { value: 99.82, suffix: "%", zhLabel: "量产平均良率", enLabel: "Average production yield" },
  { value: 12, suffix: "周", zhLabel: "典型项目爬坡周期", enLabel: "Typical ramp-up cycle" },
];

const certifications = [
  { code: "ISO 9001", zhText: "质量管理体系认证", enText: "Quality management certified" },
  { code: "CE", zhText: "出口设备安全合规", enText: "Export equipment compliance" },
  { code: "RoHS", zhText: "材料环保合规", enText: "Material compliance control" },
];

const logos = [
  { name: "VoltEdge", zhText: "新能源电驱", enText: "New-energy drive systems" },
  { name: "NovaMed", zhText: "医疗器械装配", enText: "Medical assembly" },
  { name: "SilicaFab", zhText: "半导体工装", enText: "Semiconductor tooling" },
  { name: "SkyOrbit", zhText: "航天部件项目", enText: "Aerospace structures" },
];

const solutions = [
  {
    id: "sol-1",
    model: "AXM-520",
    year: 2026,
    popularity: 95,
    industry: "new-energy",
    scene: "assembly",
    type: "cell",
    zhName: "电驱总成柔性装配单元",
    enName: "Flexible E-Drive Assembly Cell",
    zhDescription: "支持多型号电驱壳体、转子和减速结构混线装配，快速换型且稳定追溯。",
    enDescription: "Supports mixed-model e-drive housing, rotor, and reducer assembly with rapid changeover and full traceability.",
    zhTags: ["新能源", "自动化装配", "柔性产线"],
    enTags: ["New energy", "Automated assembly", "Flexible line"],
    specs: {
      precision: "±0.005mm",
      throughput: "680 pcs / h",
      yield: "99.82%",
      certification: "CE, ISO 9001",
    },
  },
  {
    id: "sol-2",
    model: "MDS-880",
    year: 2025,
    popularity: 88,
    industry: "medical",
    scene: "inspection",
    type: "inspection",
    zhName: "医疗器械洁净检测岛",
    enName: "Medical Device Clean Inspection Island",
    zhDescription: "面向无菌耗材和精密器械的视觉检测与漏检复核，兼容洁净室节拍要求。",
    enDescription: "Visual inspection and leak-proof verification for sterile consumables and precision devices with clean-room-ready takt time.",
    zhTags: ["医疗器械", "质量检测", "洁净环境"],
    enTags: ["Medical", "Quality inspection", "Clean room"],
    specs: {
      precision: "8μm visual capture",
      throughput: "960 pcs / h",
      yield: "99.91%",
      certification: "ISO 13485, CE",
    },
  },
  {
    id: "sol-3",
    model: "SMP-240",
    year: 2026,
    popularity: 92,
    industry: "semiconductor",
    scene: "machining",
    type: "machining",
    zhName: "半导体精密加工工作站",
    enName: "Semiconductor Precision Machining Station",
    zhDescription: "为陶瓷、石英与高纯金属部件提供高稳定度加工与在线测量闭环。",
    enDescription: "High-stability machining and in-line metrology loop for ceramic, quartz, and high-purity metal parts.",
    zhTags: ["半导体", "精密加工", "在线测量"],
    enTags: ["Semiconductor", "Precision machining", "In-line metrology"],
    specs: {
      precision: "±0.002mm",
      throughput: "320 pcs / h",
      yield: "99.74%",
      certification: "SEMI S2, RoHS",
    },
  },
  {
    id: "sol-4",
    model: "AER-710",
    year: 2024,
    popularity: 84,
    industry: "aerospace",
    scene: "machining",
    type: "system",
    zhName: "航空航天复材部件制造系统",
    enName: "Aerospace Composite Part System",
    zhDescription: "覆盖夹具、固化、检测与交付数据包管理，适用于中小批量高可靠工艺。",
    enDescription: "A manufacturing system for composite fixtures, curing, inspection, and digital delivery packages in high-reliability aerospace programs.",
    zhTags: ["航空航天", "复合材料", "数字交付"],
    enTags: ["Aerospace", "Composites", "Digital delivery"],
    specs: {
      precision: "±0.015mm",
      throughput: "120 pcs / h",
      yield: "99.46%",
      certification: "AS9100, NADCAP-ready",
    },
  },
  {
    id: "sol-5",
    model: "QTR-160",
    year: 2025,
    popularity: 90,
    industry: "new-energy",
    scene: "inspection",
    type: "inspection",
    zhName: "动力电池终检与追溯平台",
    enName: "Battery Final Inspection Platform",
    zhDescription: "将尺寸、电性能、外观和追溯码统一收口，减少出货端遗漏风险。",
    enDescription: "Unifies dimension, electrical, appearance, and traceability checks into a single shipment-ready gate.",
    zhTags: ["新能源", "终检追溯", "出货质保"],
    enTags: ["New energy", "Final inspection", "Shipment QA"],
    specs: {
      precision: "5μm repeatability",
      throughput: "1100 pcs / h",
      yield: "99.87%",
      certification: "CE, ISO 9001, UL-ready",
    },
  },
  {
    id: "sol-6",
    model: "MED-430",
    year: 2024,
    popularity: 76,
    industry: "medical",
    scene: "assembly",
    type: "system",
    zhName: "微创器械模组装配系统",
    enName: "Minimally Invasive Device Assembly System",
    zhDescription: "适配多规格精密器械部件，支持可视 SOP 和批次追踪。",
    enDescription: "Supports multi-size precision device assembly with visual SOP guidance and batch traceability.",
    zhTags: ["医疗器械", "微创装配", "批次追踪"],
    enTags: ["Medical", "Minimally invasive", "Batch tracking"],
    specs: {
      precision: "±0.01mm",
      throughput: "540 pcs / h",
      yield: "99.68%",
      certification: "ISO 13485, CE",
    },
  },
];

const capabilities = [
  {
    zhTitle: "研发创新能力",
    enTitle: "R&D and innovation",
    zhDescription: "120 人跨工艺与自动化团队，持续把打样经验沉淀为可复制的平台模块。",
    enDescription: "A 120-person process and automation team turns prototype lessons into reusable platform modules.",
  },
  {
    zhTitle: "生产制造能力",
    enTitle: "Manufacturing scale",
    zhDescription: "三地协同工厂覆盖精密加工、装配、调试与 FAT 验证，缩短项目交付链路。",
    enDescription: "Three coordinated plants cover machining, assembly, commissioning, and FAT verification to shorten delivery loops.",
  },
  {
    zhTitle: "质量管控体系",
    enTitle: "Quality control system",
    zhDescription: "从 IQC 到 OQC 的全链路质量节点可视化，关键数据全程追溯。",
    enDescription: "A visible quality chain from IQC to OQC keeps critical data traceable through the full process.",
  },
  {
    zhTitle: "全球交付与售后",
    enTitle: "Global delivery and service",
    zhDescription: "多语言文档、远程调试与驻场工程服务并行，支持全球项目快速上线。",
    enDescription: "Multilingual documentation, remote commissioning, and on-site engineers support faster global launches.",
  },
];

const processSteps = [
  {
    zhTitle: "需求校准",
    enTitle: "Requirement alignment",
    zhText: "2 周内完成工艺澄清、节拍核算和风险矩阵。",
    enText: "Complete process clarification, takt modeling, and risk matrix within two weeks.",
  },
  {
    zhTitle: "样机验证",
    enTitle: "Pilot verification",
    zhText: "关键工位先行打样，提前验证良率窗口和工艺边界。",
    enText: "Pilot critical stations first to verify yield windows and process boundaries early.",
  },
  {
    zhTitle: "系统集成",
    enTitle: "System integration",
    zhText: "软硬件并行联调，形成标准化 FAT 清单。",
    enText: "Hardware and software commissioning run in parallel with a standardized FAT checklist.",
  },
  {
    zhTitle: "量产爬坡",
    enTitle: "Production ramp-up",
    zhText: "导入 OEE 与质量周报机制，直到产线稳定达标。",
    enText: "Introduce OEE and quality weekly reporting until the line reaches stable targets.",
  },
];

const qualityCards = [
  {
    zhTitle: "检测设备矩阵",
    enTitle: "Inspection matrix",
    zhText: "CMM、激光测量、视觉 AOI 与扭矩追溯联动。",
    enText: "CMM, laser metrology, AOI vision, and torque traceability working together.",
  },
  {
    zhTitle: "认证与审厂",
    enTitle: "Certifications and audits",
    zhText: "支持客户审厂、过程审核和样件 PPAP 准备。",
    enText: "Supports customer audits, process reviews, and PPAP preparation.",
  },
  {
    zhTitle: "数据闭环",
    enTitle: "Data loop",
    zhText: "从设备状态到产品批次，一张图追溯项目关键指标。",
    enText: "From equipment status to product batch, one system traces project-critical metrics.",
  },
];

const caseFilters = [
  { value: "all", zh: "全部行业", en: "All industries" },
  { value: "new-energy", zh: "新能源", en: "New energy" },
  { value: "medical", zh: "医疗器械", en: "Medical" },
  { value: "semiconductor", zh: "半导体", en: "Semiconductor" },
  { value: "aerospace", zh: "航空航天", en: "Aerospace" },
];

const cases = [
  {
    industry: "new-energy",
    zhTitle: "电驱总成客户产线 10 周量产落地",
    enTitle: "E-drive line launched into volume production in 10 weeks",
    zhDescription: "通过模块化装配单元与追溯平台联动，让客户在车型切换季仍保持稳定节拍。",
    enDescription: "Modular assembly cells and traceability software kept takt stable during a model-transition season.",
    zhOutcome: "产能提升 34%，换型时间缩短 62%",
    enOutcome: "34% higher throughput, 62% faster changeover",
    zhMeta: ["新能源", "自动化装配", "2025"],
    enMeta: ["New energy", "Assembly", "2025"],
  },
  {
    industry: "medical",
    zhTitle: "无菌耗材洁净检测项目",
    enTitle: "Sterile consumables clean inspection program",
    zhDescription: "重构来料与终检流程，减少人工复判压力并提升合规性。",
    enDescription: "Redesigned incoming and final inspection to lower manual review load and improve compliance.",
    zhOutcome: "漏检率下降 78%，批次追溯时间缩短至 3 分钟",
    enOutcome: "78% lower escape rate and 3-minute batch traceability",
    zhMeta: ["医疗器械", "质量检测", "2024"],
    enMeta: ["Medical", "Inspection", "2024"],
  },
  {
    industry: "semiconductor",
    zhTitle: "石英部件加工闭环升级",
    enTitle: "Quartz component machining loop upgrade",
    zhDescription: "通过在线测量补偿与工装优化，稳定高纯材料的尺寸一致性。",
    enDescription: "In-line compensation and tooling optimization stabilized dimensional consistency for high-purity materials.",
    zhOutcome: "关键尺寸波动下降 41%，返工率降低 29%",
    enOutcome: "41% less critical dimension variation, 29% lower rework",
    zhMeta: ["半导体", "精密加工", "2026"],
    enMeta: ["Semiconductor", "Machining", "2026"],
  },
];

const missions = [
  {
    zhTitle: "使命",
    enTitle: "Mission",
    zhText: "让高标准制造能力更快落地。",
    enText: "Accelerate high-standard manufacturing capability.",
  },
  {
    zhTitle: "愿景",
    enTitle: "Vision",
    zhText: "成为新兴产业值得长期托付的制造系统伙伴。",
    enText: "Become the long-term manufacturing systems partner for emerging industries.",
  },
  {
    zhTitle: "价值观",
    enTitle: "Values",
    zhText: "精度、透明、响应速度、持续迭代。",
    enText: "Precision, transparency, responsiveness, continuous iteration.",
  },
];

const timeline = [
  { year: "2012", zhText: "成立精密夹治具工作室，服务本地硬科技团队。", enText: "Started as a precision fixture studio for local hard-tech teams." },
  { year: "2017", zhText: "扩建自动化集成业务，进入新能源装配领域。", enText: "Expanded into automation integration and entered new-energy assembly." },
  { year: "2021", zhText: "建立质量数据平台，形成跨工厂协同交付机制。", enText: "Built a quality data platform and multi-site delivery mechanism." },
  { year: "2026", zhText: "形成面向全球市场的多语言交付与售后能力。", enText: "Operates with multilingual global delivery and after-sales support." },
];

const team = [
  {
    zhName: "周聿川",
    enName: "Ethan Zhou",
    zhRole: "创始人 / 制造系统总监",
    enRole: "Founder / Director of Manufacturing Systems",
    zhText: "18 年工艺与自动化经验，专注复杂项目的交付节奏设计。",
    enText: "18 years in process and automation, focused on pacing complex industrial programs.",
  },
  {
    zhName: "林昭然",
    enName: "Lynn Lin",
    zhRole: "质量与合规负责人",
    enRole: "Head of Quality and Compliance",
    zhText: "负责质量体系、客户审厂和跨行业认证落地。",
    enText: "Leads quality systems, customer audits, and multi-industry certifications.",
  },
  {
    zhName: "沈知越",
    enName: "Jason Shen",
    zhRole: "全球交付负责人",
    enRole: "Head of Global Delivery",
    zhText: "主导海外项目调试、远程运维与售后服务体系建设。",
    enText: "Owns overseas commissioning, remote operations, and after-sales service operations.",
  },
];

const insightTabs = [
  { value: "news", zh: "企业新闻", en: "Company News" },
  { value: "thoughts", zh: "技术洞察", en: "Technical Insight" },
  { value: "downloads", zh: "下载中心", en: "Downloads" },
];

const insights = {
  news: [
    {
      zhTitle: "曜科智造完成新一代电驱装配岛交付",
      enTitle: "Lumacore delivers next-gen e-drive assembly island",
      zhDescription: "面向双电机平台的柔性装配产线已完成 FAT，预计 6 月正式投产。",
      enDescription: "A flexible line for dual-motor platforms completed FAT and is set for production launch in June.",
      date: "2026-04-10",
    },
    {
      zhTitle: "深圳研发中心启用洁净检测实验区",
      enTitle: "Shenzhen R&D center opens clean inspection lab",
      zhDescription: "实验区将用于医疗器械和半导体检测方案验证。",
      enDescription: "The lab supports solution validation for medical and semiconductor inspection programs.",
      date: "2026-03-28",
    },
    {
      zhTitle: "获得年度高成长制造服务商奖项",
      enTitle: "Recognized as a high-growth manufacturing partner",
      zhDescription: "行业评审肯定了公司在自动化交付速度与质量体系上的综合能力。",
      enDescription: "An industry award recognized the company’s combined speed and quality-system strength.",
      date: "2026-02-16",
    },
  ],
  thoughts: [
    {
      zhTitle: "高混线场景下，怎样设计装配岛的换型节奏",
      enTitle: "Designing changeover rhythm for high-mix assembly cells",
      zhDescription: "从工位抽象、治具模块化到追溯策略，拆解柔性量产的三个关键点。",
      enDescription: "A practical breakdown of workstation abstraction, modular tooling, and traceability strategy.",
      date: "2026-04-08",
    },
    {
      zhTitle: "医疗器械检测为何需要把洁净与节拍同时纳入设计",
      enTitle: "Why medical inspection must balance cleanliness and takt time",
      zhDescription: "当良率、审计与产线节奏同时存在，检测系统应该如何取舍。",
      enDescription: "How to balance yield, auditability, and takt when all three matter at once.",
      date: "2026-03-18",
    },
    {
      zhTitle: "半导体精密加工项目中的在线测量闭环实践",
      enTitle: "Practical in-line metrology loops for semiconductor machining",
      zhDescription: "从测头策略到补偿节拍，分享高纯部件加工的闭环经验。",
      enDescription: "From probe strategy to compensation takt, a field guide to closed-loop high-purity machining.",
      date: "2026-02-26",
    },
  ],
  downloads: [
    {
      zhTitle: "曜科智造企业介绍手册",
      enTitle: "Lumacore corporate profile",
      zhDescription: "包含公司简介、核心能力、合作模式与典型项目总览。",
      enDescription: "Company overview, capability map, engagement model, and representative project summary.",
      date: "PDF · 8.2 MB",
    },
    {
      zhTitle: "精密制造质量体系白皮书",
      enTitle: "Quality systems white paper for precision manufacturing",
      zhDescription: "介绍检验流程设计、追溯策略与审厂准备框架。",
      enDescription: "Explains inspection architecture, traceability strategy, and audit readiness framework.",
      date: "PDF · 5.7 MB",
    },
    {
      zhTitle: "柔性装配单元规格说明书",
      enTitle: "Flexible assembly cell specification sheet",
      zhDescription: "包含节拍、换型、接口与公用工程需求参数。",
      enDescription: "Contains takt, changeover, interface, and utilities requirement specs.",
      date: "PDF · 4.3 MB",
    },
  ],
};

const contacts = [
  {
    zhTitle: "总部与工厂",
    enTitle: "HQ and factory",
    zhText: "深圳市南山区智造大道 88 号，支持预约工厂参观与 FAT 见证。",
    enText: "88 Smart Manufacturing Ave, Nanshan, Shenzhen. Factory tour and FAT witness by appointment.",
  },
  {
    zhTitle: "销售热线",
    enTitle: "Sales hotline",
    zhText: "+86 755 8658 2028",
    enText: "+86 755 8658 2028",
  },
  {
    zhTitle: "联系邮箱",
    enTitle: "Email",
    zhText: "hello@lumacore-mfg.com",
    enText: "hello@lumacore-mfg.com",
  },
];

const serviceRail = [
  {
    zhTitle: "企业微信咨询",
    enTitle: "WeCom support",
    zhText: "适合国内项目快速沟通与资料交换。",
    enText: "Best for fast domestic project communication and document exchange.",
  },
  {
    zhTitle: "WhatsApp 快速沟通",
    enTitle: "WhatsApp talk",
    zhText: "适合海外客户即时联系与进度跟进。",
    enText: "A fast channel for overseas customers and project tracking.",
  },
  {
    zhTitle: "预约工厂视频参观",
    enTitle: "Virtual factory tour",
    zhText: "远程查看工厂布局、样机测试与装配现场。",
    enText: "Remote walkthrough of factory layout, pilot tests, and assembly cells.",
  },
];

const faqs = [
  {
    zhQuestion: "最短多久可以完成样机验证？",
    enQuestion: "How quickly can a pilot verification be completed?",
    zhAnswer: "标准项目通常可在 4 到 6 周完成关键工位样机验证；若已有成熟工艺包，时间还可以进一步压缩。",
    enAnswer: "A standard program typically completes key-station pilot verification in 4 to 6 weeks, or faster when a mature process package already exists.",
  },
  {
    zhQuestion: "是否支持海外安装调试与培训？",
    enQuestion: "Do you support overseas installation, commissioning, and training?",
    zhAnswer: "支持。我们提供远程联调、驻场工程师与多语言培训资料，覆盖上线初期的关键爬坡阶段。",
    enAnswer: "Yes. We provide remote commissioning, on-site engineers, and multilingual training materials through the early ramp-up stage.",
  },
  {
    zhQuestion: "下载技术资料前为什么需要填写信息？",
    enQuestion: "Why do some downloads require information submission?",
    zhAnswer: "这类资料通常会关联销售工程师后续支持，填写基础信息可以帮助我们更快匹配行业模板和需求建议。",
    enAnswer: "Some resources are tied to follow-up engineering support, so basic information helps us match the right industry template and recommendation faster.",
  },
  {
    zhQuestion: "项目可以接入 CRM 或 ERP 吗？",
    enQuestion: "Can the solution integrate with CRM or ERP?",
    zhAnswer: "可以。我们会预留 API 与数据字典接口，支持对接 ERP、MES、CRM 等系统，实现客户与交付数据闭环。",
    enAnswer: "Yes. We reserve API and data dictionary interfaces to connect with ERP, MES, CRM, and other systems for a closed delivery loop.",
  },
];

const industryOptions = [
  { value: "all", zh: "全部", en: "All" },
  { value: "new-energy", zh: "新能源", en: "New energy" },
  { value: "medical", zh: "医疗器械", en: "Medical" },
  { value: "semiconductor", zh: "半导体", en: "Semiconductor" },
  { value: "aerospace", zh: "航空航天", en: "Aerospace" },
];

const sceneOptions = [
  { value: "all", zh: "全部", en: "All" },
  { value: "assembly", zh: "自动化装配", en: "Assembly" },
  { value: "machining", zh: "精密加工", en: "Machining" },
  { value: "inspection", zh: "检测测试", en: "Inspection" },
];

const typeOptions = [
  { value: "all", zh: "全部", en: "All" },
  { value: "cell", zh: "工作单元", en: "Cell" },
  { value: "inspection", zh: "检测平台", en: "Inspection" },
  { value: "machining", zh: "加工工作站", en: "Machining" },
  { value: "system", zh: "系统方案", en: "System" },
];

function currentCopy() {
  return copy[state.locale];
}

function pick(item, zhKey, enKey) {
  return state.locale === "zh" ? item[zhKey] : item[enKey];
}

function currentThemeLabel() {
  return state.theme === "dark" ? currentCopy().themeToggleLight : currentCopy().themeToggleDark;
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem("lumacore-theme", state.theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#171A20" : "#FFFFFF");
  const toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.textContent = currentThemeLabel();
}

function syncUrlState() {
  const next = new URLSearchParams();
  if (state.locale !== "zh") next.set("lang", state.locale);
  if (state.solutionFilters.industry !== "all") next.set("industry", state.solutionFilters.industry);
  if (state.solutionFilters.scene !== "all") next.set("scene", state.solutionFilters.scene);
  if (state.solutionFilters.type !== "all") next.set("type", state.solutionFilters.type);
  if (state.solutionFilters.sort !== "featured") next.set("sort", state.solutionFilters.sort);
  if (state.solutionFilters.query.trim()) next.set("q", state.solutionFilters.query.trim());
  if (state.caseIndustry !== "all") next.set("case", state.caseIndustry);
  if (state.insightTab !== "news") next.set("tab", state.insightTab);
  const nextUrl = `${window.location.pathname}${next.toString() ? `?${next.toString()}` : ""}${window.location.hash}`;
  window.history.replaceState({}, "", nextUrl);
}

function applyI18n() {
  document.documentElement.lang = state.locale === "zh" ? "zh-CN" : "en";
  document.title =
    state.locale === "zh"
      ? "曜科智造 | 新兴制造业解决方案官网"
      : "Lumacore Manufacturing | Emerging Industry Solutions";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (currentCopy()[key]) node.textContent = currentCopy()[key];
  });

  const solutionSearch = document.getElementById("solution-search");
  const faqSearch = document.getElementById("faq-search");
  const globalSearch = document.getElementById("global-search-input");
  const quoteTimeline = document.querySelector('input[name="timeline"]');

  if (solutionSearch) {
    solutionSearch.placeholder = currentCopy().searchPlaceholder;
    solutionSearch.value = state.solutionFilters.query;
  }
  if (faqSearch) {
    faqSearch.placeholder = currentCopy().faqPlaceholder;
    faqSearch.value = state.faqQuery;
  }
  if (globalSearch) {
    globalSearch.placeholder = currentCopy().globalSearchPlaceholder;
    globalSearch.value = state.searchQuery;
  }
  if (quoteTimeline) {
    quoteTimeline.placeholder =
      state.locale === "zh" ? "例如 8 周内完成打样" : "Example: pilot build within 8 weeks";
  }

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) themeToggle.textContent = currentThemeLabel();

  renderHeroBadges();
  renderStats();
  renderCertifications();
  renderLogos();
  renderFilters();
  renderSolutionGrid();
  renderCompare();
  renderCapabilities();
  renderCases();
  renderAbout();
  renderInsightsTabs();
  renderInsights();
  renderContact();
  renderFaqs();
  renderSearchResults();
  renderQuoteIndustryOptions();
  applyTheme();
  syncUrlState();
}

function renderHeroBadges() {
  const container = document.getElementById("hero-badges");
  if (!container) return;
  container.innerHTML = heroBadges
    .map(
      (badge) => `
        <div class="hero-badge">
          <span>${state.locale === "zh" ? badge.zhLabel : badge.enLabel}</span>
          <strong>${badge.value}</strong>
        </div>
      `,
    )
    .join("");
}

function renderStats() {
  const container = document.getElementById("stats-grid");
  if (!container) return;
  container.innerHTML = stats
    .map(
      (stat) => `
        <article class="stat-card">
          <strong class="counter" data-target="${stat.value}" data-suffix="${stat.suffix}">0${stat.suffix}</strong>
          <span>${state.locale === "zh" ? stat.zhLabel : stat.enLabel}</span>
        </article>
      `,
    )
    .join("");
}

function renderCertifications() {
  const container = document.getElementById("certification-cluster");
  if (!container) return;
  container.innerHTML = certifications
    .map(
      (item) => `
        <div class="certification-badge">
          <strong>${item.code}</strong>
          <span>${state.locale === "zh" ? item.zhText : item.enText}</span>
        </div>
      `,
    )
    .join("");
}

function renderLogos() {
  const container = document.getElementById("logo-wall");
  if (!container) return;
  container.innerHTML = logos
    .map(
      (logo) => `
        <div class="logo-pill">
          <strong>${logo.name}</strong>
          <span>${state.locale === "zh" ? logo.zhText : logo.enText}</span>
        </div>
      `,
    )
    .join("");
}

function createChips(targetId, options, activeValue, onSelect) {
  const container = document.getElementById(targetId);
  if (!container) return;
  container.innerHTML = options
    .map(
      (option) => `
        <button class="filter-chip ${option.value === activeValue ? "is-active" : ""}" type="button" data-value="${option.value}">
          ${state.locale === "zh" ? option.zh : option.en}
        </button>
      `,
    )
    .join("");

  container.querySelectorAll("[data-value]").forEach((button) => {
    button.addEventListener("click", () => onSelect(button.dataset.value));
  });
}

function renderFilters() {
  createChips("industry-filters", industryOptions, state.solutionFilters.industry, (value) => {
    state.solutionFilters.industry = value;
    renderSolutionGrid();
    syncUrlState();
  });
  createChips("scene-filters", sceneOptions, state.solutionFilters.scene, (value) => {
    state.solutionFilters.scene = value;
    renderSolutionGrid();
    syncUrlState();
  });
  createChips("type-filters", typeOptions, state.solutionFilters.type, (value) => {
    state.solutionFilters.type = value;
    renderSolutionGrid();
    syncUrlState();
  });

  const sortSelect = document.getElementById("solution-sort");
  if (!sortSelect) return;
  sortSelect.innerHTML = `
    <option value="featured">${currentCopy().sortFeatured}</option>
    <option value="newest">${currentCopy().sortNewest}</option>
    <option value="popular">${currentCopy().sortPopular}</option>
  `;
  sortSelect.value = state.solutionFilters.sort;
}

function filteredSolutions() {
  return solutions
    .filter((solution) => {
      const query = state.solutionFilters.query.trim().toLowerCase();
      const searchBase = [
        solution.model,
        solution.zhName,
        solution.enName,
        solution.zhDescription,
        solution.enDescription,
        ...solution.zhTags,
        ...solution.enTags,
      ]
        .join(" ")
        .toLowerCase();

      return (
        (state.solutionFilters.industry === "all" || solution.industry === state.solutionFilters.industry) &&
        (state.solutionFilters.scene === "all" || solution.scene === state.solutionFilters.scene) &&
        (state.solutionFilters.type === "all" || solution.type === state.solutionFilters.type) &&
        (!query || searchBase.includes(query))
      );
    })
    .sort((left, right) => {
      if (state.solutionFilters.sort === "newest") return right.year - left.year;
      if (state.solutionFilters.sort === "popular") return right.popularity - left.popularity;
      return right.popularity - left.popularity;
    });
}

function renderSolutionGrid() {
  const container = document.getElementById("solution-grid");
  if (!container) return;

  container.innerHTML = filteredSolutions()
    .map((solution) => {
      const selected = state.compare.includes(solution.id);
      return `
        <article class="solution-card">
          <div class="solution-visual" role="img" aria-label="${pick(solution, "zhName", "enName")} visual">
            <div class="section-chip light-chip">${solution.model}</div>
          </div>
          <div class="solution-body">
            <h3>${pick(solution, "zhName", "enName")}</h3>
            <p>${pick(solution, "zhDescription", "enDescription")}</p>
            <div class="solution-meta">
              ${(state.locale === "zh" ? solution.zhTags : solution.enTags)
                .map((tag) => `<span class="meta-pill">${tag}</span>`)
                .join("")}
            </div>
            <div class="solution-actions">
              <a class="text-link" href="#contact">${currentCopy().viewDetail}</a>
              <button class="ghost-pill compare-toggle ${selected ? "is-selected" : ""}" type="button" data-compare-id="${solution.id}">
                ${selected ? currentCopy().compareRemove : currentCopy().compareAction}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll("[data-compare-id]").forEach((button) => {
    button.addEventListener("click", () => toggleCompare(button.dataset.compareId));
  });
}

function showFeedback(id, message) {
  const node = document.getElementById(id);
  if (node) node.textContent = message;
}

function toggleCompare(id) {
  const exists = state.compare.includes(id);
  if (exists) {
    state.compare = state.compare.filter((item) => item !== id);
  } else {
    if (state.compare.length >= 4) {
      const compareEmpty = document.getElementById("compare-empty");
      if (compareEmpty) {
        compareEmpty.hidden = false;
        compareEmpty.textContent = currentCopy().compareLimit;
      }
      return;
    }
    state.compare = [...state.compare, id];
  }

  renderSolutionGrid();
  renderCompare();
}

function renderCompare() {
  const wrap = document.getElementById("compare-table-wrap");
  const empty = document.getElementById("compare-empty");
  if (!wrap || !empty) return;

  const selected = solutions.filter((solution) => state.compare.includes(solution.id));
  if (!selected.length) {
    wrap.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  const rows = [
    { label: currentCopy().compareSpecPrecision, key: "precision" },
    { label: currentCopy().compareSpecThroughput, key: "throughput" },
    { label: currentCopy().compareSpecYield, key: "yield" },
    { label: currentCopy().compareSpecCertification, key: "certification" },
  ];

  wrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>${currentCopy().compareHeaderMetric}</th>
          ${selected
            .map((solution) => `<th>${pick(solution, "zhName", "enName")}<br /><span>${solution.model}</span></th>`)
            .join("")}
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (row) => `
              <tr>
                <th>${row.label}</th>
                ${selected.map((solution) => `<td>${solution.specs[row.key]}</td>`).join("")}
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderCapabilities() {
  const grid = document.getElementById("capability-grid");
  const steps = document.getElementById("process-steps");
  const quality = document.getElementById("quality-stack");
  if (!grid || !steps || !quality) return;

  grid.innerHTML = capabilities
    .map(
      (item) => `
        <article class="capability-card">
          <div class="capability-visual" role="img" aria-label="${state.locale === "zh" ? item.zhTitle : item.enTitle}">
            <div class="section-chip light-chip">${state.locale === "zh" ? "核心能力" : "Capability"}</div>
          </div>
          <div class="capability-body">
            <h3>${pick(item, "zhTitle", "enTitle")}</h3>
            <p>${pick(item, "zhDescription", "enDescription")}</p>
          </div>
        </article>
      `,
    )
    .join("");

  steps.innerHTML = processSteps
    .map(
      (step, index) => `
        <li class="process-step">
          <span class="step-index">${index + 1}</span>
          <div>
            <strong>${pick(step, "zhTitle", "enTitle")}</strong>
            <p>${pick(step, "zhText", "enText")}</p>
          </div>
        </li>
      `,
    )
    .join("");

  quality.innerHTML = qualityCards
    .map(
      (card) => `
        <div class="quality-card">
          <strong>${pick(card, "zhTitle", "enTitle")}</strong>
          <p>${pick(card, "zhText", "enText")}</p>
        </div>
      `,
    )
    .join("");
}

function renderCases() {
  createChips("case-filters", caseFilters, state.caseIndustry, (value) => {
    state.caseIndustry = value;
    renderCases();
    syncUrlState();
  });

  const container = document.getElementById("case-grid");
  if (!container) return;
  const filtered = cases.filter((item) => state.caseIndustry === "all" || item.industry === state.caseIndustry);
  container.innerHTML = filtered
    .map(
      (item) => `
        <article class="case-card">
          <div class="case-visual" role="img" aria-label="${pick(item, "zhTitle", "enTitle")} visual">
            <div class="section-chip light-chip">${pick(item, "zhOutcome", "enOutcome")}</div>
          </div>
          <div class="case-body">
            <h3>${pick(item, "zhTitle", "enTitle")}</h3>
            <p>${pick(item, "zhDescription", "enDescription")}</p>
            <div class="case-meta">
              ${(state.locale === "zh" ? item.zhMeta : item.enMeta)
                .map((tag) => `<span class="meta-pill">${tag}</span>`)
                .join("")}
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderAbout() {
  const missionGrid = document.getElementById("mission-grid");
  const timelineList = document.getElementById("timeline-list");
  const teamGrid = document.getElementById("team-grid");
  if (!missionGrid || !timelineList || !teamGrid) return;

  missionGrid.innerHTML = missions
    .map(
      (item) => `
        <div class="mission-card">
          <strong>${pick(item, "zhTitle", "enTitle")}</strong>
          <p>${pick(item, "zhText", "enText")}</p>
        </div>
      `,
    )
    .join("");

  timelineList.innerHTML = timeline
    .map(
      (item) => `
        <div class="timeline-item">
          <div class="timeline-year">${item.year}</div>
          <div>${pick(item, "zhText", "enText")}</div>
        </div>
      `,
    )
    .join("");

  teamGrid.innerHTML = team
    .map(
      (item) => `
        <article class="team-card">
          <div class="team-avatar" aria-hidden="true"></div>
          <strong>${pick(item, "zhName", "enName")}</strong>
          <p>${pick(item, "zhRole", "enRole")}</p>
          <p>${pick(item, "zhText", "enText")}</p>
        </article>
      `,
    )
    .join("");
}

function renderInsightsTabs() {
  const container = document.getElementById("insight-tabs");
  if (!container) return;
  container.innerHTML = insightTabs
    .map(
      (tab) => `
        <button class="tab-chip ${state.insightTab === tab.value ? "is-active" : ""}" type="button" data-tab="${tab.value}">
          ${state.locale === "zh" ? tab.zh : tab.en}
        </button>
      `,
    )
    .join("");

  container.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.insightTab = button.dataset.tab;
      renderInsightsTabs();
      renderInsights();
      syncUrlState();
    });
  });
}

function renderInsights() {
  const container = document.getElementById("insight-grid");
  if (!container) return;
  container.innerHTML = insights[state.insightTab]
    .map(
      (item) => `
        <article class="insight-card">
          <div class="insight-visual" role="img" aria-label="${pick(item, "zhTitle", "enTitle")} visual">
            <div class="section-chip light-chip">${item.date}</div>
          </div>
          <div class="insight-body">
            <h3>${pick(item, "zhTitle", "enTitle")}</h3>
            <p>${pick(item, "zhDescription", "enDescription")}</p>
            <div class="insight-actions">
              <a class="text-link" href="#contact">${currentCopy().viewDetail}</a>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderContact() {
  const cardList = document.getElementById("contact-card-list");
  const rail = document.getElementById("service-rail");
  if (!cardList || !rail) return;

  cardList.innerHTML = contacts
    .map(
      (item) => `
        <div class="contact-card">
          <strong>${pick(item, "zhTitle", "enTitle")}</strong>
          <p>${pick(item, "zhText", "enText")}</p>
        </div>
      `,
    )
    .join("");

  rail.innerHTML = serviceRail
    .map(
      (item) => `
        <div class="service-card">
          <strong>${pick(item, "zhTitle", "enTitle")}</strong>
          <p>${pick(item, "zhText", "enText")}</p>
        </div>
      `,
    )
    .join("");
}

function renderFaqs() {
  const container = document.getElementById("faq-list");
  if (!container) return;
  const query = state.faqQuery.trim().toLowerCase();
  const filtered = faqs.filter((faq) =>
    [faq.zhQuestion, faq.enQuestion, faq.zhAnswer, faq.enAnswer].join(" ").toLowerCase().includes(query),
  );

  container.innerHTML = filtered
    .map(
      (faq, index) => `
        <div class="faq-item ${index === 0 ? "is-open" : ""}">
          <button class="faq-question" type="button">
            <span>${pick(faq, "zhQuestion", "enQuestion")}</span>
            <span>${index === 0 ? "−" : "+"}</span>
          </button>
          <div class="faq-answer">
            <p>${pick(faq, "zhAnswer", "enAnswer")}</p>
          </div>
        </div>
      `,
    )
    .join("");

  container.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      if (!item) return;
      item.classList.toggle("is-open");
      const icon = button.lastElementChild;
      if (icon) icon.textContent = item.classList.contains("is-open") ? "−" : "+";
    });
  });
}

function renderQuoteIndustryOptions() {
  const select = document.getElementById("quote-industry");
  if (!select) return;
  select.innerHTML = industryOptions
    .filter((option) => option.value !== "all")
    .map((option) => `<option value="${option.value}">${state.locale === "zh" ? option.zh : option.en}</option>`)
    .join("");
}

function searchDataset() {
  return [
    ...solutions.map((item) => ({
      group: "solutions",
      title: pick(item, "zhName", "enName"),
      description: pick(item, "zhDescription", "enDescription"),
      meta: item.model,
    })),
    ...cases.map((item) => ({
      group: "cases",
      title: pick(item, "zhTitle", "enTitle"),
      description: pick(item, "zhDescription", "enDescription"),
      meta: pick(item, "zhOutcome", "enOutcome"),
    })),
    ...Object.values(insights)
      .flat()
      .map((item) => ({
        group: "insights",
        title: pick(item, "zhTitle", "enTitle"),
        description: pick(item, "zhDescription", "enDescription"),
        meta: item.date,
      })),
    ...faqs.map((item) => ({
      group: "faq",
      title: pick(item, "zhQuestion", "enQuestion"),
      description: pick(item, "zhAnswer", "enAnswer"),
      meta: "FAQ",
    })),
  ];
}

function renderSearchResults() {
  const container = document.getElementById("search-results");
  if (!container) return;
  const query = state.searchQuery.trim().toLowerCase();
  if (!query) {
    container.innerHTML = `<div class="search-empty">${currentCopy().searchEmpty}</div>`;
    return;
  }

  const grouped = { solutions: [], cases: [], insights: [], faq: [] };
  searchDataset().forEach((entry) => {
    const haystack = `${entry.title} ${entry.description} ${entry.meta}`.toLowerCase();
    if (haystack.includes(query)) grouped[entry.group].push(entry);
  });

  const defs = [
    ["solutions", currentCopy().searchGroupSolutions],
    ["cases", currentCopy().searchGroupCases],
    ["insights", currentCopy().searchGroupInsights],
    ["faq", currentCopy().searchGroupFaq],
  ];

  const hasResults = defs.some(([key]) => grouped[key].length);
  if (!hasResults) {
    container.innerHTML = `<div class="search-empty">${currentCopy().searchNoResults}</div>`;
    return;
  }

  container.innerHTML = defs
    .filter(([key]) => grouped[key].length)
    .map(
      ([key, label]) => `
        <section class="search-group">
          <h3>${label}</h3>
          ${grouped[key]
            .map(
              (entry) => `
                <article class="search-card">
                  <strong>${entry.title}</strong>
                  <p>${entry.description}</p>
                  <span class="meta-pill">${entry.meta}</span>
                </article>
              `,
            )
            .join("")}
        </section>
      `,
    )
    .join("");
}

function openOverlay(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.hidden = false;
  document.body.classList.add("overlay-open");
}

function closeOverlay(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.hidden = true;
  if (document.querySelectorAll(".overlay:not([hidden])").length === 0) {
    document.body.classList.remove("overlay-open");
  }
}

function animateCounters() {
  const counters = document.querySelectorAll(".counter");
  if (!counters.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const counter = entry.target;
        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || "";
        const start = performance.now();
        const duration = 900;

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const value = target % 1 === 0 ? Math.floor(progress * target) : (progress * target).toFixed(2);
          counter.textContent = `${value}${suffix}`;
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            counter.textContent = `${target}${suffix}`;
          }
        };

        requestAnimationFrame(tick);
        observer.unobserve(counter);
      });
    },
    { threshold: 0.35 },
  );

  counters.forEach((counter) => observer.observe(counter));
}

function revealSections() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.16 },
  );
  document.querySelectorAll(".reveal-on-scroll").forEach((section) => observer.observe(section));
}

function bindEvents() {
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  });

  document.getElementById("locale-toggle")?.addEventListener("click", () => {
    state.locale = state.locale === "zh" ? "en" : "zh";
    localStorage.setItem("lumacore-locale", state.locale);
    applyI18n();
    animateCounters();
  });

  document.getElementById("solution-search")?.addEventListener("input", (event) => {
    state.solutionFilters.query = event.target.value;
    renderSolutionGrid();
    syncUrlState();
  });

  document.getElementById("solution-sort")?.addEventListener("change", (event) => {
    state.solutionFilters.sort = event.target.value;
    renderSolutionGrid();
    syncUrlState();
  });

  document.getElementById("faq-search")?.addEventListener("input", (event) => {
    state.faqQuery = event.target.value;
    renderFaqs();
  });

  document.getElementById("search-trigger")?.addEventListener("click", () => {
    openOverlay("search-overlay");
    document.getElementById("global-search-input")?.focus();
  });

  document.querySelectorAll("[data-open-quote]").forEach((button) => {
    button.addEventListener("click", () => openOverlay("quote-overlay"));
  });
  document.querySelectorAll("[data-close-search]").forEach((button) => {
    button.addEventListener("click", () => closeOverlay("search-overlay"));
  });
  document.querySelectorAll("[data-close-quote]").forEach((button) => {
    button.addEventListener("click", () => closeOverlay("quote-overlay"));
  });

  document.getElementById("global-search-input")?.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    renderSearchResults();
  });

  document.getElementById("clear-compare")?.addEventListener("click", () => {
    state.compare = [];
    renderSolutionGrid();
    renderCompare();
  });

  document.getElementById("contact-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    event.target.reset();
    showFeedback("contact-feedback", currentCopy().contactSuccess);
  });

  document.getElementById("quote-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    event.target.reset();
    showFeedback("quote-feedback", currentCopy().quoteSuccess);
  });

  document.getElementById("mobile-menu-toggle")?.addEventListener("click", () => {
    const toggle = document.getElementById("mobile-menu-toggle");
    const expanded = toggle?.getAttribute("aria-expanded") === "true";
    toggle?.setAttribute("aria-expanded", String(!expanded));
    document.body.classList.toggle("menu-open");
  });

  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      const toggle = document.getElementById("mobile-menu-toggle");
      toggle?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openOverlay("search-overlay");
      document.getElementById("global-search-input")?.focus();
    }
    if (event.key === "Escape") {
      closeOverlay("search-overlay");
      closeOverlay("quote-overlay");
    }
  });

  const syncHeaderState = () => {
    document.body.classList.toggle("header-scrolled", window.scrollY > 16);
  };
  syncHeaderState();
  window.addEventListener("scroll", syncHeaderState, { passive: true });
}

function init() {
  applyI18n();
  bindEvents();
  revealSections();
  animateCounters();
}

init();
