import type { Localized } from "@/lib/i18n";

// PLACEHOLDER legal text. Have a Jordanian lawyer review both documents before launch.

export type LegalDoc = { title: string; updated: string; sections: { heading: string; body: string }[] };

export const legal: Record<"privacy" | "terms", Localized<LegalDoc>> = {
  privacy: {
    en: {
      title: "Privacy notice",
      updated: "Last updated [date]",
      sections: [
        { heading: "Who we are", body: "[Crisp Yield Partners LLC], [registration number], [address], Amman, Jordan. Contact: [email]." },
        { heading: "What we collect", body: "When you use the contact form we collect your name, email, company and message. We do not use tracking cookies. [Update if analytics are added.]" },
        { heading: "Why we use it", body: "Only to reply to your enquiry and, if we work together, to deliver the engagement." },
        { heading: "Who we share it with", body: "Our email provider, which processes messages on our behalf. We do not sell your data." },
        { heading: "How long we keep it", body: "Enquiries that do not lead to an engagement are deleted after [12] months." },
        { heading: "Your rights", body: "You can ask to see, correct or delete your data by emailing [email]." },
      ],
    },
    ar: {
      title: "إشعار الخصوصية",
      updated: "آخر تحديث [التاريخ]",
      sections: [
        { heading: "من نحن", body: "[كرسب ييلد بارتنرز ذ.م.م]، [رقم التسجيل]، [العنوان]، عمّان، الأردن. للتواصل: [البريد الإلكتروني]." },
        { heading: "ما الذي نجمعه", body: "عند استخدام نموذج التواصل نجمع اسمك وبريدك الإلكتروني وشركتك ورسالتك. لا نستخدم ملفات تعريف ارتباط للتتبع. [يُحدَّث عند إضافة أدوات تحليل.]" },
        { heading: "لماذا نستخدمها", body: "للرد على طلبك فقط، ولتنفيذ التكليف إن عملنا معًا." },
        { heading: "مع من نشاركها", body: "مزود البريد الإلكتروني الذي يعالج الرسائل نيابة عنا. لا نبيع بياناتك." },
        { heading: "مدة الاحتفاظ", body: "تُحذف الطلبات التي لا تتحول إلى تكليف بعد [12] شهرًا." },
        { heading: "حقوقك", body: "يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها عبر مراسلة [البريد الإلكتروني]." },
      ],
    },
  },
  terms: {
    en: {
      title: "Terms of use",
      updated: "Last updated [date]",
      sections: [
        { heading: "About this site", body: "This website is operated by [Crisp Yield Partners LLC]. Content is general information, not advice for your situation." },
        { heading: "No reliance", body: "Do not rely on anything on this site without a signed engagement letter that sets out our scope and responsibility." },
        { heading: "Intellectual property", body: "Text and images on this site belong to [Crisp Yield Partners LLC] unless stated otherwise." },
        { heading: "Governing law", body: "These terms are governed by the laws of the Hashemite Kingdom of Jordan. [Lawyer to confirm.]" },
      ],
    },
    ar: {
      title: "شروط الاستخدام",
      updated: "آخر تحديث [التاريخ]",
      sections: [
        { heading: "حول هذا الموقع", body: "يُدار هذا الموقع من قبل [كرسب ييلد بارتنرز ذ.م.م]. المحتوى معلومات عامة وليس مشورة لحالتك." },
        { heading: "عدم الاعتماد", body: "لا تعتمد على أي محتوى في هذا الموقع دون خطاب تكليف موقّع يحدد نطاق عملنا ومسؤوليتنا." },
        { heading: "الملكية الفكرية", body: "النصوص والصور في هذا الموقع مملوكة لـ [كرسب ييلد بارتنرز ذ.م.م] ما لم يُذكر خلاف ذلك." },
        { heading: "القانون الحاكم", body: "تخضع هذه الشروط لقوانين المملكة الأردنية الهاشمية. [يُؤكدها المحامي.]" },
      ],
    },
  },
};

export const contactPage: Localized<{ meta: string; eyebrow: string; title: string; lead: string; direct: string; email: string; phone: string; office: string; expect: string; expectItems: string[] }> = {
  en: {
    meta: "Contact Crisp Yield Partners about due diligence, feasibility, operations or a Red Flag Audit.",
    eyebrow: "Contact",
    title: "Tell us about your project.",
    lead: "Share as much or as little as you like. Everything you send is treated as confidential.",
    direct: "Or reach us directly",
    email: "Email",
    phone: "Phone",
    office: "Office",
    expect: "What happens next",
    expectItems: ["We reply within [two] working days", "A free 30-minute call to understand the question", "A short written proposal with scope, time and a fixed fee"],
  },
  ar: {
    meta: "تواصل مع كرسب ييلد بارتنرز بشأن العناية الواجبة أو الجدوى أو العمليات أو تدقيق الإشارات الحمراء.",
    eyebrow: "تواصل معنا",
    title: "أخبرنا عن مشروعك.",
    lead: "شارك ما تشاء من التفاصيل. نتعامل مع كل ما ترسله بسرية تامة.",
    direct: "أو تواصل معنا مباشرة",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    office: "المكتب",
    expect: "ما الذي يحدث بعد ذلك",
    expectItems: ["نرد خلال [يومي] عمل", "مكالمة مجانية لمدة 30 دقيقة لفهم السؤال", "عرض مكتوب موجز بالنطاق والمدة وأتعاب ثابتة"],
  },
};
