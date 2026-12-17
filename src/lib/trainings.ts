import type { L } from "./i18n";
import type { PhotoId } from "./photos";

/*
 * Training catalogue.
 * Titles, categories and "starting from" prices come from the Rahba brand document.
 * Durations, schedules, modules and learning outcomes are reasonable drafts —
 * confirm them with the Rahba team before going live (search for "TO CONFIRM").
 */

export type CategoryId = "fashion" | "beauty" | "languages" | "academic" | "development";

export const categories: { id: CategoryId; label: L; tone: string }[] = [
  { id: "fashion", label: { en: "Sewing & Fashion", ar: "الخياطة والأزياء" }, tone: "clay" },
  { id: "beauty", label: { en: "Beauty & Hair", ar: "التجميل والحلاقة" }, tone: "rose" },
  { id: "languages", label: { en: "Languages", ar: "اللغات" }, tone: "sage" },
  { id: "academic", label: { en: "Academic Support", ar: "الدعم المدرسي" }, tone: "gold" },
  { id: "development", label: { en: "Growth & Business", ar: "التطوير والمقاولة" }, tone: "ink" },
];

export type TrainerId = "sara" | "marwa" | "widad" | "kawtar" | "bouthaina";

export type Trainer = { name: L; role: L; bio: L; initials: string; photo: string };

export const trainers: Record<TrainerId, Trainer> = {
  sara: {
    name: { en: "Sara Samadi", ar: "الأستاذة سارة الصمدي" },
    role: { en: "General Director · Entrepreneurship coach", ar: "المديرة العامة · مواكبة المقاولات" },
    bio: {
      en: "Leads Rahba and accompanies women who want to turn a skill into a small business — from the idea to the first clients.",
      ar: "تشرف على رحبة وتواكب النساء الراغبات في تحويل مهارتهن إلى مشروع صغير، من الفكرة إلى أول الزبائن.",
    },
    initials: "SS",
    photo: "/images/team/sara-samadi.webp",
  },
  marwa: {
    name: { en: "Marwa Assou", ar: "الأستاذة مروى عسو" },
    role: {
      en: "Executive management · Hairdressing, beauty & bridal styling",
      ar: "الإدارة التنفيذية · الحلاقة والتجميل وتزيين العرائس",
    },
    bio: {
      en: "Specialist and trainer in hairdressing, beauty and the art of bridal styling, and in charge of executive management.",
      ar: "متخصصة ومدرّبة في مجال الحلاقة والتجميل وفنون تزيين العرائس، ومكلّفة بالإدارة التنفيذية.",
    },
    initials: "MA",
    photo: "/images/team/marwa-assou.webp",
  },
  widad: {
    name: { en: "Widad El Bakkouri", ar: "الأستاذة وداد البكوري" },
    role: {
      en: "Pedagogical engineering · Socio-professional support",
      ar: "الهندسة البيداغوجية · المواكبة السوسيو-مهنية",
    },
    bio: {
      en: "Consultant in pedagogical engineering and socio-professional support: she designs Rahba's training paths and follows each woman from training to work.",
      ar: "مستشارة في الهندسة البيداغوجية والمواكبة السوسيو-مهنية، تصمّم مسارات التكوين في رحبة وتواكب كل امرأة من التكوين إلى سوق الشغل.",
    },
    initials: "WB",
    photo: "/images/team/widad-elbakkouri.webp",
  },
  kawtar: {
    name: { en: "Kawtar Mahouten", ar: "الأستاذة كوثر مهوطن" },
    role: { en: "Fashion design · Pattern making · Modern & traditional sewing", ar: "تصميم الأزياء · الفصالة · الخياطة العصرية والبلدية" },
    bio: {
      en: "Teaches pattern making, modern cuts and traditional Moroccan garments, with real production from the first weeks.",
      ar: "تدرّس الفصالة والقصّات العصرية واللباس المغربي التقليدي، مع تطبيق وإنتاج حقيقي منذ الأسابيع الأولى.",
    },
    initials: "KM",
    photo: "/images/team/kawtar-mahouten.webp",
  },
  bouthaina: {
    name: { en: "Bouthaina Nass Hssaine", ar: "الأستاذة بثينة ناس حساين" },
    role: { en: "Digital marketing coach", ar: "مدرّبة في التسويق الرقمي" },
    bio: {
      en: "Helps women sell what they make online: Instagram and WhatsApp Business, content, branding and reaching their first customers.",
      ar: "تساعد النساء على بيع منتجاتهن عبر الإنترنت: إنستغرام وواتساب بيزنس، صناعة المحتوى، العلامة التجارية والوصول إلى أول الزبناء.",
    },
    initials: "BN",
    photo: "/images/team/bouthaina-nass-hssaine.webp",
  },
};

export type Training = {
  slug: string;
  category: CategoryId;
  icon: "scissors" | "shirt" | "ruler" | "sparkles" | "brush" | "flower" | "bag" | "languages" | "book" | "briefcase" | "laptop";
  featured?: boolean;
  photo?: PhotoId; // real photo; otherwise an illustration is shown
  title: L;
  short: L;
  description: L;
  duration: L; // TO CONFIRM
  schedule: L; // TO CONFIRM
  level: L;
  priceFrom: number | null; // MAD, null = on request
  /** What priceFrom covers: a month (default), the whole program, or one session. */
  priceUnit?: "month" | "total" | "session";
  /** Detailed price options from the Rahba price list, shown on the training page. */
  offers?: { name: L; price: L; note?: L }[];
  trainers?: TrainerId[];
  learn: L[];
  forWho: L[];
  modules: { title: L; text: L }[]; // TO CONFIRM
};

const morningEvening: L = { en: "Morning or evening groups", ar: "مجموعات صباحية أو مسائية" };
const beginner: L = { en: "Beginner to intermediate", ar: "من المبتدئ إلى المتوسط" };
const beautyYearly = {
  name: { en: "Beauty, hairdressing & makeup", ar: "التجميل والحلاقة والمكياج" },
  price: { en: "250 MAD / month", ar: "250 درهم / شهر" },
  note: { en: "Yearly offer: 2,400 MAD in 2 payments", ar: "العرض السنوي: 2,400 درهم على دفعتين" },
};

