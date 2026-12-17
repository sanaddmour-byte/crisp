import type { Localized } from "@/lib/i18n";

// DRAFT. Bio and credentials from the spec; confirm every line with Sanad.
// The photo is a placeholder: use a real photo of Sanad, never an AI-generated portrait.

export const about: Localized<{
  meta: string;
  eyebrow: string;
  title: string;
  lead: string;
  founderEyebrow: string;
  bio: string[];
  quote: string;
  credentialsTitle: string;
  credentials: string[];
  principlesTitle: string;
  principles: { title: string; body: string }[];
  independenceTitle: string;
  independence: string;
  photoAlt: string;
}> = {
  en: {
    meta: "Crisp Yield Partners is an independent construction capital advisory founded by Sanad Dmour, a civil engineer with plant and site experience in Jordan and the United States.",
    eyebrow: "About",
    title: "An adviser who has run the plants and the sites.",
    lead: "Crisp Yield Partners helps owners, lenders and investors make better decisions about construction capital. Every engagement is led by the founder.",
    founderEyebrow: "Founder",
    bio: [
      "Sanad Dmour is a civil engineer with an MBA and NRMCA certification. He spent about five years in ready-mix, latterly as business development and performance manager running two plants with more than 50 staff.",
      "Before that he worked for three years as a construction project manager in Jordan and the United States. He has written method statements for large continuous pours, led the issue of Environmental Product Declarations and launched a lower-carbon concrete range.",
      "He founded Crisp Yield Partners to give capital providers the view from the inside: what a project really needs, and where it is likely to go wrong.",
    ],
    quote: "I've run the plants and written the method statements. I read your project the way the people building it will.",
    credentialsTitle: "Credentials",
    credentials: [
      "BSc Civil Engineering",
      "MBA",
      "NRMCA certified",
      "About 5 years in ready-mix operations",
      "Ran two plants with 50+ staff",
      "3 years construction project management, Jordan and USA",
      "EPD issuance and low-carbon concrete launch",
      "Method statements for large continuous pours",
    ],
    principlesTitle: "How we work",
    principles: [
      { title: "Senior attention, every time", body: "The founder leads every engagement. No hand-off to juniors." },
      { title: "Evidence over reports", body: "We check what is built, delivered and tested, not only what is written down." },
      { title: "Plain answers", body: "Short reports with a clear recommendation, written for the people who decide." },
      { title: "Fixed scopes", body: "We agree the question, the time and the fee before we start." },
    ],
    independenceTitle: "Independence",
    independence:
      "Crisp Yield Partners is not paid by any contractor or materials supplier for the advice it gives. The founder also works in the construction products industry; any engagement that touches a product he has worked on is declared to the client in writing before work starts. [Confirm final wording.]",
    photoAlt: "Portrait of Sanad Dmour, founder of Crisp Yield Partners",
  },
  ar: {
    meta: "كرسب ييلد بارتنرز شركة استشارات مستقلة لرأس المال في قطاع الإنشاءات أسسها مهندس مدني يمتلك خبرة في المصانع والمواقع في الأردن والولايات المتحدة.",
    eyebrow: "من نحن",
    title: "مستشار أدار المصانع والمواقع بنفسه.",
    lead: "تساعد كرسب ييلد بارتنرز الملاك والممولين والمستثمرين على اتخاذ قرارات أفضل بشأن رأس المال في الإنشاءات. يقود المؤسس كل تكليف بنفسه.",
    founderEyebrow: "المؤسس",
    bio: [
      "[سند ضمور] مهندس مدني يحمل ماجستير في إدارة الأعمال وشهادة NRMCA. أمضى نحو خمس سنوات في قطاع الخرسانة الجاهزة، كان آخرها مديرًا لتطوير الأعمال والأداء يدير مصنعين بأكثر من 50 موظفًا.",
      "وقبل ذلك عمل ثلاث سنوات مديرًا لمشاريع إنشاء في الأردن والولايات المتحدة. كتب بيانات طرق التنفيذ لصبّات كبيرة متواصلة، وقاد إصدار الإقرارات البيئية للمنتج، وأطلق مجموعة خرسانة أقل انبعاثًا للكربون.",
      "أسس كرسب ييلد بارتنرز ليمنح مقدمي رأس المال رؤية من الداخل: ما الذي يحتاجه المشروع فعلًا، وأين يُرجّح أن يتعثر.",
    ],
    quote: "أدرت المصانع وكتبت بيانات طرق التنفيذ. أقرأ مشروعك كما سيقرؤه من سيبنونه.",
    credentialsTitle: "المؤهلات",
    credentials: [
      "بكالوريوس هندسة مدنية",
      "ماجستير إدارة الأعمال",
      "شهادة NRMCA",
      "نحو 5 سنوات في عمليات الخرسانة الجاهزة",
      "إدارة مصنعين بأكثر من 50 موظفًا",
      "3 سنوات في إدارة مشاريع الإنشاء في الأردن والولايات المتحدة",
      "إصدار إقرارات بيئية وإطلاق خرسانة منخفضة الكربون",
      "بيانات طرق تنفيذ لصبّات كبيرة متواصلة",
    ],
    principlesTitle: "كيف نعمل",
    principles: [
      { title: "اهتمام مباشر من الخبير", body: "يقود المؤسس كل تكليف بنفسه، دون تحويله إلى موظفين مبتدئين." },
      { title: "الأدلة قبل التقارير", body: "نتحقق مما نُفّذ ووُرّد وفُحص، لا مما كُتب فقط." },
      { title: "إجابات واضحة", body: "تقارير موجزة بتوصية واضحة، مكتوبة لمن يتخذون القرار." },
      { title: "نطاقات ثابتة", body: "نتفق على السؤال والمدة والأتعاب قبل أن نبدأ." },
    ],
    independenceTitle: "الاستقلالية",
    independence:
      "لا تتقاضى كرسب ييلد بارتنرز أي مقابل من مقاول أو مورد مواد عن المشورة التي تقدمها. يعمل المؤسس أيضًا في قطاع مواد البناء، ويُفصح للعميل كتابيًا قبل بدء العمل عن أي تكليف يتعلق بمنتج عمل عليه. [يُؤكَّد النص النهائي.]",
    photoAlt: "صورة سند ضمور، مؤسس كرسب ييلد بارتنرز",
  },
};
