// Central mock data for the AZA Sim UI-only MVP.
// Everything in the app reads from here — no backend, no API.

export const mockUser = {
  name: "Б. Болормаа",
  firstName: "Болормаа",
  initials: "ББ",
  plan: "Professional",
  email: "bolormaa@example.mn",
  progress: 45,
};

export type KpiKey =
  | "simulation"
  | "ifrs"
  | "taxAccuracy"
  | "reportingAccuracy"
  | "erpSkills"
  | "jobReadiness";

export const kpis: {
  key: KpiKey;
  label: string;
  value: number;
  suffix: "" | "%";
}[] = [
  { key: "simulation", label: "Simulation Score", value: 78, suffix: "" },
  { key: "ifrs", label: "IFRS Score", value: 82, suffix: "" },
  { key: "taxAccuracy", label: "Tax Accuracy", value: 74, suffix: "%" },
  {
    key: "reportingAccuracy",
    label: "Reporting Accuracy",
    value: 80,
    suffix: "%",
  },
  { key: "erpSkills", label: "ERP Skills Score", value: 65, suffix: "" },
  { key: "jobReadiness", label: "Job Readiness", value: 71, suffix: "%" },
];

export type Account = {
  code: string;
  name: string;
  category: "Хөрөнгө" | "Өр төлбөр" | "Өмч" | "Орлого" | "Зардал";
  balance: number;
};

export const chartOfAccounts: Account[] = [
  { code: "1101", name: "Касс дахь бэлэн мөнгө", category: "Хөрөнгө", balance: 2_450_000 },
  { code: "1102", name: "Банкин дахь харилцах данс", category: "Хөрөнгө", balance: 18_320_000 },
  { code: "1201", name: "Дансны авлага", category: "Хөрөнгө", balance: 7_150_000 },
  { code: "1401", name: "Бараа материал", category: "Хөрөнгө", balance: 12_800_000 },
  { code: "1601", name: "Үндсэн хөрөнгө", category: "Хөрөнгө", balance: 45_000_000 },
  { code: "2101", name: "Дансны өглөг", category: "Өр төлбөр", balance: 6_420_000 },
  { code: "2301", name: "НӨАТ-ын өглөг", category: "Өр төлбөр", balance: 1_250_000 },
  { code: "3101", name: "Эзэмшигчийн өмч", category: "Өмч", balance: 60_000_000 },
  { code: "5101", name: "Борлуулалтын орлого", category: "Орлого", balance: 28_600_000 },
  { code: "6101", name: "Борлуулсан бүтээгдэхүүний өртөг", category: "Зардал", balance: 16_400_000 },
  { code: "6201", name: "Цалингийн зардал", category: "Зардал", balance: 5_200_000 },
];

export type JournalEntry = {
  id: string;
  date: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
};

export const journalEntries: JournalEntry[] = [
  {
    id: "JE-2026-041",
    date: "2026-06-28",
    description: "Бараа борлуулсан орлого",
    debitAccount: "1102 Банкин дахь харилцах данс",
    creditAccount: "5101 Борлуулалтын орлого",
    amount: 4_950_000,
  },
  {
    id: "JE-2026-040",
    date: "2026-06-25",
    description: "НӨАТ-тэй бараа худалдан авалт",
    debitAccount: "1401 Бараа материал",
    creditAccount: "2101 Дансны өглөг",
    amount: 5_500_000,
  },
  {
    id: "JE-2026-039",
    date: "2026-06-20",
    description: "6-р сарын цалин олголт",
    debitAccount: "6201 Цалингийн зардал",
    creditAccount: "1102 Банкин дахь харилцах данс",
    amount: 2_600_000,
  },
  {
    id: "JE-2026-038",
    date: "2026-06-15",
    description: "Дансны авлага төлөгдөв",
    debitAccount: "1102 Банкин дахь харилцах данс",
    creditAccount: "1201 Дансны авлага",
    amount: 1_800_000,
  },
  {
    id: "JE-2026-037",
    date: "2026-06-10",
    description: "НӨАТ-ын өглөг төлөв",
    debitAccount: "2301 НӨАТ-ын өглөг",
    creditAccount: "1102 Банкин дахь харилцах данс",
    amount: 950_000,
  },
  {
    id: "JE-2026-036",
    date: "2026-06-05",
    description: "Түрээсийн зардал бүртгэв",
    debitAccount: "6301 Түрээсийн зардал",
    creditAccount: "1101 Касс дахь бэлэн мөнгө",
    amount: 1_200_000,
  },
];

