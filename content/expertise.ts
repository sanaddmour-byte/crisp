import type { Localized } from "@/lib/i18n";

// DRAFT COPY. Arabic is a first draft and needs a native review before launch.
// Anything in [square brackets] is a placeholder to confirm.

export type Vertical = {
  slug: "technical-due-diligence" | "capital-feasibility" | "operations";
  image: string;
  title: string;
  short: string;
  lead: string;
  forWho: string[];
  questions: string[];
  deliverables: { title: string; body: string }[];
  outcome: string;
};

export const verticals: Localized<Vertical[]> = {
  en: [
    {
      slug: "technical-due-diligence",
      image: "technical-due-diligence.jpg",
      title: "Technical Due Diligence",
      short: "An independent read of the specs, the contractor and the schedule before you fund the next draw.",
      lead:
        "Lenders, family offices and developers often fund construction on the strength of a contractor's own reports. We give you a second opinion from someone who has run the plants and written the method statements.",
      forWho: ["Banks and project lenders", "Family offices and private investors", "Developers taking over a stalled site"],
      questions: [
        "Is the concrete and materials specification right for this structure and this climate?",
        "Can this contractor actually deliver the programme they have signed?",
        "Is the progress being claimed on site real?",
        "What will go wrong in the next six months, and what will it cost?",
      ],
      deliverables: [
        { title: "Specification review", body: "Mix designs, materials submittals and method statements checked against the drawings, the codes and site conditions." },
        { title: "Contractor capability check", body: "Plant, crews, supply chain and past delivery assessed against the programme they have committed to." },
        { title: "Progress and draw verification", body: "Site visits that compare claimed progress with what is built, before each payment." },
        { title: "Risk register", body: "The issues that matter, ranked by cost and likelihood, with what to ask the contractor to fix." },
      ],
      outcome: "A short written report you can put in front of a credit committee, with a clear recommendation.",
    },
    {
      slug: "capital-feasibility",
      image: "capital-feasibility.jpg",
      title: "Capital & Feasibility",
      short: "Feasibility models and market reads built by someone who knows what things really cost to build and run.",
      lead:
        "Most feasibility studies are written by people who have never priced a pour or run a plant. We build the numbers from the ground up: real input costs, real productivity and a market read you can defend.",
      forWho: ["Investors weighing a plant, factory or development", "Owners planning an expansion", "Boards reviewing a capital request"],
      questions: [
        "Does this investment pay back at realistic volumes and prices?",
        "What are the true capital and operating costs?",
        "Who are the competitors, and how will they react?",
        "What would make this project fail?",
      ],
      deliverables: [
        { title: "Feasibility model", body: "A transparent model with every assumption sourced, plus downside and upside cases." },
        { title: "Market and competitor read", body: "Demand, pricing and the competitive landscape in Jordan and the GCC, from people who sell in it." },
        { title: "Capex and opex build-up", body: "Equipment, site, staffing and running costs checked against real benchmarks." },
        { title: "Investment memo", body: "A clear recommendation, written for the people who sign the cheque." },
      ],
      outcome: "A decision you can defend, and a model your team can keep updating.",
    },
    {
      slug: "operations",
      image: "operations.jpg",
      title: "Operations & Turnarounds",
      short: "Ready-mix, precast and contractor operations brought back to margin.",
      lead:
        "When a plant or a site is losing money, the cause is usually in the detail: mix costs, truck turnaround, waste, rework or the commercial terms. We find it, fix what can be fixed quickly and hand you a plan for the rest.",
      forWho: ["Ready-mix and precast plant owners", "Contractors with margin problems", "Investors in an underperforming asset"],
      questions: [
        "Why is this plant or project losing margin?",
        "Where are materials, time and money being wasted?",
        "Are the mix designs and commercial terms costing more than they should?",
        "What can change in the next 90 days?",
      ],
      deliverables: [
        { title: "Operational diagnostic", body: "Production, logistics, quality and commercial data reviewed on site and in the books." },
        { title: "Mix and materials optimisation", body: "Mix designs and admixture use reviewed for cost and performance, including lower-carbon options." },
        { title: "90-day action plan", body: "The fixes, owners and targets, in the order that returns the most margin first." },
        { title: "Hands-on support", body: "We stay alongside your team while the changes go in, if you want us to." },
      ],
      outcome: "Measured gains in margin and output, tracked against a baseline agreed at the start.",
    },
  ],
  ar: [
    {
      slug: "technical-due-diligence",
      image: "technical-due-diligence.jpg",
      title: "العناية الفنية الواجبة",
      short: "قراءة مستقلة للمواصفات والمقاول والجدول الزمني قبل أن تموّل الدفعة التالية.",
      lead:
        "كثيرًا ما تموّل البنوك والمكاتب العائلية والمطورون مشاريع الإنشاء بالاعتماد على تقارير المقاول نفسه. نقدم لك رأيًا ثانيًا من شخص أدار المصانع وكتب بيانات طرق التنفيذ بنفسه.",
      forWho: ["البنوك وجهات تمويل المشاريع", "المكاتب العائلية والمستثمرون من القطاع الخاص", "المطورون الذين يستلمون موقعًا متعثرًا"],
      questions: [
        "هل مواصفات الخرسانة والمواد مناسبة لهذا المنشأ ولهذا المناخ؟",
        "هل يستطيع هذا المقاول فعلًا تنفيذ البرنامج الزمني الذي التزم به؟",
        "هل الإنجاز المُعلن في الموقع حقيقي؟",
        "ما الذي قد يتعثر خلال الأشهر الستة القادمة، وكم سيكلف؟",
      ],
      deliverables: [
        { title: "مراجعة المواصفات", body: "مراجعة الخلطات الخرسانية واعتمادات المواد وبيانات طرق التنفيذ مقابل المخططات والكودات وظروف الموقع." },
        { title: "تقييم قدرات المقاول", body: "تقييم المعدات والطواقم وسلسلة التوريد وسجل التنفيذ السابق مقابل البرنامج الزمني الملتزم به." },
        { title: "التحقق من الإنجاز والدفعات", body: "زيارات ميدانية تقارن الإنجاز المُطالب به بما هو منفذ فعليًا، قبل كل دفعة." },
        { title: "سجل المخاطر", body: "القضايا المهمة مرتبة حسب الكلفة والاحتمال، مع ما يجب أن يُطلب من المقاول معالجته." },
      ],
      outcome: "تقرير مكتوب موجز يمكن عرضه على لجنة الائتمان، مع توصية واضحة.",
    },
    {
      slug: "capital-feasibility",
      image: "capital-feasibility.jpg",
      title: "رأس المال ودراسات الجدوى",
      short: "نماذج جدوى وقراءات للسوق يعدّها من يعرف الكلفة الحقيقية للبناء والتشغيل.",
      lead:
        "تُكتب معظم دراسات الجدوى على يد من لم يسعّر صبّة أو يدير مصنعًا. نحن نبني الأرقام من الأساس: كلف مدخلات حقيقية وإنتاجية حقيقية وقراءة للسوق يمكنك الدفاع عنها.",
      forWho: ["المستثمرون الذين يدرسون مصنعًا أو مشروعًا تطويريًا", "الملاك الذين يخططون للتوسع", "مجالس الإدارة التي تراجع طلب إنفاق رأسمالي"],
      questions: [
        "هل يسترد هذا الاستثمار كلفته بأحجام وأسعار واقعية؟",
        "ما الكلف الرأسمالية والتشغيلية الحقيقية؟",
        "من هم المنافسون، وكيف سيتصرفون؟",
        "ما الذي قد يُفشل هذا المشروع؟",
      ],
      deliverables: [
        { title: "نموذج الجدوى", body: "نموذج شفاف لكل افتراض فيه مصدر واضح، مع سيناريو متحفظ وآخر متفائل." },
        { title: "قراءة السوق والمنافسين", body: "الطلب والأسعار والمشهد التنافسي في الأردن ودول الخليج، ممن يبيعون فيه." },
        { title: "تفصيل الكلف الرأسمالية والتشغيلية", body: "المعدات والموقع والكوادر وكلف التشغيل مقارنة بمعايير حقيقية." },
        { title: "مذكرة الاستثمار", body: "توصية واضحة مكتوبة لمن يتخذ قرار التمويل." },
      ],
      outcome: "قرار يمكنك الدفاع عنه، ونموذج يستطيع فريقك تحديثه باستمرار.",
    },
    {
      slug: "operations",
      image: "operations.jpg",
      title: "العمليات وإعادة الهيكلة",
      short: "إعادة مصانع الخرسانة الجاهزة والمسبقة الصب وعمليات المقاولين إلى الربحية.",
      lead:
        "عندما يخسر مصنع أو موقع، يكون السبب عادة في التفاصيل: كلفة الخلطات أو زمن دوران الشاحنات أو الهدر أو إعادة العمل أو الشروط التجارية. نجد السبب ونصلح ما يمكن إصلاحه سريعًا ونسلمك خطة لما تبقى.",
      forWho: ["ملاك مصانع الخرسانة الجاهزة والمسبقة الصب", "المقاولون الذين يواجهون تراجعًا في الهوامش", "المستثمرون في أصل متعثر الأداء"],
      questions: [
        "لماذا يخسر هذا المصنع أو المشروع من هامشه؟",
        "أين تُهدر المواد والوقت والمال؟",
        "هل تكلف الخلطات والشروط التجارية أكثر مما ينبغي؟",
        "ما الذي يمكن تغييره خلال 90 يومًا؟",
      ],
      deliverables: [
        { title: "تشخيص تشغيلي", body: "مراجعة بيانات الإنتاج والنقل والجودة والبيانات التجارية في الموقع وفي الدفاتر." },
        { title: "تحسين الخلطات والمواد", body: "مراجعة الخلطات واستخدام الإضافات من حيث الكلفة والأداء، بما في ذلك خيارات أقل انبعاثًا للكربون." },
        { title: "خطة عمل لـ 90 يومًا", body: "الإصلاحات والمسؤولون والأهداف، مرتبة بحيث يأتي الأعلى أثرًا على الهامش أولًا." },
        { title: "دعم ميداني", body: "نبقى إلى جانب فريقك أثناء تطبيق التغييرات، إن رغبت بذلك." },
      ],
      outcome: "تحسن ملموس في الهامش والإنتاج، يُقاس مقابل خط أساس متفق عليه منذ البداية.",
    },
  ],
};

