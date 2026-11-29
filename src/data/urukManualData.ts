import heroCoffeeImg from '../assets/images/uruk_hero_coffee_1795894481246.jpg';
import academyBaristaImg from '../assets/images/uruk_academy_barista_1795894480145.jpg';
import warehouseSupplyImg from '../assets/images/uruk_warehouse_supply_1795894480879.jpg';

export interface SectionLink {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  inTopBar?: boolean;
}

export interface OverviewPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  targetSectionId: string;
}

export interface ResponsibilityGroup {
  title: string;
  items: string[];
}

export type EmployeeTier = 'executive' | 'management' | 'operations' | 'finance';

export interface EmployeeProfile {
  id: string;
  name: string;
  roleTitle: string;
  shortRole: string;
  department: string;
  tier: EmployeeTier;
  level: 1 | 2 | 3;
  summaryLine: string;
  objective: string;
  reportsTo: string;
  operationalCoordination?: string;
  responsibilityGroups: ResponsibilityGroup[];
  authorities: string[];
  restrictions?: string[];
  reportsReceived?: string[];
}

export interface AcademyPillar {
  id: string;
  ownerName: string;
  role: string;
  summary: string;
  items: string[];
}

export interface AcademyStep {
  step: string;
  title: string;
  owner: string;
  detail: string;
}

export interface InventoryRole {
  roleLabel: string;
  ownerName: string;
  scope: string;
}

export interface InventoryProcedure {
  number: string;
  title: string;
  detail: string;
}

export type ApprovalCategory = 'all' | 'ceo' | 'delegated' | 'budget' | 'finance';

export interface AuthorityRow {
  id: string;
  decision: string;
  executor: string;
  approval: string;
  category: Exclude<ApprovalCategory, 'all'>;
}

export interface SalesStage {
  step: string;
  title: string;
  owner: string;
  action: string;
  output: string;
  nextStepLabel: string;
}

export interface ReportOwnerBlock {
  owner: string;
  role: string;
  items: string[];
}

export interface PolicyRule {
  number: string;
  text: string;
}

export const GENERATED_IMAGES = {
  hero: heroCoffeeImg,
  academy: academyBaristaImg,
  warehouse: warehouseSupplyImg,
} as const;

export const MANUAL_META = {
  brand: 'URUK',
  companyFull: 'URUK للقهوة وتوريد المشروبات',
  businessUnits: 'توريد القهوة والمشروبات · أكاديمية URUK',
  documentTitle: 'الدليل الإداري والتشغيلي',
  versionLabel: 'الإصدار الأول — نوفمبر 2026',
  ultimateGoal:
    'بناء شركة منظمة ومستقلة في عملها اليومي، لها نظام واضح للإدارة والمبيعات والتوزيع والتدريب والمحاسبة، وقادرة على التوسع دون الاعتماد على شخص واحد في كل قرار.',
} as const;

export const MANUAL_SECTIONS: SectionLink[] = [
  {
    id: 'overview',
    number: '01',
    title: 'نظرة عامة',
    shortTitle: 'نظرة عامة',
    subtitle: 'تعريف الشركة والأقسام الرئيسية',
    inTopBar: true,
  },
  {
    id: 'org-chart',
    number: '02',
    title: 'الهيكل التنظيمي والفريق',
    shortTitle: 'الهيكل والفريق',
    subtitle: 'الإدارة، الفريق، والتبعية المباشرة',
    inTopBar: true,
  },
  {
    id: 'academy',
    number: '03',
    title: 'أكاديمية URUK',
    shortTitle: 'الأكاديمية',
    subtitle: 'التدريب العملي وتطوير الدورات',
  },
  {
    id: 'inventory',
    number: '04',
    title: 'المستودع والمخزون',
    shortTitle: 'المخزون',
    subtitle: 'المسؤوليات، القواعد، وإجراءات الجرد',
  },
  {
    id: 'authority',
    number: '05',
    title: 'مصفوفة الصلاحيات',
    shortTitle: 'الصلاحيات',
    subtitle: 'من ينفّذ ومن يوافق على كل قرار',
    inTopBar: true,
  },
  {
    id: 'workflows',
    number: '06',
    title: 'خطوات البيع',
    shortTitle: 'خطوات البيع',
    subtitle: 'مسار الطلب من أول تواصل حتى المتابعة',
    inTopBar: true,
  },
  {
    id: 'reports',
    number: '07',
    title: 'التقارير والاجتماعات',
    shortTitle: 'التقارير',
    subtitle: 'التقارير الأسبوعية والمراجعة الشهرية',
    inTopBar: true,
  },
  {
    id: 'policies',
    number: '08',
    title: 'القواعد العامة',
    shortTitle: 'القواعد',
    subtitle: 'القواعد العشر للعمل داخل URUK',
  },
];

