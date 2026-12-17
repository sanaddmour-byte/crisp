import type { Localized } from "@/lib/i18n";

// DRAFT. These stories come from the founder's own career before Crisp Yield Partners.
// They are labelled that way on the site, so nobody reads them as firm engagements.
// Employers are described, not named. Every figure in [brackets] must be confirmed by Sanad.

export type Story = {
  slug: string;
  sector: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  result: string;
  metric: { value: string; label: string };
};

export const trackRecordIntro: Localized<{ eyebrow: string; title: string; lead: string; note: string; challenge: string; approach: string; result: string; featured: string; read: string }> = {
  en: {
    eyebrow: "Track record",
    title: "Work that shaped how we advise.",
    lead: "Before founding Crisp Yield Partners, Sanad spent more than [eight] years inside ready-mix plants and construction sites in Jordan and the United States. These are some of the problems he solved there.",
    note: "Founder's experience before Crisp Yield Partners. Employers are not named.",
    challenge: "The challenge",
    approach: "What was done",
    result: "The result",
    featured: "Featured story",
    read: "Read the story",
  },
  ar: {
    eyebrow: "سجل الأعمال",
    title: "أعمال شكّلت طريقتنا في تقديم المشورة.",
    lead: "قبل تأسيس كرسب ييلد بارتنرز، أمضى المؤسس أكثر من [ثماني] سنوات داخل مصانع الخرسانة الجاهزة ومواقع الإنشاء في الأردن والولايات المتحدة. هذه بعض المشكلات التي عالجها هناك.",
    note: "خبرة المؤسس قبل كرسب ييلد بارتنرز. لا تُذكر أسماء جهات العمل.",
    challenge: "التحدي",
    approach: "ما الذي تم",
    result: "النتيجة",
    featured: "قصة مختارة",
    read: "اقرأ القصة",
  },
};