export const expertisePage: Localized<{ eyebrow: string; title: string; lead: string; whoFor: string; questions: string; deliver: string; outcome: string; related: string; cta: string; ctaBody: string }> = {
  en: {
    eyebrow: "Expertise",
    title: "Three ways we protect construction capital.",
    lead: "Every engagement is led personally by the founder. We take a small number of projects at a time so each gets real attention.",
    whoFor: "Who it's for",
    questions: "Questions we answer",
    deliver: "What you get",
    outcome: "The outcome",
    related: "Other expertise",
    cta: "Discuss a project",
    ctaBody: "Tell us what you're weighing up. We reply within [two] working days.",
  },
  ar: {
    eyebrow: "الخبرات",
    title: "ثلاث طرق نحمي بها رأس المال في قطاع الإنشاءات.",
    lead: "يقود المؤسس كل تكليف بنفسه. نقبل عددًا محدودًا من المشاريع في الوقت نفسه ليحظى كل مشروع باهتمام حقيقي.",
    whoFor: "لمن هذه الخدمة",
    questions: "أسئلة نجيب عنها",
    deliver: "ما الذي تحصل عليه",
    outcome: "النتيجة",
    related: "خبرات أخرى",
    cta: "ناقش مشروعك",
    ctaBody: "أخبرنا بما تدرسه. نرد خلال [يومي] عمل.",
  },
};