export const OVERVIEW_PILLARS: OverviewPillar[] = [
  {
    id: 'pillar-exec',
    number: '01',
    title: 'الإدارة والهيكل',
    summary: 'توزيع واضح للأدوار وخطوط التبعية المباشرة.',
    targetSectionId: 'org-chart',
  },
  {
    id: 'pillar-authority',
    number: '02',
    title: 'الصلاحيات والمالية',
    summary: 'حدود واضحة للقرارات ورقابة مالية مستقلة.',
    targetSectionId: 'authority',
  },
  {
    id: 'pillar-sales',
    number: '03',
    title: 'المبيعات والمستودع',
    summary: 'مسار منظم للطلبات والمخزون والتوصيل.',
    targetSectionId: 'workflows',
  },
  {
    id: 'pillar-academy',
    number: '04',
    title: 'أكاديمية URUK',
    summary: 'دورات عملية للباريستا وفرق الكافيهات.',
    targetSectionId: 'academy',
  },
];

export const ORGANIZATIONAL_NOTE =
  'ملاحظة تنظيمية: تم اعتماد مسمى «المدير العام» لزين بدلاً من مدير عمليات فقط لأنه يدير العمل اليومي للشركة بالتنسيق المباشر مع الرئيس التنفيذي، مع بقاء السيد مرتضى صاحب القرار النهائي في الأمور الاستراتيجية والمالية وتوزيع مهام الموظفين.';

