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
  latinLabel: string;
  summary: string;
  targetSectionId: string;
}

export interface ResponsibilityGroup {
  title: string;
  latinTitle?: string;
  items: string[];
}

export type EmployeeTier = 'executive' | 'management' | 'operations' | 'finance';

export interface EmployeeProfile {
  id: string;
  name: string;
  englishTitle: string;
  shortEnglishTitle: string;
  arabicTitle: string;
  department: string;
  tier: EmployeeTier;
  level: 1 | 2 | 3;
  objective: string;
  reportsTo: string;
  reportsToId?: string;
  operationalCoordination?: string;
  responsibilityGroups: ResponsibilityGroup[];
  authorities: string[];
  restrictions?: string[];
  reportsReceived?: string[];
}

export interface AcademyPillar {
  id: string;
  ownerName: string;
  englishRole: string;
  arabicRole: string;
  items: string[];
}

export interface AcademyStep {
  step: string;
  title: string;
  latinTitle: string;
  owner: string;
  detail: string;
}

export interface InventoryRole {
  roleLabel: string;
  ownerName: string;
  englishTitle: string;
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
  statusLabel: string;
}

export interface SalesStage {
  step: string;
  latinTitle: string;
  arabicTitle: string;
  owner: string;
  action: string;
  output: string;
  nextStepLabel: string;
}

export interface CustomerField {
  key: string;
  arabicLabel: string;
  latinLabel: string;
  description: string;
  sampleStructure: string;
}

export interface ReportOwnerBlock {
  owner: string;
  englishRole: string;
  items: string[];
}

export interface RoadmapMilestone {
  id: string;
  text: string;
}

export interface RoadmapPhase {
  phaseNumber: string;
  title: string;
  daysRange: string;
  summary: string;
  milestones: RoadmapMilestone[];
}

export interface PolicyRule {
  number: string;
  text: string;
}

export interface DigitalPhase {
  weeks: string;
  title: string;
  description: string;
}

export const GENERATED_IMAGES = {
  hero: heroCoffeeImg,
  academy: academyBaristaImg,
  warehouse: warehouseSupplyImg,
} as const;

export const MANUAL_META = {
  brand: 'URUK',
  companyFull: 'URUK Coffee & Beverage Supply',
  businessUnits: 'Coffee & Beverage Supply · URUK Academy',
  documentTitle: 'الدليل الإداري والتشغيلي الرسمي',
  documentSubtitle: 'الهيكل التنظيمي، المسؤوليات، الصلاحيات، وإجراءات التشغيل',
  versionLabel: 'الإصدار الأول — نوفمبر 2026',
  ultimateGoal:
    'تأسيس شركة منظمة ومستقلة تشغيلياً، تمتلك نظاماً واضحاً للإدارة والمبيعات والتوزيع والتدريب والمحاسبة، وقادرة على التوسع دون الاعتماد على شخص واحد في جميع القرارات والمهام.',
} as const;

export const MANUAL_SECTIONS: SectionLink[] = [
  {
    id: 'overview',
    number: '01',
    title: 'نظرة عامة على الشركة',
    shortTitle: 'نظرة عامة',
    subtitle: 'الهوية والركائز الأربع والإصدار الرسمي',
    inTopBar: true,
  },
  {
    id: 'org-chart',
    number: '02',
    title: 'الهيكل التنظيمي التفاعلي',
    shortTitle: 'الهيكل التنظيمي',
    subtitle: 'المستويات الإدارية وخطوط التبعية المباشرة',
    inTopBar: true,
  },
  {
    id: 'management',
    number: '03',
    title: 'ملفات الإدارة والقيادة',
    shortTitle: 'الإدارة',
    subtitle: 'الرئيس التنفيذي، المدير العام، ومدير التسويق والمبيعات',
    inTopBar: true,
  },
  {
    id: 'departments',
    number: '04',
    title: 'أقسام العمليات والمالية',
    shortTitle: 'الأقسام',
    subtitle: 'فريق المبيعات والتجهيز، التوصيل، والإدارة المالية',
  },
  {
    id: 'academy',
    number: '05',
    title: 'أكاديمية URUK للتدريب',
    shortTitle: 'الأكاديمية',
    subtitle: 'وحدة التعليم العملي وتطوير البرامج التدريبية',
  },
  {
    id: 'inventory',
    number: '06',
    title: 'إدارة المستودع والمخزون',
    shortTitle: 'المخزون',
    subtitle: 'نظام الجرد، المسؤوليات، والقواعد الإلزامية',
  },
  {
    id: 'authority',
    number: '07',
    title: 'مصفوفة الصلاحيات والقرارات',
    shortTitle: 'الصلاحيات',
    subtitle: 'التفويض الإداري وضوابط الاعتماد المالي',
    inTopBar: true,
  },
  {
    id: 'workflows',
    number: '08',
    title: 'سير عمل المبيعات',
    shortTitle: 'سير المبيعات',
    subtitle: 'دورة المبيعات المتكاملة من 12 مرحلة تشغيلية',
    inTopBar: true,
  },
  {
    id: 'reports',
    number: '09',
    title: 'نظام التقارير والاجتماعات',
    shortTitle: 'التقارير',
    subtitle: 'التقارير الأسبوعية والمراجعة الإدارية الشهرية',
  },
  {
    id: 'policies',
    number: '10',
    title: 'القواعد الإدارية العامة',
    shortTitle: 'السياسات',
    subtitle: 'المبادئ العشرة للانضباط والعمل المؤسسي',
  },
];

export const OVERVIEW_PILLARS: OverviewPillar[] = [
  {
    id: 'pillar-exec',
    number: '01',
    title: 'القيادة العليا',
    latinLabel: 'Executive Leadership',
    summary: 'توجيه الرؤية الاستراتيجية، اعتماد الميزانيات والتوسع، وضبط الحوكمة والقرارات النهائية.',
    targetSectionId: 'management',
  },
  {
    id: 'pillar-ops',
    number: '02',
    title: 'العمليات والمبيعات',
    latinLabel: 'Operations & Sales',
    summary: 'إدارة التشغيل اليومي، تجهيز الطلبات، اللوجستيات، وتوسيع قاعدة عملاء الكافيهات والفنادق.',
    targetSectionId: 'departments',
  },
  {
    id: 'pillar-fin',
    number: '03',
    title: 'المالية والإدارة',
    latinLabel: 'Finance & Administration',
    summary: 'فوترة منضبطة، مطابقة الصندوق والمخزون، وتقارير مالية مستقلة ترفع مباشرة للرئيس التنفيذي.',
    targetSectionId: 'authority',
  },
  {
    id: 'pillar-academy',
    number: '04',
    title: 'أكاديمية URUK',
    latinLabel: 'URUK Academy',
    summary: 'تأهيل الباريستا وفرق الكافيهات عبر مناهج عملية احترافية وبرامج تسويقية وشراكات تعليمية.',
    targetSectionId: 'academy',
  },
];