export type Course = {
  id: string;
  title: string;
  lessons: number;
  progress: number;
  duration: string;
};

export const courses: Course[] = [
  {
    id: "ifrs-basics",
    title: "СТОУС-ын хэрэглээ",
    lessons: 24,
    progress: 68,
    duration: "12 цаг",
  },
  {
    id: "tax-1",
    title: "Татварын бүртгэл I",
    lessons: 18,
    progress: 100,
    duration: "9 цаг",
  },
  {
    id: "tax-2",
    title: "Татварын бүртгэл II",
    lessons: 20,
    progress: 45,
    duration: "10 цаг",
  },
  {
    id: "audit",
    title: "Аудит ба дотоод хяналт",
    lessons: 16,
    progress: 12,
    duration: "8 цаг",
  },
];

export type Notification = {
  id: string;
  title: string;
  time: string;
  unread: boolean;
};

export const notifications: Notification[] = [
  {
    id: "n1",
    title: "ААНОАТ-ын кейс: 7-р сарын тайлангийн хугацаа дөхөж байна",
    time: "2 цагийн өмнө",
    unread: true,
  },
  {
    id: "n2",
    title: "Таны Simulation Score 78 боллоо — сайн байна! 🎉",
    time: "Өчигдөр",
    unread: true,
  },
  {
    id: "n3",
    title: "Татварын бүртгэл II хичээлийн шинэ бүлэг нэмэгдлээ",
    time: "3 өдрийн өмнө",
    unread: false,
  },
];

export type JobOffer = {
  id: string;
  company: string;
  position: string;
  location: string;
  salary: string;
  match: number;
};

export const jobOffers: JobOffer[] = [
  {
    id: "j1",
    company: "Гранд Аудит ХХК",
    position: "Туслах нягтлан бодогч",
    location: "Улаанбаатар",
    salary: "1.8 – 2.4 сая ₮",
    match: 86,
  },
  {
    id: "j2",
    company: "Мон Тэкс Консалтинг ХХК",
    position: "Татварын зөвлөхийн туслах",
    location: "Улаанбаатар",
    salary: "2.0 – 2.8 сая ₮",
    match: 79,
  },
  {
    id: "j3",
    company: "Номин Холдинг ХХК",
    position: "Нягтлан бодогч",
    location: "Улаанбаатар",
    salary: "2.2 – 3.0 сая ₮",
    match: 72,
  },
];

export const recentActivity = [
  {
    id: "a1",
    text: "Ерөнхий журналд 3 бичилт хийлээ",
    module: "My ERP",
    time: "Өнөөдөр, 10:24",
  },
  {
    id: "a2",
    text: "«СТОУС-ын хэрэглээ» хичээлийн 4-р бүлгийг үзэж дуусгалаа",
    module: "My Learning",
    time: "Өчигдөр, 21:15",
  },
  {
    id: "a3",
    text: "НӨАТ тооцооллын хүснэгтэд өөрчлөлт хийлээ",
    module: "Financial Workbook",
    time: "Өчигдөр, 18:40",
  },
  {
    id: "a4",
    text: "6-р сарын симуляцийн кейс эхлүүллээ",
    module: "My Simulation",
    time: "07-02, 14:05",
  },
];

// 12-month simulation cycle: months 1–5 done, month 6 active.
export type SimMonth = {
  month: number;
  label: string;
  topic: string;
  status: "done" | "active" | "locked";
  score?: number;
};