export const EMPLOYEES: EmployeeProfile[] = [
  {
    id: 'murtada',
    name: 'السيد مرتضى',
    roleTitle: 'المالك والرئيس التنفيذي',
    shortRole: 'الرئيس التنفيذي',
    department: 'الإدارة العليا',
    tier: 'executive',
    level: 1,
    summaryLine: 'القيادة العليا، القرارات الاستراتيجية، وتوزيع مهام الموظفين والاعتمادات المالية.',
    objective:
      'قيادة الشركة وتحديد توجهها السنوي وضمان نموها واستقرارها المالي والتجاري.',
    reportsTo: 'السلطة العليا وصاحب القرار النهائي في الشركة',
    responsibilityGroups: [
      {
        title: 'المسؤوليات الرئيسية',
        items: [
          'تحديد الرؤية والأهداف السنوية.',
          'اعتماد خطط التوسع والمشاريع الجديدة.',
          'اعتماد الميزانية والمصاريف الرئيسية.',
          'الموافقة على الموردين والعقود والشراكات المهمة.',
          'اعتماد أسعار البيع وسياسة الخصومات.',
          'توزيع مهام الموظفين.',
          'متابعة الأداء العام للشركة.',
          'الإشراف على المدير العام ومدير التسويق والمبيعات.',
          'اتخاذ قرارات التوظيف والتوسع والاستثمارات.',
        ],
      },
    ],
    authorities: [
      'اعتماد الميزانيات والمصاريف الرئيسية والالتزامات المالية.',
      'توزيع واعتماد مهام الموظفين.',
      'اعتماد أسعار البيع والخصومات الاستثنائية وأسعار الدورات.',
      'اعتماد التوظيف والشراكات والعقود والخطط التسويقية.',
      'الإشراف المباشر على المدير العام ومدير التسويق والمحاسب.',
    ],
    reportsReceived: [
      'تقرير الإدارة والعمليات من زين.',
      'تقرير التسويق والمبيعات من هيثم.',
      'التقرير المالي من باقر.',
    ],
  },
  {
    id: 'zain',
    name: 'زين',
    roleTitle: 'المدير العام — العمليات والتدريب',
    shortRole: 'المدير العام',
    department: 'الإدارة التنفيذية',
    tier: 'management',
    level: 2,
    summaryLine: 'إدارة العمل اليومي والطلبات والمستودع وفريق العمليات، وإدارة التدريب في الأكاديمية.',
    objective:
      'إدارة التشغيل اليومي للشركة، ضمان تجهيز الطلبات بجودة عالية، ومتابعة الفريق والأكاديمية.',
    reportsTo: 'السيد مرتضى (الرئيس التنفيذي) مباشرة',
    operationalCoordination: 'تنسيق يومي مع هيثم في المبيعات والأكاديمية، ومع باقر في المخزون والفواتير',
    responsibilityGroups: [
      {
        title: 'إدارة العمليات اليومية',
        items: [
          'تنظيم ومتابعة العمل اليومي.',
          'متابعة أداء محمد وسجاد.',
          'متابعة جاهزية المنتجات والمخزون.',
          'الإشراف على تجهيز الطلبات وجودة المنتجات والخدمات.',
          'معالجة المشكلات التشغيلية وشكاوى العملاء.',
          'التنسيق مع المحاسب ورفع التقارير للرئيس التنفيذي.',
        ],
      },
      {
        title: 'تنسيق المبيعات',
        items: [
          'التواصل مع العملاء الحاليين ومتابعة إعادة الشراء.',
          'المساعدة في إغلاق الصفقات.',
          'متابعة العملاء المحتملين مع محمد.',
          'التنسيق مع هيثم بخصوص العروض والأسعار.',
        ],
      },
      {
        title: 'إدارة التدريب في أكاديمية URUK',
        items: [
          'إدارة البرامج التعليمية وإعداد دورات الباريستا والمناهج.',
          'تقديم التدريب العملي والنظري.',
          'تقييم المتدربين وتطوير البرامج ومتابعة جودة التدريب.',
        ],
      },
    ],
    authorities: [
      'متابعة تنفيذ المهام اليومية المعتمدة من الرئيس التنفيذي.',
      'تنظيم جداول العمل والإجازات وفق سياسة الشركة.',
      'متابعة الموظفين ومحاسبتهم على تنفيذ مهامهم.',
      'إيقاف تجهيز أي طلب غير مطابق للمواصفات.',
      'طلب شراء المواد الناقصة وفق إجراءات الشراء.',
      'اقتراح تحسينات على سير العمل.',
    ],
    restrictions: [
      'لا يحق له منفرداً اعتماد مصاريف كبيرة.',
      'لا يحق له منفرداً تغيير الأسعار الأساسية أو منح خصومات خارج السياسة.',
      'لا يحق له منفرداً توقيع التزامات مالية غير معتمدة.',
    ],
  },
  {
    id: 'haitham',
    name: 'هيثم',
    roleTitle: 'مدير التسويق والمبيعات وتطوير الأعمال',
    shortRole: 'مدير التسويق والمبيعات',
    department: 'الإدارة التنفيذية',
    tier: 'management',
    level: 2,
    summaryLine: 'التسويق والحملات، جذب الكافيهات والمطاعم، تطوير الأعمال والشراكات، وتسويق الأكاديمية.',
    objective:
      'زيادة مبيعات URUK وتوسيع قاعدة العملاء وبناء العلامة التجارية وفتح فرص نمو جديدة.',
    reportsTo: 'السيد مرتضى (الرئيس التنفيذي) مباشرة',
    operationalCoordination: 'تنسيق مستمر مع زين في المبيعات والأكاديمية، ومع باقر في متابعة الإيرادات',
    responsibilityGroups: [
      {
        title: 'إدارة التسويق',
        items: [
          'وضع الخطة التسويقية الشهرية والسنوية.',
          'إدارة حسابات التواصل الاجتماعي وخطة المحتوى.',
          'إدارة الحملات الإعلانية وتطوير الهوية التجارية.',
          'إعداد أفكار الفيديوهات والتصاميم وتسويق المنتجات الجديدة.',
          'تسويق أكاديمية URUK.',
          'متابعة المنافسين والسوق ونتائج الحملات.',
        ],
      },
      {
        title: 'تطوير المبيعات',
        items: [
          'وضع أهداف المبيعات بالتنسيق مع الإدارة.',
          'البحث عن عملاء جدد من الكافيهات والمطاعم والفنادق وبناء قاعدة عملاء.',
          'تطوير العروض والباقات التجارية وخطط جذب العملاء.',
          'بناء علاقات تجارية مع الشركات والمقاهي.',
          'متابعة أداء المبيعات مع زين ومحمد وتحليل أسباب خسارة الصفقات.',
          'تطوير خطط الحفاظ على العملاء ومتابعة عائد الحملات.',
        ],
      },
      {
        title: 'تطوير الأعمال',
        items: [
          'البحث عن موردين وشراكات جديدة.',
          'دراسة مناطق توزيع جديدة واقتراح منتجات إضافية.',
          'تطوير التعاون مع الكافيهات والفنادق والشراكات التدريبية للأكاديمية.',
        ],
      },
    ],
    authorities: [
      'إدارة الأنشطة والحملات التسويقية ضمن الميزانية المعتمدة.',
      'إعداد العروض التسويقية والتجارية وحملات جذب العملاء.',
      'متابعة فريق المبيعات واقتراح الأسعار والعروض والخصومات.',
      'التواصل والتفاوض الأولي مع العملاء والشركاء.',
    ],
    restrictions: [
      'لا يحق له منفرداً اعتماد أسعار نهائية جديدة.',
      'لا يحق له منفرداً اعتماد التزامات مالية.',
      'لا يحق له منفرداً منح خصومات استثنائية دون موافقة الرئيس التنفيذي.',
    ],
  },
  {
    id: 'mohammed',
    name: 'محمد',
    roleTitle: 'باريستا وتجهيز الطلبات ودعم المبيعات',
    shortRole: 'باريستا ودعم مبيعات',
    department: 'فريق المبيعات والعمليات',
    tier: 'operations',
    level: 3,
    summaryLine: 'تجهيز الطلبات بدقة، متابعة الجودة ونواقص المخزون، واستقبال استفسارات العملاء.',
    objective:
      'تجهيز طلبات العملاء بدقة وجودة، دعم المبيعات وخدمة العملاء، والإبلاغ الفوري عن النواقص.',
    reportsTo: 'زين (المدير العام)',
    responsibilityGroups: [
      {
        title: 'المسؤوليات اليومية',
        items: [
          'تجهيز طلبات العملاء والتأكد من صحة الكميات والأصناف.',
          'الحفاظ على نظافة وترتيب منطقة التحضير ومتابعة جودة المنتجات.',
          'استقبال استفسارات العملاء وعرض المنتجات المناسبة لهم.',
          'تسجيل طلبات العملاء ومتابعة الحاليين والطلبات غير المكتملة.',
          'إبلاغ زين فوراً بأي نقص في المخزون.',
          'مساعدة زين في التدريب داخل الأكاديمية عند الحاجة وبحسب خبرته.',
        ],
      },
    ],
    authorities: [
      'استقبال الطلبات والاستفسارات وتسجيلها.',
      'تقديم المعلومات المعتمدة عن المنتجات وترشيح الأنسب للعميل.',
      'الإبلاغ عن مشاكل الجودة أو نقص المخزون.',
    ],
    restrictions: [
      'الالتزام بالأسعار المعتمدة دون منح خصومات غير مصرح بها.',
      'عدم إخراج أي بضاعة من المستودع دون تسجيل.',
    ],
  },
  {
    id: 'sajjad',
    name: 'سجاد',
    roleTitle: 'مسؤول التوصيل واللوجستيات',
    shortRole: 'مسؤول التوصيل',
    department: 'فريق المبيعات والعمليات',
    tier: 'operations',
    level: 3,
    summaryLine: 'استلام الطلبات ومطابقتها مع الفاتورة، التوصيل بالموعد، وتوثيق الاستلام والتحصيل.',
    objective:
      'توصيل الطلبات بسلامة وفي وقتها المحدد مع مطابقة الفواتير وتسليم المبالغ المحصلة للمحاسب.',
    reportsTo: 'زين (المدير العام)',
    responsibilityGroups: [
      {
        title: 'مسؤوليات التوصيل والتحصيل',
        items: [
          'استلام الطلبات الجاهزة ومطابقتها مع الفاتورة.',
          'التأكد من سلامة المنتجات والحفاظ عليها أثناء النقل.',
          'توصيل الطلبات في الوقت المحدد وأخذ إثبات استلام العميل.',
          'تسليم المبالغ المحصلة إلى المحاسب (باقر).',
          'تسجيل حالات التأخير أو الإرجاع والإبلاغ عن أي مشكلة في التوصيل.',
        ],
      },
    ],
    authorities: [
      'تنظيم مسار التوصيل اليومي بالتنسيق مع زين.',
      'رفض استلام أي طلب ناقص أو غير مطابق للفاتورة وإعادته للمسؤول.',
    ],
    restrictions: [
      'لا يسلّم أي طلب غير مطابق للفاتورة.',
      'يسلّم كافة المبالغ المحصلة للمحاسب دون احتجاز.',
    ],
  },
  {
    id: 'baqer',
    name: 'باقر',
    roleTitle: 'المحاسب ومسؤول المالية',
    shortRole: 'المحاسب',
    department: 'الإدارة المالية',
    tier: 'finance',
    level: 3,
    summaryLine: 'إصدار الفواتير، ضبط المبيعات والمصاريف والديون، ومطابقة الصندوق والمخزون مالياً.',
    objective:
      'ضبط السجلات المالية والفواتير والمطابقات بدقة واستقلالية، ورفع التقارير المالية مباشرة للرئيس التنفيذي.',
    reportsTo: 'السيد مرتضى (الرئيس التنفيذي) مباشرة',
    operationalCoordination: 'يتعاون تشغيلياً مع زين وهيثم — ولا يتبع إدارياً للمدير العام',
    responsibilityGroups: [
      {
        title: 'المسؤوليات المحاسبية والمالية',
        items: [
          'إصدار الفواتير وتسجيل جميع المبيعات والمشتريات.',
          'تسجيل المصروفات والإيرادات والمقبوضات والمدفوعات.',
          'متابعة الديون على العملاء ومستحقات الموردين.',
          'مطابقة الصندوق والحسابات البنكية وحفظ المستندات المالية.',
          'إعداد التقارير المالية وتقارير الأرباح والخسائر.',
          'متابعة رواتب ومستحقات الموظفين.',
          'تسجيل حركة المخزون مالياً بالتنسيق مع زين.',
        ],
      },
    ],
    authorities: [
      'إصدار الفواتير وتسجيل جميع العمليات المالية.',
      'طلب الإيصالات والمستندات من الموظفين.',
      'التنبيه عن أي فروقات مالية أو ديون متأخرة.',
      'إعداد تقارير الالتزامات المالية.',
    ],
    restrictions: [
      'لا يحق له اعتماد الصرف لنفسه.',
      'لا يحق له تغيير الأسعار أو شطب الديون.',
      'لا يحق له إجراء أي مدفوعات غير معتمدة.',
    ],
  },
];

