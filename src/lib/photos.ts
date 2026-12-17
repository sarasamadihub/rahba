import type { L } from "./i18n";

export type Photo = { src: string; width: number; height: number; alt: L };

/** Real photos of the center (WebP, max 1280px). Files live in /public/images/rahba. */
export const photos = {
  fashionStudio: {
    src: "/images/rahba/fashion-studio.webp",
    width: 960,
    height: 1280,
    alt: { en: "Trainees gathered in the fashion design studio", ar: "متدربات مجتمعات في قاعة تصميم الأزياء" },
  },
  workshopTalk: {
    src: "/images/rahba/workshop-talk.webp",
    width: 960,
    height: 1280,
    alt: { en: "A guest speaker leads a workshop with Rahba women", ar: "متدخل ضيف يؤطر ورشة مع نساء رحبة" },
  },
  fabricMeasuring: {
    src: "/images/rahba/fabric-measuring.webp",
    width: 999,
    height: 1280,
    alt: { en: "Two trainees measuring fabric at the cutting table", ar: "متدربتان تقيسان الثوب على طاولة القص" },
  },
  teamMeeting: {
    src: "/images/rahba/team-meeting.webp",
    width: 1044,
    height: 1280,
    alt: { en: "The Rahba team supporting a beneficiary", ar: "فريق رحبة يواكب إحدى المستفيدات" },
  },
  cuttingTable: {
    src: "/images/rahba/cutting-table.webp",
    width: 1280,
    height: 960,
    alt: { en: "Trainees tracing and cutting patterns", ar: "متدربات يرسمن ويقصصن الباترونات" },
  },
  fashionAtelier: {
    src: "/images/rahba/fashion-atelier.webp",
    width: 516,
    height: 387,
    alt: { en: "Fashion design studio with dress forms and sewing machines", ar: "مشغل تصميم الأزياء مع المجسّمات وآلات الخياطة" },
  },
  makeupClass: {
    src: "/images/rahba/makeup-class.webp",
    width: 560,
    height: 357,
    alt: { en: "Trainees practising professional makeup on models", ar: "متدربات يطبّقن المكياج الاحترافي على العارضات" },
  },
  languagesWorld: {
    src: "/images/rahba/languages-world.webp",
    width: 1280,
    height: 888,
    alt: { en: "World map with people saying hello in many languages", ar: "خريطة العالم مع أشخاص يقولون مرحبا بلغات متعددة" },
  },
  drawingClass: {
    src: "/images/rahba/drawing-class.webp",
    width: 1242,
    height: 827,
    alt: { en: "Trainees proudly showing their fashion drawing exercises", ar: "متدربات يعرضن بفخر تمارين الرسم في تصميم الأزياء" },
  },
  sessionGroup: {
    src: "/images/rahba/session-group.webp",
    width: 960,
    height: 1280,
    alt: { en: "A trainer leads a group session around the workshop table", ar: "مكوّن يؤطر حصة جماعية حول طاولة الورشة" },
  },
  sessionTrainees: {
    src: "/images/rahba/session-trainees.webp",
    width: 960,
    height: 1280,
    alt: { en: "Trainees listening attentively during a session", ar: "متدربات يتابعن الحصة باهتمام" },
  },
  sessionTrainer: {
    src: "/images/rahba/session-trainer.webp",
    width: 960,
    height: 1280,
    alt: { en: "A trainer explains a lesson to the group", ar: "مكوّنة تشرح الدرس للمجموعة" },
  },
  sessionTable: {
    src: "/images/rahba/session-table.webp",
    width: 1280,
    height: 960,
    alt: { en: "Women around the table in the fashion design classroom", ar: "نساء حول الطاولة في قاعة تصميم الأزياء" },
  },
  sessionPresentation: {
    src: "/images/rahba/session-presentation.webp",
    width: 960,
    height: 1280,
    alt: { en: "A presentation for trainees in the Rahba classroom", ar: "عرض تقديمي للمتدربات في قاعة رحبة" },
  },
  academicClass: {
    src: "/images/rahba/academic-class.webp",
    width: 800,
    height: 533,
    alt: { en: "Students working at their desks in a classroom", ar: "تلاميذ يشتغلون على مكاتبهم داخل القسم" },
  },
  bacExam: {
    src: "/images/rahba/bac-exam.webp",
    width: 679,
    height: 452,
    alt: { en: "A candidate writing during an exam", ar: "مترشحة تكتب أثناء الامتحان" },
  },
  embroidery: {
    src: "/images/rahba/embroidery.webp",
    width: 1000,
    height: 666,
    alt: { en: "Hands embroidering a leaf on a hoop with colourful threads", ar: "يدان تطرّزان ورقة على إطار التطريز مع خيوط ملونة" },
  },
  sewingMachine: {
    src: "/images/rahba/sewing-machine.webp",
    width: 1000,
    height: 667,
    alt: { en: "A trainee sewing on a professional machine", ar: "متدربة تخيط على آلة خياطة مهنية" },
  },
  lawScales: {
    src: "/images/rahba/law-scales.webp",
    width: 616,
    height: 324,
    alt: { en: "The scales of justice", ar: "ميزان العدالة" },
  },
  bagAccessories: {
    src: "/images/rahba/bag-accessories.webp",
    width: 749,
    height: 410,
    alt: { en: "Leather handle, zip and metal fittings for bag making", ar: "مقبض جلدي وسحّاب وإكسسوارات معدنية لصناعة الحقائب" },
  },
  bridalStyling: {
    src: "/images/rahba/bridal-styling.webp",
    width: 1004,
    height: 500,
    alt: { en: "A stylist placing a tiara on a bride", ar: "مزيّنة تضع التاج على رأس العروس" },
  },
} satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;