export const simulationMonths: SimMonth[] = [
  { month: 1, label: "1-р сар", topic: "Компани байгуулах, нээлтийн баланс", status: "done", score: 92 },
  { month: 2, label: "2-р сар", topic: "Худалдан авалт, НӨАТ-ын бүртгэл", status: "done", score: 85 },
  { month: 3, label: "3-р сар", topic: "Борлуулалт, авлагын бүртгэл", status: "done", score: 81 },
  { month: 4, label: "4-р сар", topic: "Цалин, НДШ, ХХОАТ тооцоолол", status: "done", score: 77 },
  { month: 5, label: "5-р сар", topic: "Үндсэн хөрөнгө, элэгдэл", status: "done", score: 88 },
  { month: 6, label: "6-р сар", topic: "Худалдан авалтын бичилт, сарын хаалт", status: "active" },
  { month: 7, label: "7-р сар", topic: "ААНОАТ-ын тайлан бэлтгэх", status: "locked" },
  { month: 8, label: "8-р сар", topic: "Хойшлогдсон татварын тооцоолол", status: "locked" },
  { month: 9, label: "9-р сар", topic: "Санхүүгийн тайлан гаргах", status: "locked" },
  { month: 10, label: "10-р сар", topic: "Аудитын залруулга", status: "locked" },
  { month: 11, label: "11-р сар", topic: "Жилийн эцсийн хаалт", status: "locked" },
  { month: 12, label: "12-р сар", topic: "Жилийн тайлан, дүгнэлт", status: "locked" },
];

// Trial balance rows for /reports (Гүйлгээ баланс)
export type TrialBalanceRow = {
  code: string;
  name: string;
  debit: number;
  credit: number;
};

export const trialBalance: TrialBalanceRow[] = [
  { code: "1101", name: "Касс дахь бэлэн мөнгө", debit: 2_450_000, credit: 0 },
  { code: "1102", name: "Банкин дахь харилцах данс", debit: 18_320_000, credit: 0 },
  { code: "1201", name: "Дансны авлага", debit: 7_150_000, credit: 0 },
  { code: "1401", name: "Бараа материал", debit: 12_800_000, credit: 0 },
  { code: "1601", name: "Үндсэн хөрөнгө", debit: 45_000_000, credit: 0 },
  { code: "2101", name: "Дансны өглөг", debit: 0, credit: 6_420_000 },
  { code: "2301", name: "НӨАТ-ын өглөг", debit: 0, credit: 1_250_000 },
  { code: "3101", name: "Эзэмшигчийн өмч", debit: 0, credit: 60_000_000 },
  { code: "5101", name: "Борлуулалтын орлого", debit: 0, credit: 28_600_000 },
  { code: "6101", name: "Борлуулсан бүтээгдэхүүний өртөг", debit: 16_400_000, credit: 0 },
  { code: "6201", name: "Цалингийн зардал", debit: 5_200_000, credit: 0 },
  { code: "6301", name: "Түрээсийн зардал", debit: 1_200_000, credit: 0 },
  // Balancing line so debit = credit in the demo
  { code: "3201", name: "Хуримтлагдсан ашиг", debit: 0, credit: 12_250_000 },
];

// Income statement rows for /reports (Орлогын тайлан)
export const incomeStatement = {
  revenue: [
    { name: "Борлуулалтын орлого", amount: 28_600_000 },
    { name: "Бусад орлого", amount: 1_400_000 },
  ],
  expenses: [
    { name: "Борлуулсан бүтээгдэхүүний өртөг", amount: 16_400_000 },
    { name: "Цалингийн зардал", amount: 5_200_000 },
    { name: "Түрээсийн зардал", amount: 1_200_000 },
    { name: "Элэгдлийн зардал", amount: 900_000 },
    { name: "Бусад үйл ажиллагааны зардал", amount: 750_000 },
  ],
};

// The 12-month workflow steps shown on the landing page (section 5.5)
export const workflowSteps = [
  "Purchase Invoice",
  "Journal Entry",
  "Tax Calculation",
  "Payroll",
  "Fixed Asset",
  "Month-End Closing",
  "Financial Statements",
  "Tax Return",
  "Audit Review",
];

// Module quick links used on /dashboard (section 7)
export const moduleLinks = [
  { href: "/learning", name: "My Learning", desc: "Видео, материал" },
  { href: "/simulation", name: "My Simulation", desc: "Практик орчин" },
  { href: "/erp", name: "My ERP", desc: "Систем дээрх ажил" },
  { href: "/tax-lab", name: "My Tax Lab", desc: "Татварын кейс" },
  { href: "/reports", name: "My Reports", desc: "Тайлангууд" },
  { href: "/certification", name: "My Certification", desc: "Шалгалтын үр дүн" },
  { href: "/career", name: "Career Score", desc: "Job Readiness Index" },
];

export function formatMNT(value: number): string {
  return value.toLocaleString("en-US") + "₮";
}