export const ACADEMY_OBJECTIVE =
  'تقديم دورات عملية متخصصة في القهوة والمشروبات لتأهيل الأفراد وتدريب فرق العمل داخل الكافيهات.';

export const ACADEMY_PILLARS: AcademyPillar[] = [
  {
    id: 'academy-zain',
    ownerName: 'زين',
    role: 'إدارة التدريب والمحتوى العملي',
    summary: 'مسؤول عن المناهج والتدريب العملي وتقييم المتدربين وجودة الدورة.',
    items: [
      'إدارة البرامج التعليمية وإعداد المناهج.',
      'تقديم التدريب العملي وتطوير محتوى الدورات.',
      'تقييم الطلاب ومتابعة جودة التدريب.',
      'تحديد المعدات والمواد اللازمة لكل دورة.',
    ],
  },
  {
    id: 'academy-haitham',
    ownerName: 'هيثم',
    role: 'التسويق والتسجيل وتطوير البرامج',
    summary: 'مسؤول عن تسويق الدورات وجذب المتدربين وبناء الشراكات مع الكافيهات.',
    items: [
      'وضع خطة التسويق والهوية الإعلانية للدورات.',
      'إدارة الحملات وجذب الطلاب وإعداد العروض والباقات.',
      'متابعة التسجيلات من الناحية التجارية.',
      'بناء شراكات مع الكافيهات ودراسة تدريب فرق العمل داخلها.',
    ],
  },
];

