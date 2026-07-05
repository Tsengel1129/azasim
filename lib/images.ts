// Central registry of downloaded brand photos (public/images/).
// All subjects visually verified. Use with <BrandImage {...IMAGES.key} />.

export const IMAGES = {
  heroTeam: {
    src: "/images/hero-team.jpg",
    alt: "Оффис дахь мэргэжилтнүүд хамтран ажиллаж байна",
  },
  bentoStudents: {
    src: "/images/bento-students.jpg",
    alt: "Их сургуулийн оюутнууд лекцийн танхимд",
  },
  bentoAccountant: {
    src: "/images/bento-accountant.jpg",
    alt: "Нягтлан бодогч ажлын ширээндээ ажиллаж байна",
  },
  bentoFinance: {
    src: "/images/bento-finance.jpg",
    alt: "Санхүүгийн мэргэжилтэн эмэгтэй хотын төвд",
  },
  bentoOwner: {
    src: "/images/bento-owner.jpg",
    alt: "Кафены эзэн лангуундаа инээмсэглэж байна",
  },
  bentoCycle: {
    src: "/images/bento-cycle.jpg",
    alt: "Сарын төлөвлөгөөний хуанли ба кофе",
  },
  cycleCenter: {
    src: "/images/cycle-center.jpg",
    alt: "Нягтлан бодогч сарын хаалтын ажил хийж байна",
  },
  trainingBand: {
    src: "/images/training-band.jpg",
    alt: "Кейс хэлэлцүүлэг — хамтран суралцаж буй мэргэжилтнүүд",
  },
  ctaBand: {
    src: "/images/cta-team.jpg",
    alt: "Монголын үзэсгэлэнт барилга, уулс",
  },
  loginPanel: {
    src: "/images/login-panel.jpg",
    alt: "Мэргэжилтэн зөөврийн компьютерээр ажиллаж байна",
  },
  face1: {
    src: "/images/face-1.jpg",
    alt: "Мэргэжилтний хөрөг",
  },
  face2: {
    src: "/images/face-2.jpg",
    alt: "Мэргэжилтэн эмэгтэйн хөрөг",
  },
  face3: {
    src: "/images/face-3.jpg",
    alt: "Мэргэжилтэн залуугийн хөрөг",
  },
  dashboardBanner: {
    src: "/images/dashboard-banner.jpg",
    alt: "Багийн ажил — оффис дахь мэргэжилтнүүд",
  },
  courseDesk1: {
    src: "/images/course-desk-1.jpg",
    alt: "Тооны машин, баримт бүхий ажлын ширээ",
  },
  courseDesk2: {
    src: "/images/course-desk-2.jpg",
    alt: "Санхүүгийн график бүхий зөөврийн компьютер",
  },
} as const;

export type ImageKey = keyof typeof IMAGES;
