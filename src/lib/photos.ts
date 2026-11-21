import type { L } from "./i18n";

export type Photo = { src: string; width: number; height: number; alt: L };

/** Real photos of the center (WebP, max 1280px). Files live in /public/images/rahba. */
export const photos = {
  patternClass: {
    src: "/images/rahba/pattern-class.webp",
    width: 1280,
    height: 1251,
    alt: { en: "A trainer explains pattern drafting on the whiteboard", ar: "مكوّنة تشرح الفصالة على السبورة" },
  },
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
} satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;