export const ACADEMY_WORKFLOW: AcademyStep[] = [
  {
    step: '01',
    title: 'تحديد الدورة',
    owner: 'زين وهيثم',
    detail: 'الاتفاق على موضوع الدورة والفئة المستهدفة وموعدها.',
  },
  {
    step: '02',
    title: 'إعداد المحتوى',
    owner: 'زين',
    detail: 'تجهيز المنهج العملي والنظري والمواد التدريبية المطلوبة.',
  },
  {
    step: '03',
    title: 'اعتماد السعر',
    owner: 'هيثم وزين ← الرئيس التنفيذي',
    detail: 'تحديد سعر الدورة وميزانيتها وأخذ موافقة الرئيس التنفيذي.',
  },
  {
    step: '04',
    title: 'التسويق والإعلان',
    owner: 'هيثم',
    detail: 'إطلاق الحملة الإعلانية والباقات لجذب المسجلين.',
  },
  {
    step: '05',
    title: 'استقبال التسجيلات',
    owner: 'هيثم',
    detail: 'الرد على الاستفسارات وتسجيل بيانات المتدربين.',
  },
  {
    step: '06',
    title: 'تأكيد الدفع',
    owner: 'باقر وهيثم',
    detail: 'استلام الرسوم وتوثيق الدفع لتثبيت المقعد رسمياً.',
  },
  {
    step: '07',
    title: 'تنفيذ التدريب',
    owner: 'زين (وبمساعدة محمد عند الحاجة)',
    detail: 'تقديم الدورة العملية والنظرية وفق المنهج المعتمد.',
  },
  {
    step: '08',
    title: 'تقييم المتدربين',
    owner: 'زين',
    detail: 'اختبار وتقييم مستوى كل متدرب في نهاية الدورة.',
  },
  {
    step: '09',
    title: 'آراء الطلاب',
    owner: 'زين وهيثم',
    detail: 'جمع ملاحظات المتدربين لتحسين الدورات القادمة.',
  },
  {
    step: '10',
    title: 'تقرير النتائج',
    owner: 'زين وهيثم ← الرئيس التنفيذي',
    detail: 'رفع ملخص نتائج التدريب والعائد للإدارة العليا.',
  },
];

export const INVENTORY_ROLES: InventoryRole[] = [
  {
    roleLabel: 'المسؤول الرئيسي',
    ownerName: 'زين',
    scope: 'الإشراف على المستودع والحد الأدنى للكميات وطلبات الشراء والجرد.',
  },
  {
    roleLabel: 'المساعد التشغيلي',
    ownerName: 'محمد',
    scope: 'المساعدة في التنظيم والجرد والإبلاغ الفوري عن أي نقص أو تلف.',
  },
  {
    roleLabel: 'المطابقة المالية',
    ownerName: 'باقر',
    scope: 'تسجيل حركة المخزون مالياً ومقارنة الجرد الفعلي بالسجلات.',
  },
];

