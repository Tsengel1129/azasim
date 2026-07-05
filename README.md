# AZA Sim — Алтанзаяа Академи

Mongolia's first IFRS–Tax simulation RegTech environment.
**From Learning Accounting to Practicing Accounting.**

Энэ бол UI-only MVP прототип: бэкэнд, өгөгдлийн сан, API байхгүй — бүх дата
mock (TypeScript объект) бөгөөд `localStorage`-д хадгалагдана. Хөрөнгө
оруулагч, түншүүдэд үзүүлэх демо зорилготой.

## Ажиллуулах

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # формулын engine-ийн unit тестүүд (vitest)
npm run build    # production build
```

## Нэвтрэх

`/login` хуудсан дээр **ямар ч утга оруулалгүй** «Нэвтрэх» товч дарахад
шууд нэвтэрнэ (демо auth — `localStorage`-ийн `aza_session` туг).
«Гарах» цэс тугийг арилгаж нүүр хуудас руу буцаана.

## Бүтэц

| Зам | Тайлбар |
| --- | --- |
| `/` | Landing page (нийтэд нээлттэй) |
| `/login` | Демо нэвтрэлт |
| `/dashboard` | Тойм самбар, KPI |
| `/learning` `/simulation` `/erp` `/tax-lab` `/reports` `/certification` `/career` | Модулиуд |
| `/sheets` | **Financial Workbook** — Google Sheets маягийн ажилладаг хүснэгт ⭐ |

## Financial Workbook

- 26 багана × 100 мөр, томьёоны мөр, формат toolbar, CSV экспорт, баганын
  өргөн чирж өөрчлөх, tab-ын нэр давхар товшиж солих
- Өөрийн бичсэн формулын engine: tokenizer → recursive-descent parser →
  evaluator + dependency graph (`lib/formula/`, unit тесттэй)
- Функцууд: `SUM, AVERAGE, MIN, MAX, COUNT, ROUND, ABS, IF, AND, OR`
- Алдаанууд: `#DIV/0! #NAME? #VALUE! #REF! #CIRC! #ERROR!`
- Нэг нүд засахад түүнээс хамаарсан бүх нүд автоматаар дахин бодогдоно
- 5 бэлэн загвар: НӨАТ тооцоолол, ААНОАТ, Хойшлогдсон татвар,
  Ерөнхий журнал, Хоосон хуудас (`/sheets?tab=vat|cit|deferred|journal|blank`)
- Бүх татварын хувь хэмжээ нь алтан өнгөөр тодруулсан **таамаглалын нүдэнд**
  байгаа тул демо дээр шууд өөрчилж болно (хууль зүйн зөвлөгөө биш)
- Workbook бүхэлдээ `localStorage`-д автоматаар хадгалагдана;
  «Шинэчлэх» товч анхны загварт буцаана

## Стек

Next.js (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui ·
lucide-react · recharts · vitest

Брэнд (логоноос гаргасан): шөнийн хөх `#0A1024` + металл алт `#D4AF37`/`#FFE051` +
циан гэрэл `#00DFFB`. Лого: `public/aza-sim-logo.png`, зургууд: `public/images/`.

---

Алтан боломж — Гэрэлт ирээдүй ✨