export const stories: Localized<Story[]> = {
  en: [
    {
      slug: "two-plant-turnaround",
      sector: "Ready-mix operations",
      title: "Bringing two ready-mix plants back to margin",
      summary: "A regional ready-mix producer had two plants with rising costs and falling margins. Sanad led business development and performance for both.",
      challenge: "Two plants and a team of more than 50 people were missing their targets. Mix costs were high, truck turnaround was slow and too much concrete was returned or wasted.",
      approach: "He set up daily performance tracking, reviewed every high-volume mix design with the quality team, renegotiated key customer terms and reorganised dispatch around actual pour schedules.",
      result: "Margin per cubic metre improved by [X]% within [N] months, and returned concrete fell by [X]%.",
      metric: { value: "[X]%", label: "margin per m³ improved" },
    },
    {
      slug: "large-pour-method-statement",
      sector: "Technical delivery",
      title: "Planning a [X] m³ continuous raft pour",
      summary: "A major foundation had to be poured in one continuous operation in summer heat, with no room for a cold joint.",
      challenge: "The pour needed [X] m³ of concrete delivered without a break, at controlled temperature, from more than one plant.",
      approach: "Sanad wrote the method statement: mix design with heat control, plant and truck allocation, backup supply, testing plan and the communication chain on the night.",
      result: "The pour was completed in [N] hours with no cold joints and test results within specification.",
      metric: { value: "[X] m³", label: "poured without a break" },
    },
    {
      slug: "epd-low-carbon-launch",
      sector: "Sustainability",
      title: "Issuing EPDs and launching a lower-carbon concrete range",
      summary: "Clients and consultants were starting to ask for verified carbon data. The producer had none.",
      challenge: "Projects pursuing green-building credits needed Environmental Product Declarations and lower-carbon mix options, and the business risked losing tenders without them.",
      approach: "He led the data collection and verification for the EPDs, and worked with the technical team to develop and price a lower-carbon range that met structural requirements.",
      result: "[N] EPDs issued and a lower-carbon range launched, used on [N] projects in its first year.",
      metric: { value: "[N]", label: "EPDs issued" },
    },
    {
      slug: "us-project-delivery",
      sector: "Project management",
      title: "Delivering commercial construction in the United States",
      summary: "As a project manager in the US, Sanad ran schedules, budgets and subcontractors on [type of] projects.",
      challenge: "Tight schedules, multiple subcontractors and strict inspection regimes left little margin for error.",
      approach: "He managed the programme, procurement and site coordination, and built the habit of checking claimed progress against what was physically built.",
      result: "[N] projects delivered, [on or ahead of] schedule, worth about USD [X] in total.",
      metric: { value: "[N]", label: "projects delivered" },
    },
    {
      slug: "jordan-site-recovery",
      sector: "Project management",
      title: "Recovering a delayed site in Jordan",
      summary: "A [type of] project in Jordan had fallen behind its programme and the owner was losing confidence in the contractor.",
      challenge: "The programme had slipped by [N] weeks, with disputes over progress claims and materials quality.",
      approach: "Sanad rebuilt the programme from what was actually on site, fixed the materials approval process and set up weekly progress verification.",
      result: "[N] weeks of delay recovered and the project handed over by [date].",
      metric: { value: "[N] weeks", label: "of delay recovered" },
    },
  ],
  ar: [
    {
      slug: "two-plant-turnaround",
      sector: "عمليات الخرسانة الجاهزة",
      title: "إعادة مصنعين للخرسانة الجاهزة إلى الربحية",
      summary: "كان لدى منتج إقليمي للخرسانة الجاهزة مصنعان ترتفع كلفهما وتتراجع هوامشهما. قاد المؤسس تطوير الأعمال والأداء في المصنعين.",
      challenge: "كان المصنعان وفريق يزيد على 50 شخصًا دون الأهداف. كلفة الخلطات مرتفعة، ودوران الشاحنات بطيء، والخرسانة المرتجعة أو المهدرة كثيرة.",
      approach: "أنشأ متابعة يومية للأداء، وراجع مع فريق الجودة كل خلطة عالية الحجم، وأعاد التفاوض على شروط العملاء الرئيسيين، ونظّم التوزيع وفق جداول الصب الفعلية.",
      result: "تحسن الهامش لكل متر مكعب بنسبة [X]% خلال [N] أشهر، وانخفضت الخرسانة المرتجعة بنسبة [X]%.",
      metric: { value: "[X]%", label: "تحسن الهامش لكل م³" },
    },
    {
      slug: "large-pour-method-statement",
      sector: "التنفيذ الفني",
      title: "تخطيط صبّة لبشة متواصلة بحجم [X] م³",
      summary: "كان لا بد من صب أساس كبير في عملية واحدة متواصلة في حر الصيف، دون أي فاصل صب بارد.",
      challenge: "تطلبت الصبّة توريد [X] م³ من الخرسانة دون انقطاع، وبحرارة مضبوطة، من أكثر من مصنع.",
      approach: "كتب المؤسس بيان طريقة التنفيذ: خلطة بتحكم حراري، وتوزيع المصانع والشاحنات، وتوريد احتياطي، وخطة فحص، وسلسلة التواصل ليلة الصب.",
      result: "اكتملت الصبّة خلال [N] ساعة دون فواصل باردة، وجاءت نتائج الفحص ضمن المواصفات.",
      metric: { value: "[X] م³", label: "صُبّت دون انقطاع" },
    },
    {
      slug: "epd-low-carbon-launch",
      sector: "الاستدامة",
      title: "إصدار إقرارات بيئية وإطلاق خرسانة أقل انبعاثًا للكربون",
      summary: "بدأ العملاء والاستشاريون يطلبون بيانات كربون موثقة، ولم يكن لدى المنتج أي منها.",
      challenge: "احتاجت المشاريع الساعية إلى نقاط المباني الخضراء إلى إقرارات بيئية للمنتج (EPD) وخيارات خلطات أقل كربونًا، وكان المنتج معرضًا لخسارة عطاءات بدونها.",
      approach: "قاد جمع البيانات والتحقق منها لإصدار الإقرارات، وعمل مع الفريق الفني على تطوير وتسعير مجموعة أقل كربونًا تلبي المتطلبات الإنشائية.",
      result: "صدر [N] إقرارًا بيئيًا وأُطلقت مجموعة أقل كربونًا استُخدمت في [N] مشروعًا في عامها الأول.",
      metric: { value: "[N]", label: "إقرارًا بيئيًا صادرًا" },
    },
    {
      slug: "us-project-delivery",
      sector: "إدارة المشاريع",
      title: "تنفيذ مشاريع إنشاء تجارية في الولايات المتحدة",
      summary: "بصفته مدير مشاريع في الولايات المتحدة، أدار المؤسس الجداول الزمنية والموازنات ومقاولي الباطن في مشاريع [نوع المشاريع].",
      challenge: "جداول زمنية ضيقة ومقاولو باطن متعددون وأنظمة تفتيش صارمة لم تترك مجالًا للخطأ.",
      approach: "أدار البرنامج الزمني والمشتريات والتنسيق الميداني، ورسّخ عادة مقارنة الإنجاز المُعلن بما هو منفذ فعليًا.",
      result: "تسليم [N] مشاريع [في موعدها أو قبله]، بقيمة إجمالية تقارب [X] دولار أمريكي.",
      metric: { value: "[N]", label: "مشاريع مسلّمة" },
    },
    {
      slug: "jordan-site-recovery",
      sector: "إدارة المشاريع",
      title: "استعادة موقع متأخر في الأردن",
      summary: "تأخر مشروع [نوع المشروع] في الأردن عن برنامجه الزمني، وبدأ المالك يفقد ثقته بالمقاول.",
      challenge: "تأخر البرنامج [N] أسابيع، مع خلافات حول مطالبات الإنجاز وجودة المواد.",
      approach: "أعاد المؤسس بناء البرنامج الزمني انطلاقًا مما هو قائم فعلًا في الموقع، وأصلح آلية اعتماد المواد، وأنشأ تحققًا أسبوعيًا من الإنجاز.",
      result: "استُعيد [N] أسابيع من التأخير وسُلّم المشروع بحلول [التاريخ].",
      metric: { value: "[N] أسابيع", label: "من التأخير المستعاد" },
    },
  ],
};