export const INVENTORY_PROCEDURES: InventoryProcedure[] = [
  {
    number: '01',
    title: 'تسجيل كل منتج',
    detail: 'إدخال كل صنف في سجل المستودع فور وصوله.',
  },
  {
    number: '02',
    title: 'اسم الصنف ورمزه',
    detail: 'تخصيص اسم واضح ورمز موحد لكل منتج.',
  },
  {
    number: '03',
    title: 'الكمية المتوفرة',
    detail: 'تحديث الرصيد المتاح باستمرار بعد كل حركة.',
  },
  {
    number: '04',
    title: 'تاريخ الدخول والخروج',
    detail: 'توثيق كل وارد وصادر بالتاريخ والكمية.',
  },
  {
    number: '05',
    title: 'تواريخ الصلاحية',
    detail: 'متابعة تواريخ الانتهاء لصرف الأقدم أولاً.',
  },
  {
    number: '06',
    title: 'الحد الأدنى للمخزون',
    detail: 'تحديد نقطة إعادة الطلب قبل نفاد الصنف.',
  },
  {
    number: '07',
    title: 'التالف والمرتجع',
    detail: 'تسجيل أي بضاعة تالفة أو مرتجعة بوضوح.',
  },
  {
    number: '08',
    title: 'جرد أسبوعي',
    detail: 'فحص أسبوعي للأصناف سريعة الحركة.',
  },
  {
    number: '09',
    title: 'جرد شهري شامل',
    detail: 'جرد كامل للمستودع ومطابقته مع الحسابات.',
  },
];

export const MANDATORY_INVENTORY_RULES: string[] = [
  'لا تدخل أي بضاعة إلى المستودع دون تسجيل.',
  'لا تخرج أي بضاعة دون طلب أو مستند بيع.',
  'كل طلب مؤكد يُخصم مباشرة من رصيد المخزون.',
  'أي نقص في الكميات يُبلَّغ عنه فوراً.',
  'تتم مقارنة المخزون الفعلي بالسجلات المحاسبية باستمرار.',
];

export const AUTHORITY_MATRIX: AuthorityRow[] = [
  {
    id: 'auth-1',
    decision: 'إدارة العمل اليومي',
    executor: 'زين',
    approval: 'ضمن صلاحياته',
    category: 'delegated',
  },
  {
    id: 'auth-2',
    decision: 'توزيع مهام الموظفين',
    executor: 'الرئيس التنفيذي',
    approval: 'الرئيس التنفيذي',
    category: 'ceo',
  },
  {
    id: 'auth-3',
    decision: 'الخطة التسويقية',
    executor: 'هيثم',
    approval: 'الرئيس التنفيذي',
    category: 'ceo',
  },
  {
    id: 'auth-4',
    decision: 'الحملات ضمن الميزانية',
    executor: 'هيثم',
    approval: 'وفق الميزانية المعتمدة',
    category: 'budget',
  },
  {
    id: 'auth-5',
    decision: 'تغيير أسعار المنتجات',
    executor: 'الإدارة',
    approval: 'الرئيس التنفيذي',
    category: 'ceo',
  },
  {
    id: 'auth-6',
    decision: 'الخصومات الاستثنائية',
    executor: 'هيثم / زين',
    approval: 'الرئيس التنفيذي',
    category: 'ceo',
  },
  {
    id: 'auth-7',
    decision: 'شراء المواد',
    executor: 'زين',
    approval: 'حسب ميزانية الشراء',
    category: 'budget',
  },
  {
    id: 'auth-8',
    decision: 'المصروفات',
    executor: 'مقدم الطلب',
    approval: 'صاحب الصلاحية المالية',
    category: 'finance',
  },
  {
    id: 'auth-9',
    decision: 'إصدار الفواتير',
    executor: 'باقر',
    approval: 'وفق الطلب المعتمد',
    category: 'delegated',
  },
  {
    id: 'auth-10',
    decision: 'التوظيف',
    executor: 'الإدارة',
    approval: 'الرئيس التنفيذي',
    category: 'ceo',
  },
  {
    id: 'auth-11',
    decision: 'الشراكات والعقود',
    executor: 'هيثم',
    approval: 'الرئيس التنفيذي',
    category: 'ceo',
  },
  {
    id: 'auth-12',
    decision: 'تنظيم الأكاديمية',
    executor: 'زين',
    approval: 'ضمن الخطة المعتمدة',
    category: 'delegated',
  },
  {
    id: 'auth-13',
    decision: 'أسعار الدورات',
    executor: 'هيثم وزين',
    approval: 'الرئيس التنفيذي',
    category: 'ceo',
  },
  {
    id: 'auth-14',
    decision: 'الجرد والمطابقة',
    executor: 'زين ومحمد',
    approval: 'مراجعة باقر',
    category: 'finance',
  },
];

export const FINANCIAL_GOVERNANCE_RULE =
  'قاعدة مالية أساسية: كل عملية مالية تحتاج مستنداً وموافقة حسب الجدول أعلاه، ولا يجوز لشخص واحد أن يعتمد العملية ويصرفها ويراجعها بنفسه.';