export const redFlagAudit: Localized<{
  eyebrow: string;
  title: string;
  lead: string;
  facts: { label: string; value: string }[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  reportTitle: string;
  report: string[];
  sample: string;
  fitTitle: string;
  fit: string[];
  cta: string;
}> = {
  en: {
    eyebrow: "Fixed-fee diagnostic",
    title: "The Red Flag Audit",
    lead: "A fast, fixed-price look at one project, plant or investment. In [5] working days you know what is wrong, what it could cost and what to do first.",
    facts: [
      { label: "Time", value: "[5] working days" },
      { label: "Fee", value: "From JOD [price]" },
      { label: "Output", value: "A [10]-page report and a one-hour debrief" },
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Day 1: Brief", body: "A call to agree the one question that matters most, and a list of the documents we need." },
      { title: "Days 2 to 4: Review", body: "Documents, data and a site visit where useful. We speak to the people who know the project." },
      { title: "Day 5: Report and debrief", body: "Findings ranked by cost and urgency, with clear next steps, walked through with your team." },
    ],
    reportTitle: "What the report covers",
    report: [
      "The top red flags, each with an estimated cost range",
      "What is working and should be left alone",
      "Three to five actions, in order",
      "Whether a deeper engagement is worth it, and what it would cover",
    ],
    sample: "Request a sample report",
    fitTitle: "A good fit when",
    fit: [
      "You are about to release a payment or sign a contract",
      "A plant or project is missing its numbers and nobody can say why",
      "You need an outside view before a board or credit committee meeting",
    ],
    cta: "Book a Red Flag Audit",
  },
  ar: {
    eyebrow: "تشخيص بأتعاب ثابتة",
    title: "تدقيق الإشارات الحمراء",
    lead: "مراجعة سريعة بسعر ثابت لمشروع أو مصنع أو استثمار واحد. خلال [5] أيام عمل تعرف ما الخلل وكم قد يكلف وما الذي يجب فعله أولًا.",
    facts: [
      { label: "المدة", value: "[5] أيام عمل" },
      { label: "الأتعاب", value: "تبدأ من [السعر] دينار أردني" },
      { label: "المخرجات", value: "تقرير من [10] صفحات وجلسة نقاش لمدة ساعة" },
    ],
    stepsTitle: "كيف يعمل",
    steps: [
      { title: "اليوم الأول: الإحاطة", body: "اتصال للاتفاق على السؤال الأهم، وقائمة بالوثائق التي نحتاجها." },
      { title: "الأيام 2 إلى 4: المراجعة", body: "الوثائق والبيانات وزيارة ميدانية عند الحاجة. نتحدث مع من يعرفون المشروع." },
      { title: "اليوم الخامس: التقرير والنقاش", body: "النتائج مرتبة حسب الكلفة والإلحاح، مع خطوات تالية واضحة نستعرضها مع فريقك." },
    ],
    reportTitle: "ما يغطيه التقرير",
    report: [
      "أهم الإشارات الحمراء، مع نطاق تقديري لكلفة كل منها",
      "ما يعمل جيدًا ويجب الإبقاء عليه",
      "من ثلاثة إلى خمسة إجراءات، بالترتيب",
      "ما إذا كان تكليف أعمق مجديًا، وما الذي سيشمله",
    ],
    sample: "اطلب نموذج تقرير",
    fitTitle: "مناسب عندما",
    fit: [
      "تكون على وشك صرف دفعة أو توقيع عقد",
      "يتأخر مصنع أو مشروع عن أرقامه ولا أحد يعرف السبب",
      "تحتاج إلى رأي خارجي قبل اجتماع مجلس الإدارة أو لجنة الائتمان",
    ],
    cta: "احجز تدقيق الإشارات الحمراء",
  },
};