export const trainings: Training[] = [
  {
    slug: "modern-traditional-sewing",
    photo: "cuttingTable",
    category: "fashion",
    icon: "scissors",
    featured: true,
    title: { en: "Modern & Traditional Sewing", ar: "الخياطة العصرية والتقليدية" },
    short: {
      en: "From your first stitch to finished garments — caftans, djellabas and modern pieces.",
      ar: "من أول غرزة إلى قطعة جاهزة: القفطان، الجلابة والقطع العصرية.",
    },
    description: {
      en: "A hands-on sewing program on professional machines. You learn to take measurements, cut, assemble and finish both modern clothing and traditional Moroccan garments. Strong trainees can join the Rahba production line and earn from their work.",
      ar: "برنامج تطبيقي في الخياطة على آلات مهنية. تتعلمين أخذ المقاسات والقص والتركيب والتشطيب للملابس العصرية واللباس المغربي التقليدي. ويمكن للمتدربات المتميزات الانضمام إلى خط إنتاج رحبة وتحقيق دخل من عملهن.",
    },
    duration: { en: "12 months", ar: "12 شهراً" },
    schedule: morningEvening,
    level: { en: "No experience needed", ar: "لا يشترط أي مستوى" },
    priceFrom: 300,
    offers: [
      {
        name: { en: "Modern sewing", ar: "الخياطة العصرية" },
        price: { en: "300 MAD / month", ar: "300 درهم / شهر" },
        note: { en: "Yearly offer: 3,000 MAD in 3 payments", ar: "العرض السنوي: 3,000 درهم على ثلاث دفعات" },
      },
      {
        name: { en: "Modern & traditional sewing", ar: "الخياطة العصرية والبلدية" },
        price: { en: "400 MAD / month", ar: "400 درهم / شهر" },
        note: { en: "Yearly offer: 4,000 MAD in 3 payments", ar: "العرض السنوي: 4,000 درهم على ثلاث دفعات" },
      },
    ],
    trainers: ["kawtar"],
    learn: [
      { en: "Use and maintain a professional sewing machine", ar: "استعمال وصيانة آلة الخياطة المهنية" },
      { en: "Take accurate body measurements", ar: "أخذ المقاسات بدقة" },
      { en: "Cut, assemble and finish garments cleanly", ar: "القص والتركيب والتشطيب بإتقان" },
      { en: "Sew a caftan, a djellaba and modern everyday pieces", ar: "خياطة قفطان وجلابة وقطع عصرية يومية" },
      { en: "Price your work and take your first orders", ar: "تسعير عملك واستقبال أولى الطلبيات" },
    ],
    forWho: [
      { en: "Complete beginners who dream of sewing their own clothes", ar: "المبتدئات اللواتي يحلمن بخياطة ملابسهن" },
      { en: "Women who want an income they can earn from home", ar: "النساء الراغبات في دخل من البيت" },
      { en: "Mothers looking for a flexible schedule", ar: "الأمهات الباحثات عن توقيت مرن" },
    ],
    modules: [
      { title: { en: "Foundations", ar: "الأساسيات" }, text: { en: "Machine, tools, stitches, fabrics.", ar: "الآلة، الأدوات، الغرز، أنواع الأثواب." } },
      { title: { en: "Measurements & cutting", ar: "المقاسات والقص" }, text: { en: "Reading a body, tracing, cutting with confidence.", ar: "قراءة الجسم، الرسم والقص بثقة." } },
      { title: { en: "Modern garments", ar: "الملابس العصرية" }, text: { en: "Skirts, trousers, blouses, dresses.", ar: "التنورة، السروال، القميص، الفستان." } },
      { title: { en: "Traditional garments", ar: "اللباس التقليدي" }, text: { en: "Caftan, djellaba, finishing details.", ar: "القفطان، الجلابة، تفاصيل التشطيب." } },
      { title: { en: "From skill to income", ar: "من المهارة إلى الدخل" }, text: { en: "Pricing, orders, joining the production line.", ar: "التسعير، الطلبيات، الانضمام لخط الإنتاج." } },
    ],
  },
  {
    slug: "fashion-design-pattern-making",
    photo: "fashionAtelier",
    category: "fashion",
    icon: "ruler",
    featured: true,
    title: { en: "Fashion Design & Pattern Making", ar: "تصميم الأزياء والفصالة" },
    short: {
      en: "Sketch, draft patterns and build your own collection, step by step.",
      ar: "ارسمي، صمّمي الباترون وابني مجموعتك الخاصة خطوة بخطوة.",
    },
    description: {
      en: "Learn how a garment is designed before it is sewn: fashion sketching, pattern drafting, grading and building a small collection. Ideal after the sewing basics, or for women who want to design for the Rahba production line.",
      ar: "تعلمي كيف تُصمَّم القطعة قبل خياطتها: رسم الأزياء، الفصالة، تدرّج المقاسات وبناء مجموعة صغيرة. مثالي بعد أساسيات الخياطة أو للراغبات في التصميم لخط إنتاج رحبة.",
    },
    duration: { en: "12 months", ar: "12 شهراً" },
    schedule: morningEvening,
    level: { en: "Basic sewing recommended", ar: "يُستحسن إتقان أساسيات الخياطة" },
    priceFrom: 400,
    offers: [
      {
        name: { en: "Fashion design", ar: "تصميم الأزياء" },
        price: { en: "400 MAD / month", ar: "400 درهم / شهر" },
        note: { en: "Yearly offer: 3,600 MAD in 3 payments of 1,200 MAD", ar: "العرض السنوي: 3,600 درهم على ثلاث دفعات، 1,200 درهم لكل دفعة" },
      },
      {
        name: { en: "Pattern making (Modélisme)", ar: "الموديليزم (Modélisme)" },
        price: { en: "500 MAD / month", ar: "500 درهم / شهر" },
        note: { en: "Yearly offer: 4,800 MAD in 4 payments of 1,200 MAD", ar: "العرض السنوي: 4,800 درهم على أربع دفعات، 1,200 درهم لكل دفعة" },
      },
    ],
    trainers: ["kawtar"],
    learn: [
      { en: "Draw fashion figures and technical sketches", ar: "رسم الأشكال والرسومات التقنية للأزياء" },
      { en: "Draft base patterns and adapt them", ar: "رسم الباترونات الأساسية وتعديلها" },
      { en: "Grade a pattern across sizes", ar: "تدرّج الباترون على عدة مقاسات" },
      { en: "Choose fabrics and build a mood board", ar: "اختيار الأثواب وإعداد لوحة الإلهام" },
      { en: "Design and present a mini collection", ar: "تصميم وتقديم مجموعة صغيرة" },
    ],
    forWho: [
      { en: "Sewing learners who want to go further", ar: "متعلمات الخياطة الراغبات في التقدم" },
      { en: "Creative women with a sense of style", ar: "المبدعات صاحبات الذوق" },
      { en: "Future fashion entrepreneurs", ar: "رائدات الأعمال في مجال الأزياء" },
    ],
    modules: [
      { title: { en: "Fashion drawing", ar: "رسم الأزياء" }, text: { en: "Figures, proportions, technical flats.", ar: "الأشكال، النِّسب، الرسم التقني." } },
      { title: { en: "Pattern drafting", ar: "الفصالة" }, text: { en: "Bodice, skirt, sleeve, trouser blocks.", ar: "باترونات الصدر، التنورة، الكم، السروال." } },
      { title: { en: "Grading & fitting", ar: "التدرّج والقياس" }, text: { en: "Sizes, adjustments, fitting sessions.", ar: "المقاسات، التعديلات، جلسات القياس." } },
      { title: { en: "Collection", ar: "المجموعة" }, text: { en: "Theme, fabrics, 3–5 finished looks.", ar: "الفكرة، الأثواب، 3 إلى 5 قطع جاهزة." } },
    ],
  },
  {
    slug: "sportswear-production",
    photo: "fabricMeasuring",
    category: "fashion",
    icon: "shirt",
    featured: true,
    title: { en: "Sportswear Production", ar: "إنتاج الملابس الرياضية" },
    short: {
      en: "Move from training to real production: hoodies, joggers and sportswear made to a professional standard.",
      ar: "انتقلي من التكوين إلى الإنتاج الحقيقي: هوديات، سراويل رياضية وملابس رياضية بجودة مهنية.",
    },
    description: {
      en: "A production-focused program where trainees work on the Rahba sportswear line. You learn knit fabrics, industrial machines, quality control and finishing — and the pieces you make are sold under the Rahba brand, with the revenue reinvested in training more women.",
      ar: "برنامج موجّه نحو الإنتاج تشتغل فيه المتدربات على خط الملابس الرياضية لرحبة. تتعلمين التعامل مع الأثواب المطاطية والآلات الصناعية ومراقبة الجودة والتشطيب، وتُباع القطع التي تنجزينها تحت علامة رحبة، وتُعاد مداخيلها للاستثمار في تكوين نساء أخريات.",
    },
    duration: { en: "3 – 6 months", ar: "3 إلى 6 أشهر" },
    schedule: morningEvening,
    level: { en: "Sewing basics required", ar: "يشترط إتقان أساسيات الخياطة" },
    priceFrom: null,
    learn: [
      { en: "Work with knit and stretch fabrics", ar: "العمل بالأثواب المطاطية والمرنة" },
      { en: "Use overlock and coverstitch machines", ar: "استعمال آلات السرفلة والتغطية" },
      { en: "Assemble hoodies, joggers and T-shirts", ar: "تركيب الهوديات والسراويل الرياضية والتيشيرتات" },
      { en: "Follow a production line and quality checks", ar: "العمل ضمن خط إنتاج ومراقبة الجودة" },
      { en: "Finish, fold and package products for sale", ar: "تشطيب وطي وتغليف المنتجات للبيع" },
    ],
    forWho: [
      { en: "Sewing trainees ready for real production", ar: "متدربات الخياطة المستعدات للإنتاج الحقيقي" },
      { en: "Women looking for paid production work", ar: "النساء الباحثات عن عمل إنتاجي مأجور" },
    ],
    modules: [
      { title: { en: "Fabrics & machines", ar: "الأثواب والآلات" }, text: { en: "Knits, overlock, coverstitch, safety.", ar: "الأثواب المطاطية، السرفلة، آلة التغطية، السلامة." } },
      { title: { en: "Garment assembly", ar: "تركيب القطع" }, text: { en: "Hoodies, joggers, tees step by step.", ar: "الهودي، السروال الرياضي، التيشيرت خطوة بخطوة." } },
      { title: { en: "Production line", ar: "خط الإنتاج" }, text: { en: "Working in a team, speed and consistency.", ar: "العمل الجماعي، السرعة والانتظام." } },
      { title: { en: "Quality & packaging", ar: "الجودة والتغليف" }, text: { en: "Checks, finishing, Rahba-brand packaging.", ar: "المراقبة، التشطيب، تغليف بعلامة رحبة." } },
    ],
  },
  {
    slug: "hairdressing-hairstyling",
    category: "beauty",
    icon: "brush",
    title: { en: "Hairdressing & Hairstyling", ar: "الحلاقة وتصفيف الشعر" },
    short: {
      en: "Cuts, brushing, colouring and event styling with real practice.",
      ar: "القص، البروشينغ، الصباغة وتسريحات المناسبات مع تطبيق حقيقي.",
    },
    description: {
      en: "A practical hairdressing program covering hair care, cutting techniques, brushing, colouring and styling for weddings and events. You practise on models in a real salon setting.",
      ar: "برنامج تطبيقي في الحلاقة يشمل العناية بالشعر، تقنيات القص، البروشينغ، الصباغة وتسريحات الأعراس والمناسبات، مع التطبيق على نماذج في فضاء يشبه الصالون الحقيقي.",
    },
    duration: { en: "12 months", ar: "12 شهراً" },
    schedule: morningEvening,
    level: beginner,
    priceFrom: 250,
    offers: [beautyYearly],
    trainers: ["marwa"],
    learn: [
      { en: "Diagnose hair types and recommend care", ar: "تشخيص أنواع الشعر واقتراح العناية المناسبة" },
      { en: "Master basic and layered cuts", ar: "إتقان القصات الأساسية والمتدرجة" },
      { en: "Brushing, curls and smoothing", ar: "البروشينغ، التمويج والتمليس" },
      { en: "Colour safely", ar: "الصباغة بأمان" },
      { en: "Create bridal and event hairstyles", ar: "تسريحات العرائس والمناسبات" },
    ],
    forWho: [
      { en: "Women who want to work in a salon", ar: "الراغبات في العمل بالصالون" },
      { en: "Future home-based hairdressers", ar: "من يرغبن في العمل من البيت" },
    ],
    modules: [
      { title: { en: "Hair science & care", ar: "علم الشعر والعناية" }, text: { en: "Types, hygiene, treatments.", ar: "الأنواع، النظافة، العلاجات." } },
      { title: { en: "Cutting", ar: "القص" }, text: { en: "Tools, sections, classic cuts.", ar: "الأدوات، التقسيم، القصات الكلاسيكية." } },
      { title: { en: "Colour & styling", ar: "الصباغة والتصفيف" }, text: { en: "Colour, brushing, event looks.", ar: "الصباغة، البروشينغ، تسريحات المناسبات." } },
    ],
  },
  {
    slug: "beauty-professional-makeup",
    photo: "makeupClass",
    category: "beauty",
    icon: "sparkles",
    featured: true,
    title: { en: "Beauty & Professional Makeup", ar: "التجميل والمكياج الاحترافي" },
    short: {
      en: "Skin care, everyday and bridal makeup — build a portfolio you can sell.",
      ar: "العناية بالبشرة، مكياج يومي ومكياج العرائس، وبناء ملف أعمال.",
    },
    description: {
      en: "Learn professional makeup from skin preparation to bridal looks, plus basic facial care and hygiene. You leave with practical experience and photos of your work to start finding clients.",
      ar: "تعلمي المكياج الاحترافي من تحضير البشرة إلى مكياج العرائس، إضافة إلى أساسيات العناية بالوجه والنظافة. تخرجين بخبرة عملية وصور لأعمالك لبداية جلب الزبونات.",
    },
    duration: { en: "12 months", ar: "12 شهراً" },
    schedule: morningEvening,
    level: beginner,
    priceFrom: 250,
    offers: [beautyYearly],
    trainers: ["marwa"],
    learn: [
      { en: "Prepare and treat different skin types", ar: "تحضير ومعالجة أنواع البشرة المختلفة" },
      { en: "Natural, evening and bridal makeup", ar: "مكياج طبيعي، مسائي ومكياج العرائس" },
      { en: "Colour theory for every skin tone", ar: "نظرية الألوان لكل لون بشرة" },
      { en: "Hygiene and professional kit", ar: "النظافة وحقيبة العمل المهنية" },
      { en: "Photograph your work and find clients", ar: "تصوير أعمالك وإيجاد الزبونات" },
    ],
    forWho: [
      { en: "Women passionate about beauty", ar: "الشغوفات بعالم التجميل" },
      { en: "Anyone wanting a quick path to income", ar: "من تبحث عن طريق سريع للدخل" },
    ],
    modules: [
      { title: { en: "Skin & hygiene", ar: "البشرة والنظافة" }, text: { en: "Skin types, prep, tools.", ar: "أنواع البشرة، التحضير، الأدوات." } },
      { title: { en: "Makeup techniques", ar: "تقنيات المكياج" }, text: { en: "Base, eyes, contour, lips.", ar: "الأساس، العيون، الكونتور، الشفاه." } },
      { title: { en: "Bridal & events", ar: "العرائس والمناسبات" }, text: { en: "Long-wear looks, photos, portfolio.", ar: "مكياج يدوم، التصوير، ملف الأعمال." } },
    ],
  },
  {
    slug: "bridal-hair-styling",
    photo: "bridalStyling",
    category: "beauty",
    icon: "sparkles",
    title: { en: "Bridal Hairstyling (Mchitat)", ar: "المشيطات وتزيين العرائس" },
    short: {
      en: "One intensive month of bridal hairstyling, with the chedda and amira fitting offered.",
      ar: "شهر تطبيقي مكثف في المشيطات وتسريحات العرائس، مع تركيب الشدة والأميرة هدية.",
    },
    description: {
      en: "A one-month practical course in bridal hairstyling (mchitat) and bride preparation. The fitting of the traditional chedda and amira headpieces is included as a gift. You finish with a training certificate and hands-on practice to start working.",
      ar: "تكوين تطبيقي لمدة شهر في المشيطات وتسريحات العرائس، مع تركيب الشدة والأميرة هدية. تحصلين في النهاية على شهادة تكوين وتطبيق عملي للاستعداد لدخول مجال العمل.",
    },
    duration: { en: "1 month", ar: "شهر واحد" },
    schedule: morningEvening,
    level: beginner,
    priceFrom: 1499,
    priceUnit: "total",
    offers: [
      { name: { en: "One specialty", ar: "تخصص واحد" }, price: { en: "1,499 MAD", ar: "1,499 درهم" } },
      { name: { en: "Two specialties", ar: "تخصصان" }, price: { en: "2,799 MAD", ar: "2,799 درهم" } },
    ],
    trainers: ["marwa"],
    learn: [
      { en: "Bridal hairstyles (mchitat)", ar: "المشيطات وتسريحات العرائس" },
      { en: "Fitting the chedda and amira headpieces", ar: "تركيب الشدة والأميرة" },
      { en: "Preparing a bride for her big day", ar: "تزيين العروس وتحضيرها ليوم العرس" },
    ],
    forWho: [
      { en: "Women who want to work with brides quickly", ar: "الراغبات في العمل مع العرائس بسرعة" },
      { en: "Hairdressers adding a specialty", ar: "الحلاقات الراغبات في إضافة تخصص" },
    ],
    modules: [
      { title: { en: "Mchitat", ar: "المشيطات" }, text: { en: "Bridal hairstyles step by step.", ar: "تسريحات العرائس خطوة بخطوة." } },
      { title: { en: "Chedda & amira", ar: "الشدة والأميرة" }, text: { en: "Fitting traditional headpieces.", ar: "تركيب الحلي التقليدية للعروس." } },
      { title: { en: "Practice & certificate", ar: "التطبيق والشهادة" }, text: { en: "Real practice, then your certificate.", ar: "تطبيق عملي، ثم شهادة التكوين." } },
    ],
  },
  {
    slug: "intensive-programs",
    photo: "sewingMachine",
    category: "fashion",
    icon: "scissors",
    title: { en: "Intensive Programs (6 months)", ar: "التكوينات المهنية المكثفة (6 أشهر)" },
    short: {
      en: "Double the training hours, a focus on practice, a certificate and project support.",
      ar: "ساعات تدريب مضاعفة، تركيز على التطبيق، شهادة ومواكبة المشاريع.",
    },
    description: {
      en: "Six-month programs with double the training hours, focused on hands-on practice and professional readiness, with a certificate and support to launch your own project.",
      ar: "برامج تكوينية لمدة 6 أشهر بساعات تدريب مضاعفة، مع التركيز على الجانب التطبيقي والتأهيل المهني، إضافة إلى الشهادة ومواكبة المشاريع.",
    },
    duration: { en: "6 months", ar: "6 أشهر" },
    schedule: morningEvening,
    level: { en: "No experience needed", ar: "لا يشترط أي مستوى" },
    priceFrom: 500,
    offers: [
      {
        name: { en: "Offer 1: Sewing, pattern cutting & hairdressing", ar: "العرض الأول: الخياطة والفصالة والحلاقة" },
        price: { en: "500 MAD / month", ar: "500 درهم / شهر" },
        note: { en: "3,000 MAD in total", ar: "المجموع: 3,000 درهم" },
      },
      {
        name: {
          en: "Offer 2: Modern & traditional sewing, pattern making & fashion design",
          ar: "العرض الثاني: الخياطة العصرية والبلدية والموديليزم وتصميم الأزياء",
        },
        price: { en: "600 MAD / month", ar: "600 درهم / شهر" },
        note: {
          en: "3,600 MAD in total — 3,000 MAD when paid in full (600 MAD off), payable in 2 instalments",
          ar: "المجموع: 3,600 درهم — 3,000 درهم عند الأداء الكلي (تخفيض 600 درهم)، مع إمكانية الأداء على مرتين",
        },
      },
    ],
    trainers: ["kawtar", "marwa"],
    learn: [
      { en: "Twice the practice hours of a standard program", ar: "ضعف ساعات التطبيق مقارنة بالتكوين العادي" },
      { en: "Professional skills ready for work", ar: "مهارات مهنية جاهزة لسوق الشغل" },
      { en: "Support to launch your own project", ar: "مواكبة لإطلاق مشروعك الخاص" },
    ],
    forWho: [
      { en: "Women who want a profession fast", ar: "النساء الراغبات في حرفة بسرعة" },
      { en: "Future workshop or salon owners", ar: "صاحبات ورشة أو صالون في المستقبل" },
    ],
    modules: [
      { title: { en: "Foundations", ar: "الأساسيات" }, text: { en: "Tools, techniques, safety.", ar: "الأدوات، التقنيات، السلامة." } },
      { title: { en: "Intensive practice", ar: "تطبيق مكثف" }, text: { en: "Real pieces every week.", ar: "إنجاز قطع حقيقية كل أسبوع." } },
      { title: { en: "Certificate & project", ar: "الشهادة والمشروع" }, text: { en: "Certificate and project coaching.", ar: "الشهادة ومواكبة المشروع." } },
    ],
  },
  {
    slug: "embroidery-handicrafts",
    photo: "embroidery",
    category: "fashion",
    icon: "flower",
    title: { en: "Embroidery & Handicrafts", ar: "التطريز والصناعات اليدوية" },
    short: {
      en: "Traditional and modern embroidery, finishing touches that make a piece unique.",
      ar: "التطريز التقليدي والعصري، لمسات تجعل كل قطعة فريدة.",
    },
    description: {
      en: "Discover hand and machine embroidery inspired by Moroccan heritage, and apply it to garments, home textiles and gifts that can be sold through Rahba.",
      ar: "اكتشفي التطريز اليدوي والآلي المستوحى من التراث المغربي، وطبّقيه على الملابس ومفروشات البيت والهدايا التي يمكن بيعها عبر رحبة.",
    },
    duration: { en: "3 months", ar: "3 أشهر" },
    schedule: morningEvening,
    level: { en: "All levels", ar: "جميع المستويات" },
    priceFrom: null,
    learn: [
      { en: "Core hand-embroidery stitches", ar: "غرز التطريز اليدوي الأساسية" },
      { en: "Traditional Moroccan motifs", ar: "الزخارف المغربية التقليدية" },
      { en: "Embellish garments and home textiles", ar: "تزيين الملابس ومفروشات البيت" },
    ],
    forWho: [{ en: "Women who love detail and handmade work", ar: "المحبات للتفاصيل والعمل اليدوي" }],
    modules: [
      { title: { en: "Stitches", ar: "الغرز" }, text: { en: "Basic and decorative stitches.", ar: "الغرز الأساسية والزخرفية." } },
      { title: { en: "Motifs", ar: "الزخارف" }, text: { en: "Heritage patterns, composition.", ar: "زخارف تراثية وتركيبها." } },
      { title: { en: "Products", ar: "المنتجات" }, text: { en: "Finished pieces ready to sell.", ar: "قطع جاهزة للبيع." } },
    ],
  },
  {
    slug: "accessories-bag-making",
    photo: "bagAccessories",
    category: "fashion",
    icon: "bag",
    title: { en: "Accessories & Bag Making", ar: "صناعة الإكسسوارات والحقائب" },
    short: {
      en: "Make bags, pouches and accessories — perfect products for small sales.",
      ar: "اصنعي حقائب وأكياساً وإكسسوارات، منتجات مثالية للبيع.",
    },
    description: {
      en: "A short, creative program to design and make bags, pouches and fashion accessories, with tips on packaging and selling your products online.",
      ar: "برنامج قصير وإبداعي لتصميم وصناعة الحقائب والأكياس والإكسسوارات، مع نصائح في التغليف وبيع منتجاتك عبر الإنترنت.",
    },
    duration: { en: "2 – 3 months", ar: "شهران إلى 3 أشهر" },
    schedule: morningEvening,
    level: { en: "Basic sewing helps", ar: "أساسيات الخياطة مفيدة" },
    priceFrom: null,
    learn: [
      { en: "Design simple bag patterns", ar: "تصميم باترونات حقائب بسيطة" },
      { en: "Work with lining, zips and straps", ar: "العمل بالبطانة والسحابات والأحزمة" },
      { en: "Package and price handmade products", ar: "تغليف وتسعير المنتجات اليدوية" },
    ],
    forWho: [{ en: "Makers who want sellable products fast", ar: "من تريد منتجات قابلة للبيع بسرعة" }],
    modules: [
      { title: { en: "Pouches & totes", ar: "الأكياس والحقائب البسيطة" }, text: { en: "First products in week one.", ar: "أول منتج في الأسبوع الأول." } },
      { title: { en: "Structured bags", ar: "الحقائب المهيكلة" }, text: { en: "Lining, hardware, finishing.", ar: "البطانة، الإكسسوارات، التشطيب." } },
      { title: { en: "Selling", ar: "البيع" }, text: { en: "Photos, packaging, pricing.", ar: "التصوير، التغليف، التسعير." } },
    ],
  },
  {
    slug: "language-academy",
    photo: "languagesWorld",
    category: "languages",
    icon: "languages",
    featured: true,
    title: { en: "Language Academy — English, French, Spanish", ar: "مدرسة اللغات — الإنجليزية، الفرنسية، الإسبانية" },
    short: {
      en: "Speak with confidence for work, travel and daily life. Small groups or private lessons.",
      ar: "تحدثي بثقة في العمل والسفر والحياة اليومية. مجموعات صغيرة أو حصص فردية.",
    },
    description: {
      en: "Conversation-first language courses in English, French and Spanish, from beginner to advanced. Options include professional/business language, pronunciation and interview preparation.",
      ar: "دروس لغات تركز على المحادثة بالإنجليزية والفرنسية والإسبانية، من المستوى المبتدئ إلى المتقدم، مع خيارات اللغة المهنية والتجارية، النطق والتحضير للمقابلات.",
    },
    duration: { en: "3-month levels", ar: "مستويات من 3 أشهر" },
    schedule: { en: "Afternoon & evening, weekends", ar: "بعد الزوال والمساء، وعطلة نهاية الأسبوع" },
    level: { en: "All levels — placement test", ar: "جميع المستويات — اختبار تحديد المستوى" },
    priceFrom: 250,
    offers: [
      { name: { en: "Monthly payment", ar: "الأداء الشهري" }, price: { en: "250 MAD / month", ar: "250 درهم / شهر" } },
      {
        name: { en: "6-month offer", ar: "عرض 6 أشهر" },
        price: { en: "200 MAD / month", ar: "200 درهم / شهر" },
        note: { en: "When the 6 months are paid in advance", ar: "عند الأداء الكلي المسبق" },
      },
    ],
    learn: [
      { en: "Hold everyday conversations", ar: "إجراء محادثات يومية" },
      { en: "Improve pronunciation and listening", ar: "تحسين النطق والاستماع" },
      { en: "Write simple professional messages", ar: "كتابة رسائل مهنية بسيطة" },
      { en: "Prepare for job interviews", ar: "التحضير لمقابلات العمل" },
    ],
    forWho: [
      { en: "Students and job seekers", ar: "الطالبات والباحثات عن عمل" },
      { en: "Professionals working with tourists or companies in Tangier", ar: "المهنيات العاملات مع السياح أو الشركات بطنجة" },
    ],
    modules: [
      { title: { en: "Levels A1 → B2", ar: "المستويات A1 ← B2" }, text: { en: "Structured progression every 3 months.", ar: "تقدّم منظم كل 3 أشهر." } },
      { title: { en: "Conversation clubs", ar: "نوادي المحادثة" }, text: { en: "Practice speaking every week.", ar: "ممارسة الحديث كل أسبوع." } },
      { title: { en: "Professional track", ar: "المسار المهني" }, text: { en: "Business vocabulary, interviews.", ar: "مفردات العمل، المقابلات." } },
    ],
  },
  {
    slug: "academic-support",
    photo: "academicClass",
    category: "academic",
    icon: "book",
    title: { en: "Academic Support & Exam Prep", ar: "الدعم المدرسي والتحضير للامتحانات" },
    short: {
      en: "Maths, sciences and languages for all school levels, in small groups.",
      ar: "الرياضيات والعلوم واللغات لجميع المستويات، في مجموعات صغيرة.",
    },
    description: {
      en: "Tutoring for primary, middle and high school students: maths, sciences and languages, plus focused exam preparation. Individual or small group sessions.",
      ar: "دروس دعم لتلاميذ الابتدائي والإعدادي والثانوي في الرياضيات والعلوم واللغات، مع تحضير مركّز للامتحانات، بحصص فردية أو جماعية.",
    },
    duration: { en: "Monthly, all school year", ar: "شهرياً طوال السنة الدراسية" },
    schedule: { en: "After school & weekends", ar: "بعد المدرسة وعطلة نهاية الأسبوع" },
    level: { en: "Primary to Baccalaureate", ar: "من الابتدائي إلى الباكالوريا" },
    priceFrom: 200,
    offers: [
      { name: { en: "All school levels", ar: "جميع المستويات" }, price: { en: "300 MAD / month", ar: "300 درهم / شهر" } },
      { name: { en: "1st & 2nd year of primary", ar: "المستوى الأول والثاني ابتدائي" }, price: { en: "200 MAD / month", ar: "200 درهم / شهر" } },
      {
        name: { en: "Learning difficulties support", ar: "مواكبة صعوبات التعلم" },
        price: { en: "100 MAD / session", ar: "100 درهم للحصة" },
        note: { en: "Individual sessions for reading, writing and core skills", ar: "حصص فردية لتقوية القراءة والكتابة والمهارات الأساسية" },
      },
    ],
    learn: [
      { en: "Close gaps in core subjects", ar: "سد الثغرات في المواد الأساسية" },
      { en: "Build study methods and confidence", ar: "بناء منهجية الدراسة والثقة" },
      { en: "Train on past exam papers", ar: "التدرب على امتحانات سابقة" },
    ],
    forWho: [{ en: "Children of Rahba families and the neighbourhood", ar: "أبناء أسر رحبة والحي" }],
    modules: [
      { title: { en: "Diagnosis", ar: "التشخيص" }, text: { en: "Level check and plan.", ar: "تحديد المستوى ووضع خطة." } },
      { title: { en: "Weekly sessions", ar: "حصص أسبوعية" }, text: { en: "Subject tutoring in small groups.", ar: "دعم في المواد بمجموعات صغيرة." } },
      { title: { en: "Exam sprint", ar: "التحضير للامتحان" }, text: { en: "Mock exams before national tests.", ar: "امتحانات تجريبية قبل الامتحانات الوطنية." } },
    ],
  },
  {
    slug: "bac-libre-2027",
    photo: "bacExam",
    category: "academic",
    icon: "book",
    title: { en: "Independent Baccalaureate Prep 2027", ar: "التحضير للباك الحر 2027" },
    short: {
      en: "Revision and follow-up in science or literary subjects, following the official program.",
      ar: "دروس مراجعة ومواكبة للمواد العلمية أو الأدبية وفق البرنامج الدراسي.",
    },
    description: {
      en: "Revision classes and follow-up for candidates sitting the 2027 independent baccalaureate (bac libre), in science or literary subjects, following the official school program.",
      ar: "دروس مراجعة ومواكبة للمترشحين لامتحان الباكالوريا الحرة 2027، في المواد العلمية أو الأدبية وفق البرنامج الدراسي.",
    },
    duration: { en: "Monthly, until the 2027 exam", ar: "شهرياً إلى غاية امتحان 2027" },
    schedule: { en: "Afternoon & evening, weekends", ar: "بعد الزوال والمساء، وعطلة نهاية الأسبوع" },
    level: { en: "Bac libre candidates", ar: "المترشحون للباك الحر" },
    priceFrom: 300,
    offers: [
      { name: { en: "One subject", ar: "مادة واحدة" }, price: { en: "300 MAD / month", ar: "300 درهم / شهر" } },
      { name: { en: "Three subjects", ar: "ثلاث مواد" }, price: { en: "600 MAD / month", ar: "600 درهم / شهر" } },
    ],
    learn: [
      { en: "Review the official program subject by subject", ar: "مراجعة البرنامج الدراسي مادةً بمادة" },
      { en: "Practise on past exam papers", ar: "التدرب على امتحانات سابقة" },
      { en: "Organise your revision until exam day", ar: "تنظيم المراجعة إلى يوم الامتحان" },
    ],
    forWho: [{ en: "Adults and young people sitting the bac libre", ar: "الشباب والكبار المترشحون للباك الحر" }],
    modules: [
      { title: { en: "Placement", ar: "تحديد المستوى" }, text: { en: "Choose your subjects and plan.", ar: "اختيار المواد ووضع خطة." } },
      { title: { en: "Weekly lessons", ar: "دروس أسبوعية" }, text: { en: "Science or literary subjects.", ar: "المواد العلمية أو الأدبية." } },
      { title: { en: "Exam training", ar: "التدرب على الامتحان" }, text: { en: "Mock exams before the national test.", ar: "امتحانات تجريبية قبل الامتحان الوطني." } },
    ],
  },
  {
    slug: "law-university-support",
    photo: "lawScales",
    category: "academic",
    icon: "book",
    title: { en: "University Support — Law", ar: "الدعم الجامعي – تخصص القانون" },
    short: {
      en: "Help for law students to understand courses, master the method and prepare exams.",
      ar: "دعم ومواكبة لطلبة القانون في استيعاب المواد والمنهجية والتحضير للامتحانات.",
    },
    description: {
      en: "Support classes for law students: understanding the legal subjects, mastering the legal method and preparing for university exams.",
      ar: "دروس دعم ومواكبة لطلبة القانون في استيعاب المواد القانونية والمنهجية والتحضير للامتحانات.",
    },
    duration: { en: "Monthly, all university year", ar: "شهرياً طوال السنة الجامعية" },
    schedule: { en: "Afternoon & evening, weekends", ar: "بعد الزوال والمساء، وعطلة نهاية الأسبوع" },
    level: { en: "Law students", ar: "طلبة القانون" },
    priceFrom: 300,
    learn: [
      { en: "Understand the core legal subjects", ar: "استيعاب المواد القانونية الأساسية" },
      { en: "Master the legal method (case analysis, dissertation)", ar: "إتقان المنهجية القانونية (التعليق، التحليل)" },
      { en: "Prepare for university exams", ar: "التحضير للامتحانات الجامعية" },
    ],
    forWho: [{ en: "Law students at every year", ar: "طلبة القانون في جميع السنوات" }],
    modules: [
      { title: { en: "Courses", ar: "المواد" }, text: { en: "Clear explanations of each subject.", ar: "شرح واضح لكل مادة." } },
      { title: { en: "Method", ar: "المنهجية" }, text: { en: "Answering legal questions step by step.", ar: "الإجابة عن الأسئلة القانونية خطوة بخطوة." } },
      { title: { en: "Exams", ar: "الامتحانات" }, text: { en: "Revision and practice tests.", ar: "المراجعة والتمارين التطبيقية." } },
    ],
  },
  {
    slug: "personal-digital-skills",
    photo: "workshopTalk",
    category: "development",
    icon: "laptop",
    title: { en: "Personal & Digital Skills", ar: "التطوير الشخصي والمهارات الرقمية" },
    short: {
      en: "Communication, public speaking, computer basics, CV and interview prep.",
      ar: "التواصل، التحدث أمام الجمهور، الإعلاميات، السيرة الذاتية والمقابلات.",
    },
    description: {
      en: "Short workshops that build confidence and employability: communication, public speaking, computer and smartphone skills, writing a CV and preparing for job interviews.",
      ar: "ورشات قصيرة لتعزيز الثقة وقابلية التشغيل: التواصل، التحدث أمام الجمهور، الإعلاميات والهاتف الذكي، كتابة السيرة الذاتية والتحضير لمقابلات العمل.",
    },
    duration: { en: "4 – 8 week workshops", ar: "ورشات من 4 إلى 8 أسابيع" },
    schedule: morningEvening,
    level: { en: "All levels", ar: "جميع المستويات" },
    priceFrom: null,
    learn: [
      { en: "Speak in front of a group with confidence", ar: "التحدث أمام مجموعة بثقة" },
      { en: "Use a computer, email and online tools", ar: "استعمال الحاسوب والبريد والأدوات الرقمية" },
      { en: "Write a strong CV and ace an interview", ar: "كتابة سيرة ذاتية قوية والنجاح في المقابلة" },
    ],
    forWho: [{ en: "Women returning to work or seeking a first job", ar: "العائدات إلى العمل أو الباحثات عن أول وظيفة" }],
    modules: [
      { title: { en: "Confidence & communication", ar: "الثقة والتواصل" }, text: { en: "Voice, posture, listening.", ar: "الصوت، الوقفة، الإنصات." } },
      { title: { en: "Digital basics", ar: "الأساسيات الرقمية" }, text: { en: "Computer, email, Canva, WhatsApp Business.", ar: "الحاسوب، البريد، كانفا، واتساب بيزنس." } },
      { title: { en: "Job ready", ar: "جاهزة للعمل" }, text: { en: "CV, interview simulations.", ar: "السيرة الذاتية، محاكاة المقابلات." } },
    ],
  },
  {
    slug: "entrepreneurship-coaching",
    photo: "teamMeeting",
    category: "development",
    icon: "briefcase",
    featured: true,
    title: { en: "Entrepreneurship & Business Coaching", ar: "ريادة الأعمال ومواكبة المشاريع" },
    short: {
      en: "Turn your skill into a small business: plan, brand, social media, first sales.",
      ar: "حوّلي مهارتك إلى مشروع صغير: خطة، علامة، وسائل التواصل، أولى المبيعات.",
    },
    description: {
      en: "A guided program for women who want to launch an income-generating activity: shaping the idea, a simple business plan, branding, Instagram & WhatsApp marketing, pricing and customer service — with one-to-one follow-up.",
      ar: "برنامج مواكبة للنساء الراغبات في إطلاق نشاط مدر للدخل: بلورة الفكرة، خطة عمل مبسطة، العلامة التجارية، التسويق عبر إنستغرام وواتساب، التسعير وخدمة الزبناء، مع متابعة فردية.",
    },
    duration: { en: "3 months", ar: "3 أشهر" },
    schedule: { en: "Weekly workshop + 1:1 sessions", ar: "ورشة أسبوعية + جلسات فردية" },
    level: { en: "You have a skill or an idea", ar: "لديك مهارة أو فكرة" },
    priceFrom: 499,
    offers: [
      {
        name: { en: "RHABA Business Support", ar: "RHABA BUSINESS SUPPORT" },
        price: { en: "499 MAD / month", ar: "499 درهماً / شهر" },
        note: { en: "3 months — 1,497 MAD in total", ar: "المدة 3 أشهر — المجموع 1,497 درهماً" },
      },
    ],
    trainers: ["sara", "bouthaina"],
    learn: [
      { en: "Validate your idea with real customers", ar: "اختبار فكرتك مع زبناء حقيقيين" },
      { en: "Write a one-page business plan", ar: "كتابة خطة عمل من صفحة واحدة" },
      { en: "Build a simple brand and Instagram page", ar: "بناء علامة بسيطة وصفحة إنستغرام" },
      { en: "Set prices and manage your first orders", ar: "تحديد الأسعار وتدبير أولى الطلبيات" },
    ],
    forWho: [
      { en: "Rahba graduates ready to launch", ar: "خريجات رحبة المستعدات للانطلاق" },
      { en: "Women with a product or service idea", ar: "النساء صاحبات فكرة منتج أو خدمة" },
    ],
    modules: [
      { title: { en: "Idea & customer", ar: "الفكرة والزبون" }, text: { en: "Who buys, why, at what price.", ar: "من يشتري، لماذا، وبأي ثمن." } },
      { title: { en: "Brand & marketing", ar: "العلامة والتسويق" }, text: { en: "Name, visuals, social media.", ar: "الاسم، الهوية البصرية، وسائل التواصل." } },
      { title: { en: "Sales & growth", ar: "المبيعات والنمو" }, text: { en: "Selling, service, reinvesting.", ar: "البيع، الخدمة، إعادة الاستثمار." } },
    ],
  },
];

export const getTraining = (slug: string) => trainings.find((t) => t.slug === slug);