export const SALES_WORKFLOW: SalesStage[] = [
  {
    step: '01',
    title: 'التسويق وجذب العميل',
    owner: 'هيثم',
    action: 'استهداف الكافيهات والمطاعم والفنادق عبر الحملات والتواصل التجاري.',
    output: 'عميل محتمل مهتم بالمنتجات.',
    nextStepLabel: '02 — تسجيل البيانات',
  },
  {
    step: '02',
    title: 'تسجيل البيانات',
    owner: 'هيثم / فريق المبيعات',
    action: 'حفظ اسم الكافيه ورقم المسؤول والموقع والاحتياج الأولي.',
    output: 'بيانات عميل مسجلة ومرتبة.',
    nextStepLabel: '03 — التواصل مع العميل',
  },
  {
    step: '03',
    title: 'التواصل مع العميل',
    owner: 'زين أو محمد',
    action: 'الاتصال بالعميل ومعرفة طبيعة شغله ومتطلباته اليومية.',
    output: 'فهم واضح لاحتياج العميل.',
    nextStepLabel: '04 — ترشيح المنتجات',
  },
  {
    step: '04',
    title: 'ترشيح المنتجات',
    owner: 'زين أو محمد',
    action: 'اقتراح الأصناف والكميات الأنسب لنشاط العميل وفق المعلومات المعتمدة.',
    output: 'قائمة أصناف وكميات مقترحة.',
    nextStepLabel: '05 — عرض السعر',
  },
  {
    step: '05',
    title: 'عرض السعر',
    owner: 'زين / هيثم',
    action: 'إرسال عرض سعر بالأسعار المعتمدة (وأي خصم استثنائي بموافقة الرئيس التنفيذي).',
    output: 'عرض سعر رسمي للعميل.',
    nextStepLabel: '06 — تأكيد الطلب',
  },
  {
    step: '06',
    title: 'تأكيد الطلب',
    owner: 'زين أو محمد',
    action: 'تثبيت موافقة العميل على الأصناف والكميات وموعد التوصيل.',
    output: 'طلب بيع مؤكد.',
    nextStepLabel: '07 — إصدار الفاتورة',
  },
  {
    step: '07',
    title: 'إصدار الفاتورة',
    owner: 'باقر',
    action: 'إصدار الفاتورة الرسمية بناءً على الطلب المعتمد وتسجيلها في المبيعات.',
    output: 'فاتورة مرقمة وموثقة.',
    nextStepLabel: '08 — تجهيز الطلب',
  },
  {
    step: '08',
    title: 'تجهيز الطلب',
    owner: 'محمد',
    action: 'تحضير الأصناف والكميات من المستودع وخصمها من الرصيد.',
    output: 'طلب مجهز ومغلف.',
    nextStepLabel: '09 — فحص الجودة',
  },
  {
    step: '09',
    title: 'فحص الجودة',
    owner: 'زين',
    action: 'مراجعة سلامة الطلب ومطابقته قبل التسليم، وإيقافه إذا وجد خطأ.',
    output: 'طلب مطابق وجاهز للتوصيل.',
    nextStepLabel: '10 — التوصيل',
  },
  {
    step: '10',
    title: 'التوصيل والتسليم',
    owner: 'سجاد',
    action: 'مطابقة الطلب مع الفاتورة، التوصيل بالموعد، وأخذ إثبات استلام العميل.',
    output: 'طلب مسلّم بإثبات استلام.',
    nextStepLabel: '11 — تسجيل الدفع',
  },
  {
    step: '11',
    title: 'تسجيل الدفع',
    owner: 'باقر (واستلام التحصيل من سجاد)',
    action: 'قيد المبلغ المقبوض أو الذمة المستحقة ومطابقة الصندوق.',
    output: 'قيد مالي مكتمل.',
    nextStepLabel: '12 — متابعة العميل',
  },
  {
    step: '12',
    title: 'متابعة العميل',
    owner: 'هيثم أو زين',
    action: 'التأكد من رضا العميل وتحديد موعد إعادة الشراء القادم.',
    output: 'علاقة مستمرة وطلبات متكررة.',
    nextStepLabel: 'نهاية الدورة وبداية إعادة الشراء',
  },
];

export const WEEKLY_REPORTS: ReportOwnerBlock[] = [
  {
    owner: 'زين',
    role: 'المدير العام',
    items: [
      'إجمالي الطلبات المنفذة.',
      'أداء فريق العمليات.',
      'حركة المخزون.',
      'نتائج الأكاديمية.',
      'المشكلات والحلول.',
    ],
  },
  {
    owner: 'هيثم',
    role: 'مدير التسويق والمبيعات',
    items: [
      'المبيعات والإيرادات بالتنسيق مع باقر.',
      'العملاء الجدد والعملاء المحتملون.',
      'نتائج الحملات الإعلانية.',
      'الصفقات التي تم إغلاقها.',
      'خطة الأسبوع القادم.',
    ],
  },
  {
    owner: 'باقر',
    role: 'المحاسب',
    items: [
      'الإيرادات والمصروفات.',
      'الديون المستحقة.',
      'المقبوضات والمدفوعات.',
      'الفواتير الصادرة.',
      'الالتزامات المالية.',
    ],
  },
];

