import type { Localized } from "@/lib/i18n";

// DRAFT home page copy. Arabic needs a native review.

export const home: Localized<{
  meta: string;
  hero: { eyebrow: string; title: string; lead: string; primary: string; secondary: string; alt: string };
  expertise: { eyebrow: string; title: string; more: string };
  audit: { eyebrow: string; title: string; body: string; cta: string; sample: string };
  perspectives: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  founder: { eyebrow: string; cta: string };
  closing: { title: string; body: string; cta: string; secondary: string };
}> = {
  en: {
    meta: "Independent construction capital advisory in Jordan and the GCC: technical due diligence, feasibility and operations turnarounds, led by Sanad Dmour.",
    hero: {
      eyebrow: "Construction capital advisory · Jordan and the GCC",
      title: "Protect the capital you put into construction.",
      lead: "Independent technical due diligence, feasibility and operations advice from someone who has run the plants and the sites.",
      primary: "Book a Red Flag Audit",
      secondary: "Explore our expertise",
      alt: "Concrete frame under construction at sunrise, with cranes and a city skyline behind",
    },
    expertise: { eyebrow: "Expertise", title: "Where we help", more: "Learn more" },
    audit: {
      eyebrow: "Start here",
      title: "Know what is wrong in [5] working days.",
      body: "The Red Flag Audit is a fixed-fee review of one project, plant or investment. You get the top risks, what they could cost and what to do first, from JOD [price].",
      cta: "See how it works",
      sample: "Request a sample report",
    },
    perspectives: {
      eyebrow: "Our perspective",
      title: "What we believe about construction capital",
      items: [
        { title: "Most overruns are visible early.", body: "The signs show up in delivery tickets, test results and site progress months before they show up in the budget." },
        { title: "Feasibility is an operations question.", body: "A model is only as good as its assumptions about utilisation, input costs and productivity." },
        { title: "Lower carbon can cost less.", body: "Planned early, lower-carbon mixes can meet the spec and the budget. Planned late, they cost time." },
      ],
    },
    founder: { eyebrow: "Founder", cta: "About Sanad" },
    closing: {
      title: "Weighing up a construction decision?",
      body: "Tell us about the project. We reply within [two] working days, and the first conversation is free.",
      cta: "Contact us",
      secondary: "Book a Red Flag Audit",
    },
  },
  ar: {
    meta: "استشارات مستقلة لرأس المال في قطاع الإنشاءات في الأردن ودول الخليج: العناية الفنية الواجبة ودراسات الجدوى وإعادة هيكلة العمليات.",
    hero: {
      eyebrow: "استشارات رأس المال في الإنشاءات · الأردن ودول الخليج",
      title: "احمِ رأس المال الذي تضعه في الإنشاءات.",
      lead: "عناية فنية واجبة ودراسات جدوى ومشورة تشغيلية مستقلة ممن أدار المصانع والمواقع بنفسه.",
      primary: "احجز تدقيق الإشارات الحمراء",
      secondary: "استكشف خبراتنا",
      alt: "هيكل خرساني قيد الإنشاء عند الشروق، مع رافعات وأفق مدينة في الخلفية",
    },
    expertise: { eyebrow: "الخبرات", title: "أين نساعد", more: "اعرف المزيد" },
    audit: {
      eyebrow: "ابدأ من هنا",
      title: "اعرف موضع الخلل خلال [5] أيام عمل.",
      body: "تدقيق الإشارات الحمراء مراجعة بأتعاب ثابتة لمشروع أو مصنع أو استثمار واحد. تحصل على أهم المخاطر وكلفتها المحتملة وما يجب فعله أولًا، بدءًا من [السعر] دينار أردني.",
      cta: "تعرّف على آلية العمل",
      sample: "اطلب نموذج تقرير",
    },
    perspectives: {
      eyebrow: "رؤيتنا",
      title: "ما نؤمن به بشأن رأس المال في الإنشاءات",
      items: [
        { title: "معظم التجاوزات تظهر مبكرًا.", body: "تظهر العلامات في تذاكر التوريد ونتائج الفحوصات وإنجاز الموقع قبل أشهر من ظهورها في الموازنة." },
        { title: "الجدوى سؤال تشغيلي.", body: "النموذج جيد بقدر جودة افتراضاته حول نسبة التشغيل وكلفة المدخلات والإنتاجية." },
        { title: "الكربون الأقل قد يكلف أقل.", body: "إن خُطط لها مبكرًا، تلبي الخلطات الأقل كربونًا المواصفات والموازنة. وإن تأخر التخطيط، كلفت وقتًا." },
      ],
    },
    founder: { eyebrow: "المؤسس", cta: "تعرّف على المؤسس" },
    closing: {
      title: "تدرس قرارًا في الإنشاءات؟",
      body: "أخبرنا عن المشروع. نرد خلال [يومي] عمل، والمحادثة الأولى مجانية.",
      cta: "تواصل معنا",
      secondary: "احجز تدقيق الإشارات الحمراء",
    },
  },
};