export const ORGANIZATIONAL_NOTE =
  'ملاحظة تنظيمية: تم اعتماد مسمى General Manager لزين بدلاً من Operations Manager لكونه يدير العمليات اليومية للشركة بالتنسيق المباشر مع الرئيس التنفيذي (CEO)، مما يمنحه مسؤولية الإدارة التنفيذية اليومية، مع بقاء السيد مرتضى صاحب القيادة العليا والقرار النهائي في المسائل الاستراتيجية والمالية.';

export const EMPLOYEES: EmployeeProfile[] = [
  {
    id: 'murtada',
    name: 'السيد مرتضى',
    englishTitle: 'CEO — Chief Executive Officer',
    shortEnglishTitle: 'CEO',
    arabicTitle: 'المالك والرئيس التنفيذي — القيادة العليا والقرارات الاستراتيجية',
    department: 'الإدارة العليا',
    tier: 'executive',
    level: 1,
    objective:
      'قيادة الشركة وتحديد اتجاهها الاستراتيجي وضمان نموها واستقرارها المالي والتجاري.',
    reportsTo: 'السلطة التنفيذية العليا وصاحب القرار النهائي في الشركة',
    responsibilityGroups: [
      {
        title: 'المسؤوليات الاستراتيجية والقيادية',
        items: [
          'تحديد الرؤية والأهداف السنوية.',
          'اعتماد خطط التوسع والمشاريع الجديدة.',
          'اعتماد الميزانية والمصاريف الرئيسية.',
          'الموافقة على الموردين والعقود والشراكات المهمة.',
          'اعتماد أسعار البيع وسياسة الخصومات.',
          'متابعة الأداء العام للشركة.',
          'الإشراف على المدير العام ومدير التسويق والمبيعات.',
          'توزيع مهام الموظفين.',
          'اتخاذ القرارات المتعلقة بالتوظيف والتوسع والاستثمارات.',
        ],
      },
    ],
    authorities: [
      'الاعتماد النهائي للميزانيات والمصاريف الرئيسية والالتزامات المالية.',
      'توزيع واعتماد مهام الموظفين.',
      'اعتماد أسعار البيع والخصومات الاستثنائية وأسعار دورات الأكاديمية.',
      'اعتماد التوظيف والشراكات والعقود والخطط التسويقية والتوسعية.',
      'الإشراف المباشر على المدير العام ومدير التسويق والمبيعات والمحاسب.',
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
    englishTitle: 'General Manager — Operations & Training',
    shortEnglishTitle: 'General Manager',
    arabicTitle: 'مدير عام العمليات والتدريب والمبيعات اليومية',
    department: 'الإدارة التنفيذية',
    tier: 'management',
    level: 2,
    objective:
      'إدارة العمليات اليومية للشركة، وضمان تنفيذ الطلبات بكفاءة، وإدارة فريق العمل والأكاديمية.',
    reportsTo: 'السيد مرتضى (CEO) مباشرة',
    operationalCoordination: 'تنسيق يومي مباشر مع هيثم (التسويق والمبيعات) وباقر (المحاسبة)',
    responsibilityGroups: [
      {
        title: 'المسؤوليات الإدارية وإدارة العمليات',
        latinTitle: 'Operations Management',
        items: [
          'تنظيم ومتابعة العمل اليومي.',
          'متابعة أداء محمد وسجاد.',
          'متابعة جاهزية المنتجات والمخزون.',
          'الإشراف على تجهيز الطلبات.',
          'التأكد من جودة المنتجات والخدمات.',
          'معالجة المشكلات التشغيلية.',
          'متابعة شكاوى العملاء المتعلقة بالمنتجات والطلبات.',
          'التنسيق مع المحاسب.',
          'رفع تقارير الإدارة إلى CEO.',
        ],
      },
      {
        title: 'مسؤوليات تنسيق المبيعات',
        latinTitle: 'Sales Coordination',
        items: [
          'التواصل مع العملاء الحاليين.',
          'متابعة طلبات إعادة الشراء.',
          'المساعدة في إغلاق الصفقات.',
          'متابعة العملاء المحتملين مع محمد.',
          'التنسيق مع هيثم بشأن العروض والأسعار.',
        ],
      },
      {
        title: 'مسؤوليات أكاديمية URUK',
        latinTitle: 'URUK Academy Management',
        items: [
          'إدارة الجانب التعليمي والتدريبي.',
          'إعداد برامج دورات الباريستا.',
          'إعداد المناهج التدريبية.',
          'تنفيذ التدريب العملي والنظري.',
          'تقييم المتدربين.',
          'تطوير البرامج التعليمية.',
          'متابعة جودة التدريب ونتائج الطلاب.',
        ],
      },
    ],
    authorities: [
      'متابعة تنفيذ المهام اليومية المعتمدة من الرئيس التنفيذي (CEO).',
      'تنظيم جداول العمل والإجازات وفق سياسة الشركة.',
      'متابعة الموظفين ومحاسبتهم على تنفيذ مهامهم.',
      'إيقاف تجهيز أي طلب غير مطابق للمواصفات.',
      'طلب شراء المواد الناقصة وفق إجراءات الشراء.',
      'اقتراح تطوير العمليات.',
    ],
    restrictions: [
      'لا يحق له منفرداً اعتماد مصاريف كبيرة.',
      'لا يحق له منفرداً تغيير الأسعار الأساسية.',
      'لا يحق له منفرداً منح خصومات خارج السياسة المعتمدة.',
      'لا يحق له منفرداً توقيع التزامات مالية غير معتمدة.',
    ],
  },
  {
    id: 'haitham',
    name: 'هيثم',
    englishTitle: 'Marketing, Sales & Business Development Manager',
    shortEnglishTitle: 'Marketing & Sales Manager',
    arabicTitle: 'مدير التسويق وتطوير الأعمال والمبيعات',
    department: 'الإدارة التنفيذية',
    tier: 'management',
    level: 2,
    objective:
      'زيادة إيرادات URUK، وتوسيع قاعدة العملاء، وبناء العلامة التجارية وتطوير فرص النمو.',
    reportsTo: 'السيد مرتضى (CEO) مباشرة',
    operationalCoordination: 'تنسيق تشغيلي وتجاري مستمر مع زين (العمليات والأكاديمية) وباقر (إيرادات المبيعات)',
    responsibilityGroups: [
      {
        title: 'أولاً: إدارة التسويق',
        latinTitle: 'Marketing Management',
        items: [
          'وضع الخطة التسويقية الشهرية والسنوية.',
          'إدارة حسابات التواصل الاجتماعي.',
          'إعداد خطة المحتوى.',
          'إدارة الحملات الإعلانية.',
          'تطوير الهوية التجارية.',
          'إنتاج أفكار الفيديوهات والتصاميم.',
          'تسويق المنتجات الجديدة.',
          'تسويق URUK Academy.',
          'تحليل المنافسين والسوق.',
          'متابعة النتائج التسويقية.',
        ],
      },
      {
        title: 'ثانياً: تطوير المبيعات',
        latinTitle: 'Sales Development',
        items: [
          'وضع أهداف المبيعات بالتنسيق مع الإدارة.',
          'البحث عن عملاء جدد من الكافيهات والمطاعم والفنادق.',
          'بناء قاعدة بيانات للعملاء.',
          'تطوير العروض التجارية والباقات.',
          'تصميم استراتيجيات اكتساب العملاء.',
          'تطوير علاقات B2B.',
          'متابعة أداء زين ومحمد في المبيعات.',
          'تحليل أسباب خسارة العملاء والصفقات.',
          'تطوير خطط الاحتفاظ بالعملاء.',
          'متابعة الإيرادات الناتجة عن الحملات التسويقية.',
        ],
      },
      {
        title: 'ثالثاً: تطوير الأعمال',
        latinTitle: 'Business Development',
        items: [
          'البحث عن موردين وشراكات جديدة.',
          'اكتشاف فرص التوزيع في مناطق جديدة.',
          'اقتراح منتجات جديدة.',
          'دراسة فرص التوسع الجغرافي.',
          'تطوير فرص التعاون مع الكافيهات والفنادق.',
          'تطوير الشراكات التعليمية للأكاديمية.',
        ],
      },
    ],
    authorities: [
      'إدارة الأنشطة التسويقية ضمن الميزانية المعتمدة.',
      'إعداد العروض التسويقية والتجارية.',
      'تنظيم حملات جذب العملاء.',
      'متابعة فريق المبيعات.',
      'اقتراح أسعار وعروض وخصومات.',
      'التواصل والتفاوض الأولي مع العملاء والشركاء.',
    ],
    restrictions: [
      'لا يحق له منفرداً اعتماد أسعار نهائية جديدة.',
      'لا يحق له منفرداً توقيع أو اعتماد التزامات مالية.',
      'لا يحق له منفرداً منح خصومات استثنائية دون موافقة الإدارة المختصة.',
    ],
  },
  {
    id: 'mohammed',
    name: 'محمد',
    englishTitle: 'Barista, Order Preparation & Sales Support',
    shortEnglishTitle: 'Barista & Sales Support',
    arabicTitle: 'باريستا وتجهيز الطلبات ودعم المبيعات وخدمة العملاء',
    department: 'فريق المبيعات والعمليات',
    tier: 'operations',
    level: 3,
    objective:
      'تجهيز طلبات العملاء بدقة وجودة عالية، وتقديم دعم المبيعات المباشر ومتابعة احتياجات العملاء ونواقص المخزون.',
    reportsTo: 'زين (General Manager)',
    reportsToId: 'zain',
    responsibilityGroups: [
      {
        title: 'مسؤوليات التجهيز والجودة ودعم المبيعات',
        items: [
          'تجهيز طلبات العملاء.',
          'التأكد من صحة الكميات والمنتجات.',
          'المحافظة على نظافة وتنظيم منطقة التحضير.',
          'متابعة جودة المنتجات.',
          'استقبال استفسارات العملاء.',
          'عرض المنتجات المناسبة للعملاء.',
          'متابعة العملاء الحاليين.',
          'تسجيل طلبات العملاء.',
          'متابعة الطلبات غير المكتملة.',
          'إبلاغ زين بنواقص المخزون.',
          'مساعدة زين في تنفيذ التدريبات عند الحاجة وبحسب خبرته.',
        ],
      },
    ],
    authorities: [
      'استقبال الطلبات والاستفسارات.',
      'تقديم المعلومات المعتمدة عن المنتجات.',
      'اقتراح منتجات مناسبة للعملاء.',
      'الإبلاغ عن مشاكل الجودة والمخزون.',
    ],
    restrictions: [
      'الالتزام بالمعلومات والأسعار المعتمدة دون منح خصومات غير مصرح بها.',
      'عدم إخراج أي منتجات من المستودع دون تسجيل رسمي.',
    ],
  },
  {
    id: 'sajjad',
    name: 'سجاد',
    englishTitle: 'Delivery & Logistics Officer',
    shortEnglishTitle: 'Delivery Officer',
    arabicTitle: 'مسؤول التوصيل واللوجستيات والتسليم والتحصيل المصرح به',
    department: 'فريق المبيعات والعمليات',
    tier: 'operations',
    level: 3,
    objective:
      'ضمان استلام الطلبات المطابقة للفواتير وتوصيلها بسلامة وفي الوقت المحدد مع توثيق التسليم والتحصيل.',
    reportsTo: 'زين (General Manager)',
    reportsToId: 'zain',
    responsibilityGroups: [
      {
        title: 'مسؤوليات التوصيل واللوجستيات والتحصيل',
        items: [
          'استلام الطلبات الجاهزة.',
          'مطابقة الطلب مع الفاتورة.',
          'التأكد من سلامة المنتجات.',
          'توصيل الطلبات في الوقت المحدد.',
          'المحافظة على المنتجات أثناء النقل.',
          'الحصول على إثبات استلام العميل.',
          'تسليم المبالغ المحصلة إلى المحاسب.',
          'تسجيل حالات التأخير أو الإرجاع.',
          'الإبلاغ عن أي مشكلة في التوصيل.',
        ],
      },
    ],
    authorities: [
      'تنظيم مسار التوصيل اليومي بالتنسيق مع زين.',
      'رفض استلام طلب غير مكتمل أو غير مطابق وإعادته للمسؤول.',
    ],
    restrictions: [
      'عدم استلام أو توصيل طلب غير مطابق للفاتورة المعتمدة.',
      'تسليم جميع المبالغ المحصلة إلى المحاسب (باقر) دون احتجاز أو تصرف.',
    ],
  },
  {
    id: 'baqer',
    name: 'باقر',
    englishTitle: 'Accountant & Finance Officer',
    shortEnglishTitle: 'Accountant',
    arabicTitle: 'المحاسب ومسؤول الشؤون المالية والفواتير والتقارير',
    department: 'الإدارة المالية',
    tier: 'finance',
    level: 3,
    objective:
      'ضبط السجلات المحاسبية والفواتير والمقبوضات والمطابقة المالية للمخزون والصندوق ورفع التقارير المالية بدقة واستقلالية.',
    reportsTo: 'السيد مرتضى (CEO) مباشرة',
    reportsToId: 'murtada',
    operationalCoordination: 'تنسيق تشغيلي مباشر مع زين وهيثم (لا يتبع إدارياً للمدير العام)',
    responsibilityGroups: [
      {
        title: 'المسؤوليات المحاسبية والمالية الكاملة',
        items: [
          'إصدار الفواتير.',
          'تسجيل جميع المبيعات.',
          'تسجيل المشتريات.',
          'تسجيل المصروفات والإيرادات.',
          'متابعة الديون المستحقة على العملاء.',
          'متابعة مستحقات الموردين.',
          'تسجيل المقبوضات والمدفوعات.',
          'إعداد التقارير المالية.',
          'مطابقة الحسابات والصندوق.',
          'متابعة الحسابات البنكية.',
          'إعداد تقارير الأرباح والخسائر.',
          'متابعة مستحقات الموظفين والرواتب.',
          'تسجيل حركة المخزون مالياً بالتنسيق مع زين.',
          'حفظ المستندات المالية.',
        ],
      },
    ],
    authorities: [
      'إصدار الفواتير.',
      'تسجيل العمليات المالية.',
      'طلب المستندات والإيصالات من الموظفين.',
      'التنبيه إلى الفروقات المالية والديون المتأخرة.',
      'إعداد تقارير الالتزامات المالية.',
    ],
    restrictions: [
      'لا يحق له اعتماد الصرف لنفسه.',
      'لا يحق له تغيير الأسعار.',
      'لا يحق له شطب الديون.',
      'لا يحق له إجراء مدفوعات غير معتمدة.',
    ],
  },
];

export const ACADEMY_OBJECTIVE =
  'تقديم برامج تدريبية متخصصة في مجال القهوة والمشروبات، وتأهيل الأفراد والعاملين في الكافيهات وفق معايير عملية واحترافية عالية.';

export const ACADEMY_PILLARS: AcademyPillar[] = [
  {
    id: 'academy-zain',
    ownerName: 'زين',
    englishRole: 'Academy Director & Head Trainer',
    arabicRole: 'إدارة التدريب والتعليم العملي',
    items: [
      'إدارة البرامج التعليمية.',
      'إعداد المناهج.',
      'تقديم التدريب العملي.',
      'تطوير محتوى الدورات.',
      'تقييم الطلاب.',
      'متابعة جودة التدريب.',
      'تحديد متطلبات المعدات والمواد التدريبية.',
    ],
  },
  {
    id: 'academy-haitham',
    ownerName: 'هيثم',
    englishRole: 'Academy Marketing & Development',
    arabicRole: 'التسويق وتطوير البرامج تجارياً',
    items: [
      'وضع استراتيجية تسويق الأكاديمية.',
      'بناء الهوية التسويقية للدورات.',
      'إعداد الحملات الإعلانية.',
      'جذب الطلاب.',
      'إعداد العروض والباقات التدريبية.',
      'متابعة التسجيلات من الناحية التجارية.',
      'تطوير الشراكات مع الكافيهات.',
      'دراسة فرص تدريب فرق العمل داخل الكافيهات.',
    ],
  },
];

export const ACADEMY_WORKFLOW: AcademyStep[] = [
  {
    step: '01',
    title: 'تخطيط وتحديد الدورة',
    latinTitle: 'Course Planning',
    owner: 'زين وهيثم',
    detail: 'تحديد نوع البرنامج التدريبي، الفئة المستهدفة، والجدول الزمني الملائم.',
  },
  {
    step: '02',
    title: 'إعداد المحتوى والمنهج',
    latinTitle: 'Content Preparation',
    owner: 'زين',
    detail: 'بناء المنهج العملي والنظري وتحديد متطلبات المعدات والمواد التدريبية.',
  },
  {
    step: '03',
    title: 'اعتماد السعر والميزانية',
    latinTitle: 'Pricing Approval',
    owner: 'هيثم وزين ← موافقة CEO',
    detail: 'اقتراح تسعيرة الدورة وميزانية التشغيل والتسويق واعتمادها من الرئيس التنفيذي.',
  },
  {
    step: '04',
    title: 'خطة وحملات التسويق',
    latinTitle: 'Marketing',
    owner: 'هيثم',
    detail: 'إطلاق الهوية التسويقية للدورات والحملات الإعلانية والعروض والباقات التدريبية.',
  },
  {
    step: '05',
    title: 'استقبال التسجيلات',
    latinTitle: 'Registration',
    owner: 'هيثم',
    detail: 'متابعة استفسارات الراغبين وتسجيل المتدربين وتنظيم القوائم التجارية.',
  },
  {
    step: '06',
    title: 'تأكيد الدفع والتسجيل',
    latinTitle: 'Payment Confirmation',
    owner: 'باقر وهيثم',
    detail: 'توثيق رسوم التسجيل وإصدار الإيصال أو الفاتورة لتثبيت مقعد المتدرب رسمياً.',
  },
  {
    step: '07',
    title: 'تنفيذ التدريب',
    latinTitle: 'Training',
    owner: 'زين (بمساعدة محمد عند الحاجة)',
    detail: 'تقديم التدريب العملي والنظري المباشر وضبط جودة التجربة التعليمية.',
  },
  {
    step: '08',
    title: 'تقييم المتدربين',
    latinTitle: 'Evaluation',
    owner: 'زين',
    detail: 'قياس الكفاءة العملية والنظرية للمتدربين وفق معايير الأكاديمية.',
  },
  {
    step: '09',
    title: 'جمع آراء الطلاب',
    latinTitle: 'Feedback',
    owner: 'زين وهيثم',
    detail: 'استطلاع انطباعات المتدربين وملاحظاتهم لتحسين جودة البرامج المستقبلية.',
  },
  {
    step: '10',
    title: 'تقرير نتائج الدورة',
    latinTitle: 'Results Report',
    owner: 'زين وهيثم ← CEO',
    detail: 'إعداد التقرير الختامي لنتائج التدريب والمردود التجاري ورفعه للإدارة العليا.',
  },
];

export const INVENTORY_ROLES: InventoryRole[] = [
  {
    roleLabel: 'المسؤول الرئيسي',
    ownerName: 'زين',
    englishTitle: 'General Manager',
    scope: 'الإشراف المباشر على المستودع، اعتماد الجرد، متابعة جاهزية المواد والحد الأدنى وطلبات الشراء.',
  },
  {
    roleLabel: 'المساعد في العمليات',
    ownerName: 'محمد',
    englishTitle: 'Barista & Sales Support',
    scope: 'المساعدة في الجرد وتنظيم المواد ومتابعة الصلاحية والإبلاغ الفوري عن أي نواقص أو تلف.',
  },
  {
    roleLabel: 'التسجيل والمطابقة المالية',
    ownerName: 'باقر',
    englishTitle: 'Accountant',
    scope: 'تسجيل حركة المخزون مالياً ومراجعة الجرد ومطابقة الكميات الفعلية مع السجلات المحاسبية.',
  },
];

export const INVENTORY_PROCEDURES: InventoryProcedure[] = [
  {
    number: '01',
    title: 'تسجيل كل منتج داخل المستودع',
    detail: 'إدراج جميع الأصناف والمنتجات في السجل المعتمد للمستودع فور توريدها.',
  },
  {
    number: '02',
    title: 'تحديد اسم المنتج ورمزه',
    detail: 'تخصيص اسم دقيق ورمز تعريفي موحد لكل صنف لتفادي أخطاء التجهيز والفوترة.',
  },
  {
    number: '03',
    title: 'تسجيل الكمية المتوفرة',
    detail: 'تحديث الأرصدة الفعلية المتاحة باستمرار لضمان دقة قبول الطلبات.',
  },
  {
    number: '04',
    title: 'تاريخ الدخول والخروج',
    detail: 'توثيق كل حركة وارد وصادر بالتاريخ والكمية والمرجع المرتبط بها.',
  },
  {
    number: '05',
    title: 'تتبع تواريخ الصلاحية',
    detail: 'مراقبة تواريخ الإنتاج والانتهاء للقهوة والمشروبات لتطبيق التدوير السليم.',
  },
  {
    number: '06',
    title: 'تحديد الحد الأدنى للمخزون',
    detail: 'ضبط نقطة إعادة الطلب لكل صنف لتفادي نفاد المنتجات الأساسية.',
  },
  {
    number: '07',
    title: 'المنتجات التالفة والمرتجعة',
    detail: 'تسجيل جميع حالات التلف أو المرتجعات بشكل منفصل ومبرر ومحاسبي.',
  },
  {
    number: '08',
    title: 'جرد أسبوعي للمواد سريعة الحركة',
    detail: 'فحص أسبوعي منتظم للأصناف عالية الطلب لاكتشاف أي فروقات مبكراً.',
  },
  {
    number: '09',
    title: 'جرد شهري شامل',
    detail: 'إجراء جرد كامل للمستودع بنهاية كل شهر ومطابقته مع السجلات المالية.',
  },
];

export const MANDATORY_INVENTORY_RULES: string[] = [
  'لا تدخل بضاعة إلى المستودع دون تسجيلها رسمياً.',
  'لا تخرج بضاعة من المستودع دون طلب أو مستند بيع موثق.',
  'كل طلب مؤكد يجب أن يُخصم مباشرة من رصيد المخزون.',
  'كل نقص في المخزون يجب الإبلاغ عنه فوراً.',
  'يجب مقارنة المخزون الفعلي بالسجلات المحاسبية بشكل منتظم.',
];

export const AUTHORITY_MATRIX: AuthorityRow[] = [
  {
    id: 'auth-1',
    decision: 'إدارة العمل اليومي',
    executor: 'زين',
    approval: 'ضمن صلاحياته',
    category: 'delegated',
    statusLabel: 'ضمن الصلاحيات المخوّلة',
  },
  {
    id: 'auth-2',
    decision: 'توزيع مهام الموظفين',
    executor: 'CEO',
    approval: 'CEO',
    category: 'ceo',
    statusLabel: 'ضمن صلاحيات CEO',
  },
  {
    id: 'auth-3',
    decision: 'الخطة التسويقية',
    executor: 'هيثم',
    approval: 'CEO',
    category: 'ceo',
    statusLabel: 'يتطلب موافقة CEO',
  },
  {
    id: 'auth-4',
    decision: 'الحملات ضمن الميزانية',
    executor: 'هيثم',
    approval: 'وفق الميزانية المعتمدة',
    category: 'budget',
    statusLabel: 'وفق الميزانية المعتمدة',
  },
  {
    id: 'auth-5',
    decision: 'تغيير أسعار المنتجات',
    executor: 'الإدارة',
    approval: 'CEO',
    category: 'ceo',
    statusLabel: 'يتطلب موافقة CEO',
  },
  {
    id: 'auth-6',
    decision: 'الخصومات الاستثنائية',
    executor: 'هيثم / زين',
    approval: 'CEO',
    category: 'ceo',
    statusLabel: 'يتطلب موافقة CEO',
  },
  {
    id: 'auth-7',
    decision: 'شراء المواد',
    executor: 'زين',
    approval: 'حسب ميزانية الشراء',
    category: 'budget',
    statusLabel: 'وفق الميزانية المعتمدة',
  },
  {
    id: 'auth-8',
    decision: 'المصروفات',
    executor: 'مقدم الطلب',
    approval: 'صاحب الصلاحية المالية',
    category: 'finance',
    statusLabel: 'يتطلب موافقة مالية',
  },
  {
    id: 'auth-9',
    decision: 'إصدار الفواتير',
    executor: 'باقر',
    approval: 'وفق الطلب المعتمد',
    category: 'delegated',
    statusLabel: 'وفق الطلب المعتمد',
  },
  {
    id: 'auth-10',
    decision: 'التوظيف',
    executor: 'الإدارة',
    approval: 'CEO',
    category: 'ceo',
    statusLabel: 'يتطلب موافقة CEO',
  },
  {
    id: 'auth-11',
    decision: 'الشراكات والعقود',
    executor: 'هيثم',
    approval: 'CEO',
    category: 'ceo',
    statusLabel: 'يتطلب موافقة CEO',
  },
  {
    id: 'auth-12',
    decision: 'تنظيم الأكاديمية',
    executor: 'زين',
    approval: 'ضمن الخطة المعتمدة',
    category: 'delegated',
    statusLabel: 'ضمن الصلاحيات المخوّلة',
  },
  {
    id: 'auth-13',
    decision: 'أسعار الدورات',
    executor: 'هيثم وزين',
    approval: 'CEO',
    category: 'ceo',
    statusLabel: 'يتطلب موافقة CEO',
  },
  {
    id: 'auth-14',
    decision: 'الجرد والمطابقة',
    executor: 'زين ومحمد',
    approval: 'مراجعة باقر',
    category: 'finance',
    statusLabel: 'مراجعة مالية مطلوبة',
  },
];

export const FINANCIAL_GOVERNANCE_RULE =
  'قاعدة جوهرية: كل عملية مالية يجب أن يكون لها مستند وموافقة حسب مصفوفة الصلاحيات، ولا يجوز لأي شخص اعتماد العملية وصرفها ومراجعتها بنفسه.';

export const SALES_WORKFLOW: SalesStage[] = [
  {
    step: '01',
    latinTitle: 'Marketing',
    arabicTitle: 'التسويق وجذب العملاء',
    owner: 'هيثم',
    action: 'إطلاق الحملات التسويقية واستهداف الكافيهات والمطاعم والفنادق لجذب عملاء محتملين.',
    output: 'استفسار أو عميل محتمل جديد (Lead).',
    nextStepLabel: '02 — تسجيل بيانات العميل',
  },
  {
    step: '02',
    latinTitle: 'Lead Registration',
    arabicTitle: 'تسجيل بيانات العميل',
    owner: 'هيثم / فريق المبيعات',
    action: 'توثيق بيانات العميل المحتمل في سجل العملاء المعتمد (الاسم، النشاط، وسيلة التواصل، الموقع).',
    output: 'ملف عميل محتمل مسجل ومنظم.',
    nextStepLabel: '03 — التواصل مع العميل',
  },
  {
    step: '03',
    latinTitle: 'Customer Contact',
    arabicTitle: 'التواصل مع العميل',
    owner: 'زين أو محمد',
    action: 'التواصل السريع والمهني مع العميل لفهم طبيعة عمله ومتطلباته من القهوة والمشروبات.',
    output: 'فهم دقيق لاحتياج العميل وجاهزيته للشراء.',
    nextStepLabel: '04 — ترشيح المنتجات المناسبة',
  },
  {
    step: '04',
    latinTitle: 'Product Recommendation',
    arabicTitle: 'تحديد احتياجات العميل',
    owner: 'زين أو محمد',
    action: 'ترشيح المنتجات والخلطات والكميات الأنسب لنشاط العميل وفق المعلومات المعتمدة.',
    output: 'قائمة أصناف وكميات مقترحة للعميل.',
    nextStepLabel: '05 — إعداد عرض السعر',
  },
  {
    step: '05',
    latinTitle: 'Quotation',
    arabicTitle: 'إعداد عرض السعر المعتمد',
    owner: 'زين / هيثم (وفق الأسعار المعتمدة)',
    action: 'إصدار عرض سعر رسمي بالأسعار والباقات المعتمدة (وأي خصم استثنائي يتطلب موافقة CEO).',
    output: 'عرض سعر رسمي مرسل للعميل.',
    nextStepLabel: '06 — تأكيد الطلب',
  },
  {
    step: '06',
    latinTitle: 'Order Confirmation',
    arabicTitle: 'تأكيد الطلب',
    owner: 'زين أو محمد',
    action: 'تثبيت موافقة العميل النهائية على الأصناف والكميات والأسعار وموعد التسليم وتسجيل الطلب.',
    output: 'طلب بيع مؤكد وجاهز للفوترة والتجهيز.',
    nextStepLabel: '07 — إصدار الفاتورة',
  },
  {
    step: '07',
    latinTitle: 'Invoice',
    arabicTitle: 'إصدار الفاتورة',
    owner: 'باقر',
    action: 'إصدار الفاتورة الرسمية بناءً على الطلب المعتمد وتقييد العملية في سجل المبيعات.',
    output: 'فاتورة رسمية مرقمة وموثقة محاسبياً.',
    nextStepLabel: '08 — تجهيز الطلب',
  },
  {
    step: '08',
    latinTitle: 'Preparation',
    arabicTitle: 'تجهيز الطلب',
    owner: 'محمد',
    action: 'تجهيز الأصناف والكميات بدقة من المستودع وخصمها من الرصيد وفق الفاتورة المعتمدة.',
    output: 'طلب مجهّز ومغلف بالكامل.',
    nextStepLabel: '09 — فحص الجودة والمطابقة',
  },
  {
    step: '09',
    latinTitle: 'Quality Check',
    arabicTitle: 'مراجعة الجودة والمطابقة',
    owner: 'زين',
    action: 'فحص الطلب للتأكد من سلامة المنتجات ومطابقة الكميات والمواصفات قبل خروجه (مع صلاحية إيقاف أي طلب غير مطابق).',
    output: 'اعتماد جاهزية الطلب للتسليم.',
    nextStepLabel: '10 — التوصيل والتسليم',
  },
  {
    step: '10',
    latinTitle: 'Delivery',
    arabicTitle: 'التوصيل والتسليم',
    owner: 'سجاد',
    action: 'مطابقة الطلب مع الفاتورة، الحفاظ على سلامة البضاعة أثناء النقل، التوصيل بالموعد، والحصول على إثبات استلام العميل.',
    output: 'طلب مسلّم للعميل مع إثبات استلام رسمي.',
    nextStepLabel: '11 — تسجيل الدفع والمقبوضات',
  },
  {
    step: '11',
    latinTitle: 'Payment',
    arabicTitle: 'تسجيل المبلغ المستحق والمقبوض',
    owner: 'باقر (واستلام المبالغ المحصلة من سجاد)',
    action: 'توثيق التحصيل أو الذمة المستحقة على العميل ومطابقة الصندوق والحسابات.',
    output: 'قيد مالي مكتمل وحالة دفع محدّثة.',
    nextStepLabel: '12 — متابعة العميل',
  },
  {
    step: '12',
    latinTitle: 'Follow-up',
    arabicTitle: 'متابعة العميل وإعادة الشراء',
    owner: 'هيثم أو زين',
    action: 'التحقق من رضا العميل، رصد أي ملاحظات، وجدولة موعد إعادة الطلب وتقديم عروض العملاء المتكررين.',
    output: 'علاقة طويلة الأمد وموعد متابعة قادم محدد.',
    nextStepLabel: 'اكتملت الدورة — تجديد الطلب المستمر',
  },
];

export const CUSTOMER_DB_FIELDS: CustomerField[] = [
  {
    key: 'cafe_name',
    arabicLabel: 'اسم الكافيه',
    latinLabel: 'Café Name',
    description: 'الاسم التجاري الرسمي للمقهى أو المنشأة.',
    sampleStructure: 'حقل نصي — اسم المنشأة',
  },
  {
    key: 'contact_person',
    arabicLabel: 'اسم الشخص المسؤول',
    latinLabel: 'Contact Person',
    description: 'المالك أو مدير المشتريات أو الباريستا المسؤول عن الطلبات.',
    sampleStructure: 'حقل نصي — جهة الاتصال',
  },
  {
    key: 'phone',
    arabicLabel: 'رقم الهاتف',
    latinLabel: 'Phone Number',
    description: 'رقم التواصل المباشر والواتساب للطلبات والمتابعة.',
    sampleStructure: 'رقم اتصال معتمد',
  },
  {
    key: 'location',
    arabicLabel: 'الموقع',
    latinLabel: 'Location',
    description: 'المنطقة والعنوان الدقيق لتخطيط مسارات التوصيل اليومي.',
    sampleStructure: 'المدينة / الحي / العنوان',
  },
  {
    key: 'business_type',
    arabicLabel: 'نوع النشاط',
    latinLabel: 'Business Type',
    description: 'تصنيف العميل (كافيه مختص، مطعم، فندق، مكتب، أو موزع).',
    sampleStructure: 'كافيه / مطعم / فندق',
  },
  {
    key: 'purchased_products',
    arabicLabel: 'المنتجات التي يشتريها',
    latinLabel: 'Purchased Products',
    description: 'الأصناف المعتادة ورموزها لسرعة التجهيز وتوقع الاحتياج.',
    sampleStructure: 'قائمة الأصناف المعتادة',
  },
  {
    key: 'last_order',
    arabicLabel: 'آخر طلب',
    latinLabel: 'Last Order',
    description: 'تاريخ وتفاصيل أحدث طلبية تم توريدها للعميل.',
    sampleStructure: 'تاريخ + مرجع الفاتورة',
  },
  {
    key: 'total_purchases',
    arabicLabel: 'إجمالي المشتريات',
    latinLabel: 'Total Purchases',
    description: 'القيمة التراكمية لمشتريات العميل لتقييم ولائه وتصنيفه.',
    sampleStructure: 'إجمالي محاسبي تراكمي',
  },
  {
    key: 'payment_status',
    arabicLabel: 'حالة الدفع',
    latinLabel: 'Payment Status',
    description: 'بيان التسديد الفوري أو الأرصدة المستحقة بالتنسيق مع باقر.',
    sampleStructure: 'مدفوع / مستحق / آجل',
  },
  {
    key: 'next_followup',
    arabicLabel: 'موعد المتابعة القادمة',
    latinLabel: 'Next Follow-up Date',
    description: 'التاريخ المحدد للتواصل التالي لضمان استمرارية إعادة الشراء.',
    sampleStructure: 'تاريخ مجدول للمتابعة',
  },
];

export const DAILY_REPORTS: ReportOwnerBlock[] = [
  {
    owner: 'زين',
    englishRole: 'General Manager',
    items: [
      'الطلبات المستلمة والمنفذة.',
      'الطلبات المتأخرة.',
      'حالة المخزون.',
      'مشاكل التشغيل.',
      'ملاحظات الموظفين.',
    ],
  },
  {
    owner: 'هيثم',
    englishRole: 'Marketing & Sales Manager',
    items: [
      'العملاء الجدد.',
      'العملاء الذين تمت متابعتهم.',
      'الصفقات المحتملة.',
      'النشاط التسويقي والحملات الإعلانية.',
    ],
  },
  {
    owner: 'محمد',
    englishRole: 'Barista & Sales Support',
    items: [
      'الطلبات المجهزة.',
      'نواقص المنتجات.',
      'شكاوى العملاء التي استقبلها.',
    ],
  },
  {
    owner: 'سجاد',
    englishRole: 'Delivery & Logistics Officer',
    items: [
      'عدد التوصيلات.',
      'الطلبات المسلمة.',
      'الطلبات المتأخرة.',
      'المبالغ المستلمة إن وجدت.',
    ],
  },
];

export const WEEKLY_REPORTS: ReportOwnerBlock[] = [
  {
    owner: 'زين',
    englishRole: 'General Manager',
    items: [
      'إجمالي الطلبات.',
      'أداء فريق العمليات.',
      'حركة المخزون.',
      'نتائج الأكاديمية.',
      'المشكلات والحلول.',
    ],
  },
  {
    owner: 'هيثم',
    englishRole: 'Marketing & Sales Manager',
    items: [
      'المبيعات والإيرادات بالتنسيق مع باقر.',
      'العملاء الجدد.',
      'العملاء المحتملون.',
      'نتائج الحملات.',
      'الصفقات التي تم إغلاقها.',
      'خطة الأسبوع القادم.',
    ],
  },
  {
    owner: 'باقر',
    englishRole: 'Accountant & Finance Officer',
    items: [
      'الإيرادات والمصروفات.',
      'الديون المستحقة.',
      'المقبوضات والمدفوعات.',
      'الفواتير.',
      'الالتزامات المالية.',
    ],
  },
];

export const MONTHLY_REVIEW_ITEMS: { number: string; title: string; detail: string }[] = [
  {
    number: '01',
    title: 'الإيرادات والأرباح',
    detail: 'مراجعة إجمالي الإيرادات وصافي الأرباح والخسائر من السجلات المالية المعتمدة.',
  },
  {
    number: '02',
    title: 'المبيعات حسب المنتجات',
    detail: 'تحليل حركة الأصناف الأعلى طلباً والأصناف البطيئة لتوجيه المشتريات.',
  },
  {
    number: '03',
    title: 'العملاء الجدد والمتكررون',
    detail: 'تقييم معدل اكتساب الكافيهات الجديدة واستمرارية إعادة الشراء للعملاء الحاليين.',
  },
  {
    number: '04',
    title: 'أداء الأكاديمية',
    detail: 'مراجعة الدورات المنفذة، أعداد المتدربين، تقييمات الجودة، والمردود التجاري.',
  },
  {
    number: '05',
    title: 'المخزون والتالف',
    detail: 'نتائج الجرد الشهري الشامل ومطابقته المحاسبية ونسب التالف أو المرتجع.',
  },
  {
    number: '06',
    title: 'المصروفات',
    detail: 'مراجعة المصاريف التشغيلية والتسويقية ومدى التزامها بالميزانيات المعتمدة.',
  },
  {
    number: '07',
    title: 'أداء التسويق',
    detail: 'تقييم عائد الحملات الإعلانية ونمو الحضور الرقمي والعملاء الناتجين عنها.',
  },
  {
    number: '08',
    title: 'التحديات والفرص',
    detail: 'رصد العقبات التشغيلية أو التجارية والفرص المتاحة في السوق والمناطق الجديدة.',
  },
  {
    number: '09',
    title: 'أهداف الشهر القادم',
    detail: 'تثبيت الأولويات والأهداف التنفيذية والمبيعات المستهدفة للفترة المقبلة.',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phaseNumber: '01',
    title: 'المرحلة الأولى: تنظيم الشركة',
    daysRange: 'الأيام 1–30',
    summary: 'تأسيس البنية الإدارية والرقابية، توثيق الإجراءات، وتنظيم المستودع والسجلات الأساسية.',
    milestones: [
      { id: 'p1-1', text: 'اعتماد الهيكل الإداري.' },
      { id: 'p1-2', text: 'اعتماد الوصف الوظيفي.' },
      { id: 'p1-3', text: 'إنشاء سجل للعملاء.' },
      { id: 'p1-4', text: 'إنشاء نظام الطلبات والفواتير.' },
      { id: 'p1-5', text: 'تنظيم المستودع.' },
      { id: 'p1-6', text: 'إعداد قائمة المنتجات والأسعار.' },
      { id: 'p1-7', text: 'تحديد ميزانية التسويق.' },
      { id: 'p1-8', text: 'اعتماد التقارير اليومية والأسبوعية.' },
    ],
  },
  {
    phaseNumber: '02',
    title: 'المرحلة الثانية: تنشيط المبيعات',
    daysRange: 'الأيام 31–60',
    summary: 'بناء قاعدة الكافيهات، تفعيل الميدان وحملات B2B، وإطلاق تسويق أكاديمية URUK.',
    milestones: [
      { id: 'p2-1', text: 'إنشاء قاعدة بيانات للكافيهات.' },
      { id: 'p2-2', text: 'بدء التواصل وزيارات العملاء.' },
      { id: 'p2-3', text: 'وضع خطة جذب عملاء B2B.' },
      { id: 'p2-4', text: 'إطلاق حملات المنتجات.' },
      { id: 'p2-5', text: 'وضع نظام متابعة العملاء.' },
      { id: 'p2-6', text: 'إطلاق خطة تسويق الأكاديمية.' },
      { id: 'p2-7', text: 'تطوير عروض للعملاء المتكررين.' },
    ],
  },
  {
    phaseNumber: '03',
    title: 'المرحلة الثالثة: التوسع',
    daysRange: 'الأيام 61–90',
    summary: 'تقييم النتائج، فتح مناطق توزيع وشراكات جديدة، ودراسة توسيع الكادر للربع التالي.',
    milestones: [
      { id: 'p3-1', text: 'تقييم نتائج المبيعات.' },
      { id: 'p3-2', text: 'دراسة مناطق توزيع جديدة.' },
      { id: 'p3-3', text: 'تطوير شبكة العملاء.' },
      { id: 'p3-4', text: 'بناء شراكات مع الكافيهات.' },
      { id: 'p3-5', text: 'إطلاق برامج تدريب جديدة.' },
      { id: 'p3-6', text: 'تقييم الحاجة إلى مندوب مبيعات.' },
      { id: 'p3-7', text: 'دراسة الحاجة إلى مسؤول مستودع مستقل.' },
      { id: 'p3-8', text: 'إعداد خطة توسع للربع التالي.' },
    ],
  },
];

export const GENERAL_POLICIES: PolicyRule[] = [
  { number: '01', text: 'كل موظف مسؤول عن مهامه المحددة.' },
  { number: '02', text: 'لا يجوز تجاوز التسلسل الإداري إلا في الحالات الطارئة.' },
  { number: '03', text: 'جميع الطلبات والفواتير يجب أن تكون مسجلة.' },
  { number: '04', text: 'لا يجوز إخراج منتجات من المستودع دون تسجيل.' },
  { number: '05', text: 'لا يجوز منح خصومات دون صلاحية.' },
  { number: '06', text: 'يجب احترام أوقات العمل والاجتماعات.' },
  { number: '07', text: 'يجب الإبلاغ عن المشكلات فور حدوثها.' },
  { number: '08', text: 'يجب الحفاظ على معلومات العملاء والأسعار.' },
  { number: '09', text: 'كل موظف مسؤول عن جودة عمله.' },
  {
    number: '10',
    text: 'جميع الأقسام تعمل لتحقيق هدف واحد: نمو URUK وزيادة رضا العملاء.',
  },
];

export const DIGITAL_TRANSFORMATION = {
  expectedDuration: 'حوالي 6 أسابيع (خطة مستقبلية قيد الإعداد)',
  currentStateNote:
    'تعتمد إجراءات التشغيل والتوثيق الحالية على السجلات المنظمة وملفات Excel المعتمدة، بينما يمثل النظام الرقمي المركزي خطوة تطويرية مخططاً لتنفيذها تدريجياً دون أي تعطيل للعمليات اليومية.',
  modules: [
    { title: 'الإدارة المالية والمحاسبية', latin: 'Accounting & Financial Management' },
    { title: 'إدارة علاقات العملاء', latin: 'CRM — Customer Relationship Management' },
    { title: 'كتالوج المنتجات والأسعار', latin: 'Product Catalog' },
    { title: 'إدارة المخزون والمستودع', latin: 'Inventory Management' },
    { title: 'الطلبات والفواتير', latin: 'Orders & Invoices' },
    { title: 'قاعدة بيانات العملاء', latin: 'Customer Database' },
    { title: 'التقارير التشغيلية', latin: 'Operational Reporting' },
  ],
  timeline: [
    {
      weeks: 'الأسبوع 1–2',
      title: 'تحليل المتطلبات وهيكلة النظام',
      description: 'حصر احتياجات الإدارات، مطابقة صلاحيات المستخدمين مع الدليل، وتصميم هيكل البيانات.',
    },
    {
      weeks: 'الأسبوع 3–4',
      title: 'التطوير والإعداد وتنظيم البيانات',
      description: 'تهيئة الوحدات الأساسية وتجهيز وتنقيح بيانات المنتجات والعملاء والمخزون.',
    },
    {
      weeks: 'الأسبوع 5',
      title: 'الاختبار والتعديلات التشغيلية',
      description: 'تجربة دورات البيع والفوترة والمخزون على حالات واقعية ومعالجة الملاحظات.',
    },
    {
      weeks: 'الأسبوع 6',
      title: 'التدريب والمراجعة النهائية والتهيئة للإطلاق',
      description: 'تدريب الفريق على استخدام النظام واعتماد خطة الانتقال التدريجي دون إيقاف العمل اليومي.',
    },
  ] as DigitalPhase[],
};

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
      category: 'ملف وظيفي',
      title: `${emp.name} — ${emp.englishTitle}`,
      snippet: `${emp.arabicTitle} · ${emp.objective} ${allResp} ${allAuth} ${allRestr}`,
      sectionId: emp.level <= 2 ? 'management' : 'departments',
      employeeId: emp.id,
    });
  }

  for (const row of AUTHORITY_MATRIX) {
    items.push({
      id: `auth-${row.id}`,
      category: 'مصفوفة الصلاحيات',
      title: row.decision,
      snippet: `التنفيذ: ${row.executor} · الموافقة: ${row.approval} · ${row.statusLabel}`,
      sectionId: 'authority',
    });
  }

  for (const rule of MANDATORY_INVENTORY_RULES) {
    items.push({
      id: `inv-${rule.slice(0, 12)}`,
      category: 'قاعدة مخزون إلزامية',
      title: rule,
      snippet: 'إدارة المستودع والمخزون — زين ومحمد وباقر',
      sectionId: 'inventory',
    });
  }

  for (const stage of SALES_WORKFLOW) {
    items.push({
      id: `sales-${stage.step}`,
      category: 'سير المبيعات',
      title: `${stage.step} — ${stage.arabicTitle} (${stage.latinTitle})`,
      snippet: `المسؤول: ${stage.owner} · ${stage.action}`,
      sectionId: 'workflows',
    });
  }

  for (const policy of GENERAL_POLICIES) {
    items.push({
      id: `policy-${policy.number}`,
      category: 'سياسة إدارية',
      title: `القاعدة ${policy.number}`,
      snippet: policy.text,
      sectionId: 'policies',
    });
  }

  items.push({
    id: 'academy-unit',
    category: 'وحدة عمل',
    title: 'أكاديمية URUK للتدريب',
    snippet: `${ACADEMY_OBJECTIVE} زين (التدريب والمناهج) وهيثم (التسويق والتسجيل والشراكات)`,
    sectionId: 'academy',
  });

  return items;
}