export const MONTHLY_REVIEW_ITEMS: { number: string; title: string; detail: string }[] = [
  { number: '01', title: 'الإيرادات والأرباح', detail: 'مراجعة إجمالي الدخل وصافي الربح من السجلات المالية.' },
  { number: '02', title: 'المبيعات حسب المنتجات', detail: 'معرفة الأصناف الأعلى طلباً والأصناف البطيئة.' },
  { number: '03', title: 'العملاء الجدد والمتكررون', detail: 'قياس نمو العملاء واستمرار إعادة الشراء.' },
  { number: '04', title: 'أداء الأكاديمية', detail: 'عدد الدورات والمتدربين وتقييمات الجودة والعائد.' },
  { number: '05', title: 'المخزون والتالف', detail: 'نتائج الجرد الشهري الشامل وحالات التلف أو الإرجاع.' },
  { number: '06', title: 'المصروفات', detail: 'مراجعة الصرف الفعلي مقارنة بالميزانية المعتمدة.' },
  { number: '07', title: 'أداء التسويق', detail: 'نتائج الحملات وتأثيرها الفعلي على المبيعات.' },
  { number: '08', title: 'التحديات والفرص', detail: 'المعوقات التي ظهرت وفرص التوسع المتاحة.' },
  { number: '09', title: 'أهداف الشهر القادم', detail: 'تحديد الأولويات العملية للشهر الجديد.' },
];

export const GENERAL_POLICIES: PolicyRule[] = [
  { number: '01', text: 'كل موظف مسؤول عن مهامه المحددة.' },
  { number: '02', text: 'لا يجوز تجاوز التسلسل الإداري إلا في الحالات الطارئة.' },
  { number: '03', text: 'جميع الطلبات والفواتير يجب أن تكون مسجلة.' },
  { number: '04', text: 'لا يجوز إخراج منتجات من المستودع دون تسجيل.' },
  { number: '05', text: 'لا يجوز منح خصومات دون صلاحية.' },
  { number: '06', text: 'يجب احترام أوقات العمل والاجتماعات.' },
  { number: '07', text: 'يجب الإبلاغ عن المشكلات فور حدوثها.' },
  { number: '08', text: 'يجب الحفاظ على سرية معلومات العملاء والأسعار.' },
  { number: '09', text: 'كل موظف مسؤول عن جودة عمله.' },
  { number: '10', text: 'الجميع يعمل لهدف واحد: نمو URUK ورضا العملاء.' },
];

export interface SearchableItem {
  id: string;
  category: string;
  title: string;
  snippet: string;
  sectionId: string;
  employeeId?: string;
}

export function buildSearchIndex(): SearchableItem[] {
  const items: SearchableItem[] = [];

  for (const emp of EMPLOYEES) {
    const allResp = emp.responsibilityGroups.flatMap((g) => g.items).join(' ');
    const allAuth = emp.authorities.join(' ');
    const allRestr = (emp.restrictions ?? []).join(' ');
    items.push({
      id: `emp-${emp.id}`,
      category: 'فريق العمل',
      title: `${emp.name} — ${emp.roleTitle}`,
      snippet: `${emp.summaryLine} ${allResp} ${allAuth} ${allRestr}`,
      sectionId: 'org-chart',
      employeeId: emp.id,
    });
  }

  for (const row of AUTHORITY_MATRIX) {
    items.push({
      id: `auth-${row.id}`,
      category: 'مصفوفة الصلاحيات',
      title: row.decision,
      snippet: `التنفيذ: ${row.executor} · الموافقة: ${row.approval}`,
      sectionId: 'authority',
    });
  }

  for (const rule of MANDATORY_INVENTORY_RULES) {
    items.push({
      id: `inv-${rule.slice(0, 14)}`,
      category: 'قواعد المخزون',
      title: rule,
      snippet: 'إدارة المستودع والمخزون — زين ومحمد وباقر',
      sectionId: 'inventory',
    });
  }

  for (const stage of SALES_WORKFLOW) {
    items.push({
      id: `sales-${stage.step}`,
      category: 'خطوات البيع',
      title: `${stage.step} — ${stage.title}`,
      snippet: `المسؤول: ${stage.owner} · ${stage.action}`,
      sectionId: 'workflows',
    });
  }

  for (const policy of GENERAL_POLICIES) {
    items.push({
      id: `policy-${policy.number}`,
      category: 'القواعد العامة',
      title: `القاعدة ${policy.number}`,
      snippet: policy.text,
      sectionId: 'policies',
    });
  }

  items.push({
    id: 'academy-unit',
    category: 'التدريب',
    title: 'أكاديمية URUK للتدريب',
    snippet: `${ACADEMY_OBJECTIVE} زين للتدريب والمناهج وهيثم للتسويق والشراكات`,
    sectionId: 'academy',
  });

  return items;
}
