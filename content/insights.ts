import type { Localized } from "@/lib/i18n";

// DRAFT articles. Short, opinionated pieces from the founder's experience.
// Review every claim before publishing; Arabic needs a native review.

export type Insight = {
  slug: string;
  tag: string;
  title: string;
  dek: string;
  readTime: string;
  date: string; // ISO date, set on publish
  body: { heading?: string; paragraphs: string[] }[];
};

export const insightsIntro: Localized<{ eyebrow: string; title: string; lead: string; all: string; read: string; minutes: string }> = {
  en: { eyebrow: "Insights", title: "Perspectives from the plant floor and the site.", lead: "Short notes on where construction capital goes wrong, and how to protect it.", all: "All insights", read: "Read", minutes: "min read" },
  ar: { eyebrow: "رؤى", title: "وجهات نظر من أرض المصنع والموقع.", lead: "ملاحظات قصيرة حول المواضع التي يتعثر فيها رأس المال في الإنشاءات، وكيف نحميه.", all: "جميع الرؤى", read: "اقرأ", minutes: "دقائق قراءة" },
};

export const insights: Localized<Insight[]> = {
  en: [
    {
      slug: "progress-claims",
      tag: "Due diligence",
      title: "Your contractor's progress report is not evidence",
      dek: "Why lenders should verify what is built before every draw, and what to look for on a site visit.",
      readTime: "4",
      date: "[2027-01-15]",
      body: [
        { paragraphs: [
          "Most construction loans are released against progress reports written by the contractor. That is like asking a borrower to audit their own accounts.",
          "On almost every stalled project I have seen, the warning signs were visible months earlier: claimed percentages that ran ahead of the concrete actually poured, materials paid for but not on site, and rework that never appeared in the report.",
        ] },
        { heading: "Three checks before every draw", paragraphs: [
          "First, compare claimed quantities with delivery tickets. Ready-mix and steel suppliers keep records the contractor cannot easily inflate.",
          "Second, walk the site with the programme in hand. If the claimed activity is not visible, ask why.",
          "Third, look at test results. A pile of failed cube tests is a cost that has not been booked yet.",
        ] },
        { paragraphs: ["None of this needs a large team. It needs someone who knows what a week of real progress looks like."] },
      ],
    },
    {
      slug: "feasibility-input-costs",
      tag: "Capital & feasibility",
      title: "The three numbers that break most plant feasibility studies",
      dek: "Utilisation, raw material cost and truck productivity are where optimistic models usually fall apart.",
      readTime: "5",
      date: "[2027-02-01]",
      body: [
        { paragraphs: ["I have reviewed feasibility studies for plants that looked excellent on paper and lost money from the first year. The errors were nearly always in the same three places."] },
        { heading: "Utilisation", paragraphs: ["Models assume the plant runs close to capacity. In practice, demand is lumpy, pours are cancelled and competitors cut prices. A realistic model starts from the volume you can actually sell, not the volume the plant can make."] },
        { heading: "Raw material cost", paragraphs: ["Cement, aggregates and admixtures move with energy prices and local supply. A model with one fixed price per tonne is a model with no risk in it."] },
        { heading: "Truck productivity", paragraphs: ["Delivery is often the biggest hidden cost. Traffic, site waiting time and returned loads decide how many cubic metres each truck really moves in a day."] },
        { paragraphs: ["Test these three assumptions before anything else. If the project still works, it is probably worth a closer look."] },
      ],
    },
    {
      slug: "low-carbon-concrete-gcc",
      tag: "Sustainability",
      title: "Low-carbon concrete in the GCC: where the cost really sits",
      dek: "Clients are asking for lower embodied carbon. Here is what it changes in mix design, testing and price.",
      readTime: "4",
      date: "[2027-02-15]",
      body: [
        { paragraphs: [
          "Green-building requirements across the region are pushing owners to ask for lower-carbon concrete and verified data in the form of EPDs.",
          "The good news is that a meaningful reduction is possible with materials already available locally. The catch is that it changes how mixes behave, and that has to be planned.",
        ] },
        { heading: "What changes", paragraphs: [
          "Replacing part of the cement slows early strength gain, which affects formwork cycles and programme. Admixtures can recover much of this, but they need to be specified correctly.",
          "Testing regimes need to reflect the new mixes, and the supplier needs data good enough to stand behind an EPD.",
        ] },
        { paragraphs: ["The projects that do this well decide early, involve the supplier at design stage and price the programme impact honestly."] },
      ],
    },
  ],
  ar: [
    {
      slug: "progress-claims",
      tag: "العناية الواجبة",
      title: "تقرير إنجاز المقاول ليس دليلًا",
      dek: "لماذا يجب على الممولين التحقق مما نُفّذ قبل كل دفعة، وما الذي يجب البحث عنه في الزيارة الميدانية.",
      readTime: "4",
      date: "[2027-01-15]",
      body: [
        { paragraphs: [
          "تُصرف معظم قروض الإنشاء بناءً على تقارير إنجاز يكتبها المقاول، وهذا يشبه أن تطلب من المقترض تدقيق حساباته بنفسه.",
          "في كل مشروع متعثر تقريبًا رأيته، كانت الإشارات التحذيرية ظاهرة قبل أشهر: نسب إنجاز مُعلنة تسبق كمية الخرسانة المصبوبة فعلًا، ومواد مدفوعة الثمن لكنها غير موجودة في الموقع، وإعادة عمل لم تظهر في التقرير.",
        ] },
        { heading: "ثلاثة فحوصات قبل كل دفعة", paragraphs: [
          "أولًا، قارن الكميات المُطالب بها بتذاكر التوريد، فمورّدو الخرسانة الجاهزة والحديد يحتفظون بسجلات يصعب على المقاول تضخيمها.",
          "ثانيًا، تجوّل في الموقع والبرنامج الزمني في يدك. إن لم يكن النشاط المُعلن ظاهرًا، فاسأل عن السبب.",
          "ثالثًا، راجع نتائج الفحوصات. فمجموعة من نتائج المكعبات الراسبة تعني كلفة لم تُسجَّل بعد.",
        ] },
        { paragraphs: ["لا يحتاج أي من هذا إلى فريق كبير، بل إلى شخص يعرف كيف يبدو أسبوع من الإنجاز الحقيقي."] },
      ],
    },
    {
      slug: "feasibility-input-costs",
      tag: "رأس المال والجدوى",
      title: "ثلاثة أرقام تُسقط معظم دراسات جدوى المصانع",
      dek: "نسبة التشغيل وكلفة المواد الخام وإنتاجية الشاحنات هي المواضع التي تنهار فيها النماذج المتفائلة عادة.",
      readTime: "5",
      date: "[2027-02-01]",
      body: [
        { paragraphs: ["راجعت دراسات جدوى لمصانع بدت ممتازة على الورق وخسرت منذ عامها الأول. كانت الأخطاء دائمًا تقريبًا في المواضع الثلاثة نفسها."] },
        { heading: "نسبة التشغيل", paragraphs: ["تفترض النماذج أن المصنع يعمل قرب طاقته القصوى. أما في الواقع فالطلب متقلب، وتُلغى صبّات، ويخفض المنافسون أسعارهم. النموذج الواقعي يبدأ من الحجم الذي يمكنك بيعه فعلًا، لا من الحجم الذي يستطيع المصنع إنتاجه."] },
        { heading: "كلفة المواد الخام", paragraphs: ["يتغير سعر الإسمنت والحصى والإضافات مع أسعار الطاقة والتوريد المحلي. النموذج الذي يعتمد سعرًا ثابتًا واحدًا للطن هو نموذج يخلو من المخاطر على الورق فقط."] },
        { heading: "إنتاجية الشاحنات", paragraphs: ["كثيرًا ما يكون التوصيل أكبر كلفة خفية. فالازدحام وزمن الانتظار في الموقع والحمولات المرتجعة تحدد كم مترًا مكعبًا تنقل كل شاحنة فعلًا في اليوم."] },
        { paragraphs: ["اختبر هذه الافتراضات الثلاثة قبل أي شيء آخر. إن بقي المشروع مجديًا، فهو على الأرجح يستحق نظرة أعمق."] },
      ],
    },
    {
      slug: "low-carbon-concrete-gcc",
      tag: "الاستدامة",
      title: "الخرسانة منخفضة الكربون في الخليج: أين تكمن الكلفة فعلًا",
      dek: "يطلب العملاء كربونًا مدمجًا أقل. إليك ما يتغير في تصميم الخلطات والفحص والسعر.",
      readTime: "4",
      date: "[2027-02-15]",
      body: [
        { paragraphs: [
          "تدفع متطلبات المباني الخضراء في المنطقة الملاك إلى طلب خرسانة أقل كربونًا وبيانات موثقة على شكل إقرارات بيئية للمنتج.",
          "الخبر الجيد أن تخفيضًا ملموسًا ممكن بمواد متوفرة محليًا. أما التحدي فهو أن ذلك يغير سلوك الخلطات، وهذا يحتاج إلى تخطيط.",
        ] },
        { heading: "ما الذي يتغير", paragraphs: [
          "استبدال جزء من الإسمنت يبطئ اكتساب المقاومة المبكرة، ما يؤثر في دورات القوالب والبرنامج الزمني. يمكن للإضافات أن تعوض جزءًا كبيرًا من ذلك، لكن يجب تحديدها بشكل صحيح.",
          "يجب أن تعكس أنظمة الفحص الخلطات الجديدة، وأن يمتلك المورد بيانات كافية ليقف خلف الإقرار البيئي.",
        ] },
        { paragraphs: ["المشاريع التي تنجح في ذلك تقرر مبكرًا، وتُشرك المورد في مرحلة التصميم، وتسعّر أثر ذلك على البرنامج الزمني بصدق."] },
      ],
    },
  ],
};
