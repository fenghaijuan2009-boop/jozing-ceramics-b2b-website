import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ru/posuda-optom-iz-kitaya/";
const pageTitle = "Керамическая посуда оптом из Китая по тоннам | JOZING";
const pageDescription =
  "Сток керамической и фарфоровой посуды оптом из Китая: белые тарелки, миски и кружки по тоннам и коробкам (60 шт.). Поставки в РФ, Казахстан и СНГ.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%20JOZING%2C%20%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%B5%D1%81%D1%83%D0%B5%D1%82%20%D0%BA%D0%B5%D1%80%D0%B0%D0%BC%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BF%D0%BE%D1%81%D1%83%D0%B4%D0%B0%20%D0%BE%D0%BF%D1%82%D0%BE%D0%BC%20%D0%B8%D0%B7%20%D0%9A%D0%B8%D1%82%D0%B0%D1%8F%20(ru%2Fposuda-optom-iz-kitaya).%20%D0%A1%D1%82%D1%80%D0%B0%D0%BD%D0%B0%2F%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%3A%20___%20%2F%20%D0%9A%D0%BE%D0%B4%3A%20___%20%2F%20%D0%9E%D0%B1%D1%8A%D1%91%D0%BC%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      ru: pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/og.png", width: 1734, height: 907, alt: pageTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og.png"],
  },
};

type Row = { slug: string; label: string; cells: string[] };

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Сток белой керамической посуды микс (тарелки, миски, блюда)",
    cells: ["Белый эконом-микс", "$258 · $242 · $228 / тонна", "1–9 · 10–27 · ≥28 тонн", "Дискаунтеры, сток-сети и крупный опт"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Крупный микс белых тарелок и мисок по тоннам (60–70 шт./короб)",
    cells: ["Белые тарелки и миски", "$299 · $284 · $269 / тонна", "1–14 · 15–27 · ≥28 тонн", "Оптовые базы, Садовод, Южные Ворота"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Чисто-белые керамические тарелки 8\"–16\" микс по тоннам",
    cells: ["Тарелки 20–40 см белые", "$430 · $418 · $398 / тонна", "1–27 · 28–99 · ≥100 тонн", "Кейтеринг и перепродажа белых тарелок"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Белый гостиничный фарфор HoReCa по тоннам (тарелки, салатники, блюда)",
    cells: ["Белый фарфор для HoReCa", "$460 · $450 · $435 / тонна", "1–27 · 28–99 · ≥100 тонн", "Дистрибьюторы посуды для ресторанов"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Чёрный ресторанный фарфор по тоннам (тарелки и миски микс)",
    cells: ["Чёрная посуда микс", "$515 · $485 · $455 / тонна", "1–14 · 15–27 · ≥28 тонн", "Современные кафе, бары и рестораны"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Цветная керамическая посуда микс (кружки, миски, тарелки) по тоннам",
    cells: ["60–70 шт. / коробка", "$588 · $559 · $529 / тонна", "1–4 · 5–27 · ≥28 тонн", "Магазины фиксированных цен и рынки"],
  },
];

const whitePlateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Белые рифлёные рамекины / соусники (9 и 10 см)",
    cells: ["9 см · 10 см", "$0,10–$0,12 / шт.", "≥200 шт.", "Кафе, пекарни и дискаунтеры"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Недорогие белые тарелки гладкие и секционные (16,5 и 20 см)",
    cells: ["16,5 см · 20 см", "$0,17–$0,23 / шт.", "≥200 шт.", "Столовые, эконом-розница и опт"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Белые рельефные фарфоровые тарелки и миски для отелей",
    cells: ["20,6 см · 25,9 см", "$0,22 · $0,42 / шт.", "≥200 шт.", "Посуда для ресторанов и банкетов"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "Белые квадратные тарелки с ажурным краем (19 и 27 см)",
    cells: ["19 см · 27 см квадрат", "$0,32–$0,56 / шт.", "≥200 шт.", "Фуршеты, кондитерские и розница"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Белая глянцевая обеденная тарелка 23,5 см",
    cells: ["23,5 см круглая", "$0,38 · $0,36 · $0,34 / шт.", "200–999 · 1 000–4 999 · ≥5 000 шт.", "Базовый хит оптовых закупок"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Обеденная фарфоровая тарелка 26,9 см (5 дизайнов)",
    cells: ["26,9 см", "$0,51 / шт.", "≥200 шт.", "Отели, банкетные залы и HoReCa"],
  },
];

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Керамические кружки 12 oz (350–400 мл) микс в коробках по 60 шт.",
    cells: ["60 шт. / коробка", "$16,10 · $14,60 · $13,40 · $12,70 / кор.", "6–39 · 40–99 · 100–999 · ≥1 000 кор.", "Сток-кружки оптом дёшево"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Рельефные керамические кружки 300–350 мл",
    cells: ["50–55 шт. / коробка", "$0,23 · $0,22 · $0,21 / шт.", "200–1 999 · 2 000–9 999 · ≥10 000 шт.", "Розница, промо и кофейни"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Подарочные 3D кружки из керамики оптом",
    cells: ["54 шт. / короб (0,07 CBM)", "$0,42 · $0,38 · $0,33 / шт.", "1 000–9 999 · 10 000–29 999 · ≥30 000 шт.", "Подарочный опт и маркетплейсы"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Белая кофейная пара (чашка 220 мл + блюдце)",
    cells: ["220 мл пара", "$0,45 · $0,40 · $0,35 / пара", "200–999 · 1 000–4 999 · ≥5 000 пар", "Кофейни, рестораны и отели"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Набор столовой фарфоровой посуды 4 предмета в коробке",
    cells: ["Набор 4 предмета", "$2,32 / набор", "≥200 наборов", "Сетевые акции и розничные сети"],
  },
];

const faqs = [
  {
    q: "Как заказать керамическую и фарфоровую посуду оптом по тоннам или коробкам из Китая?",
    a: "Отправьте нам коды выбранных позиций, ориентировочный объём (в тоннах, коробках по 60 кружек или сборный контейнер 20GP/40HQ) и город или порт доставки. Мы подтверждаем реальное наличие на складе в Чаочжоу (6 000 м²), присылаем свежие фото партии с датой, упаковочный лист (packing list) и расчёт цены FOB/CIF или до склада вашего карго-перевозчика в Китае.",
  },
  {
    q: "Чем отличается вес нетто керамики от веса брутто при покупке посуды по тоннам?",
    a: "1 тонна равна 1 000 кг, но перед сравнением предложений обязательно уточняйте письменно: указана цена за 1 000 кг чистого веса керамики (нетто) или за вес вместе с экспортными коробками (брутто), а также ориентировочное количество годных изделий по размерам. Разделив итоговую стоимость партии с логистикой на количество годных штук, вы получите точную себестоимость одной тарелки.",
  },
  {
    q: "Можно ли отгрузить товар на склад моего карго / консолидатора в Гуанчжоу или Иу?",
    a: "Мы регулярно грузим полные контейнеры 20GP и 40HQ напрямую со склада в Чаочжоу (Гуандун) через южнокитайские порты и ж/д станции, а также можем согласовать внутреннюю доставку по Китаю до склада вашего логиста в Гуанчжоу, Фошане или Иу после подтверждения объёма и стоимости внутренней перевозки.",
  },
  {
    q: "Какие коды ТН ВЭД и документы нужны для белого импорта в РФ, Казахстан и Беларусь (ЕАЭС)?",
    a: "Обычно столовая фарфоровая посуда классифицируется по ТН ВЭД 6911 10, а прочая керамическая столовая посуда — по ТН ВЭД 6912 00. Опубликованные цены JOZING в USD являются справочной ценой товара без фрахта, пошлин и НДС. Мы предоставляем коммерческий инвойс, упаковочный лист и стандартные экспортные документы; таможенный брокер импортёра заранее проверяет ставки пошлин и необходимость оформления декларации соответствия / протоколов испытаний по требованиям ЕАЭС.",
  },
  {
    q: "Есть ли лабораторные протоколы безопасности контакта с пищей?",
    a: "JOZING публикует два оригинальных лабораторных отчёта 2023 года на имя Xiamen Jozing Industrial Co., Ltd.: SGS ISO 6486-1 (CANHG2307611901 для образца фарфоровой суповой тарелки) и ZTS по директиве ЕС 84/500/EEC (ZTS23090909ZRCR1 для образцов белой кружки и цветной тарелки). Эти протоколы относятся исключительно к проверенным образцам 2023 года и не заменяют обязательную декларацию соответствия ЕАЭС — при необходимости можно организовать отбор образцов вашей партии перед отгрузкой.",
  },
  {
    q: "Можно ли провести инспекцию стока на складе в Чаочжоу до отгрузки?",
    a: "Да. Вы можете лично посетить склад в Чаочжоу или направить независимого инспектора для проверки сортности, глазури, прочности коробок, комплектности и фактического количества мест перед финальной оплатой и загрузкой контейнера.",
  },
];

function buildRowWa(code: string) {
  const msg = `Здравствуйте JOZING, пришлите актуальный прайс, фото партии и packing list по коду ${code} (страница jozing.com${pagePath}). Страна/город: ___ / Объём: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function RussianPosudaOptomPage() {
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateItems = whitePlateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...tonItems, ...plateItems, ...mugItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "ru",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Главная", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Склад в Китае", item: "https://www.jozing.com/stock/" },
          { "@type": "ListItem", position: 3, name: "Посуда оптом из Китая", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Керамическая и фарфоровая посуда оптом из Китая по тоннам и коробкам — JOZING",
        numberOfItems: allItems.length,
        itemListElement: allItems.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${item.label} (${item.product.code})`,
          url: `https://www.jozing.com/products/${item.slug}/`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <main className={styles.page} lang="ru">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Склад в Чаочжоу (Китай) → Россия (Москва, Владивосток, Новороссийск) · Казахстан · Беларусь · СНГ</span>
          <span>
            <a href={`mailto:${company.email}`}>{company.email}</a> ·{" "}
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
              WhatsApp {company.whatsapp}
            </a>
          </span>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics главная">
            JOZING
            <span>CERAMICS · ОПТ СНГ</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Навигация на русском языке">
            <Link href={pagePath} aria-current="page">
              Посуда оптом из Китая
            </Link>
            <Link href="/ru/kruzhki-i-tarelki-optom/">Кружки и тарелки HoReCa</Link>
            <Link href="/ru/posuda-optom-kazakhstan-almaty/">Казахстан и СНГ</Link>
            <Link href="/stock/hot-sale-by-ton-carton/" lang="en">
              Stock Lots (EN)
            </Link>
            <Link href="/factory/test-reports/" lang="en">
              Отчёты SGS / ZTS
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Запросить прайс →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>РОССИЯ · КАЗАХСТАН · БЕЛАРУСЬ · СНГ · СТОК ПОСУДЫ ПО ТОННАМ И КОРОБКАМ</span>
          <h1>Керамическая и фарфоровая посуда оптом из Китая по тоннам и коробкам со склада</h1>
          <p>
            Прямые отгрузки со склада 6 000 м² в Чаочжоу: сток белых керамических тарелок и мисок по тоннам от{" "}
            <strong>$228/т (от 28 т)</strong>, белые рамекины от <strong>$0,10/шт.</strong>, недорогие белые тарелки от{" "}
            <strong>$0,17/шт.</strong> и коробки по 60 кружек 12 oz от{" "}
            <strong>$12,70/коробка (от 1 000 коробок)</strong>. Оптимально для сетей дискаунтеров, оптовых баз, рынков и
            импортёров HoReCa.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Получить фото остатков и прайс в WhatsApp
            </a>
            <a href="#ton-lots" className={styles.secondaryButton}>
              Смотреть цены за тонну и коробку ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Скачать каталог 2026 (PDF, EN)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>От $228 / тонна (от 28 т)</strong>
              <span>Сток белых тарелок, мисок и блюд для дискаунтеров</span>
            </div>
            <div className={styles.trustItem}>
              <strong>От $12,70 / коробка (≥1 000)</strong>
              <span>60 керамических кружек 12 oz в экспортной коробке</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Склад 6 000 м² в Чаочжоу</strong>
              <span>Сборные контейнеры 20GP / 40HQ и отгрузка на карго</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Опыт в керамике с 2003 г.</strong>
              <span>Xiamen Jozing Industrial Co., Ltd. (рег. 2017 г.)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={tonItems[0].product.image}
            alt="Керамическая и фарфоровая посуда оптом по тоннам со склада JOZING в Китае для России, Казахстана и СНГ"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Готовый сток в Чаочжоу:</strong> свежие фото партии, основа веса (нетто/брутто) и упаковочный лист
            подтверждаются до бронирования контейнера.
          </figcaption>
        </figure>
      </section>

      <div className={styles.section}>
        <div className={styles.disclaimer}>
          <strong>Ищете узкую подборку?</strong> Откройте наши специализированные страницы:{" "}
          <Link href="/ru/kruzhki-i-tarelki-optom/">
            Кружки в коробках по 60 шт. и белые тарелки для ресторанов (HoReCa)
          </Link>{" "}
          или{" "}
          <Link href="/ru/posuda-optom-kazakhstan-almaty/">
            Посуда оптом в Алматы (Барахолка), Астану, Минск и Тбилиси
          </Link>
          .
        </div>
      </div>

      <section id="ton-lots" className={styles.section}>
        <h2>1. Сток керамической и фарфоровой посуды оптом по тоннам (от $228/т при заказе от 28 т)</h2>
        <p>
          Максимально низкая себестоимость одной тарелки для сетей фиксированных цен, оптовых баз и импортёров
          контейнерных партий. Уточняйте базу веса (нетто/брутто) и состав ассортимента в письменном КП.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Лот и код SKU</th>
                <th scope="col">Состав / Упаковка</th>
                <th scope="col">Прайс каталога (USD/т)</th>
                <th scope="col">Шкала объёмов</th>
                <th scope="col">Для кого подходит</th>
                <th scope="col">Запрос</th>
              </tr>
            </thead>
            <tbody>
              {tonItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image
                        src={item.product.image}
                        alt={item.label}
                        width={52}
                        height={52}
                        className={styles.productThumb}
                      />
                      <div className={styles.productMeta}>
                        <Link href={`/products/${item.slug}/`}>{item.label}</Link>
                        <small>{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price}>{item.cells[1]}</td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.rowWa}
                    >
                      Прайс
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="plates" className={styles.section}>
        <h2>2. Белые керамические тарелки и рамекины поштучно (фиксированный диаметр)</h2>
        <p>
          Если вашим клиентам в рознице или HoReCa нужны однородные диаметры вместо микс-лотов, комбинируйте белые
          тарелки от 200 штук на модель в одном контейнере со стоковыми тоннами.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Товар и код SKU</th>
                <th scope="col">Размер / Диаметр</th>
                <th scope="col">Прайс каталога (USD)</th>
                <th scope="col">MOQ / Шкалы</th>
                <th scope="col">Канал сбыта</th>
                <th scope="col">Запрос</th>
              </tr>
            </thead>
            <tbody>
              {plateItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image
                        src={item.product.image}
                        alt={item.label}
                        width={52}
                        height={52}
                        className={styles.productThumb}
                      />
                      <div className={styles.productMeta}>
                        <Link href={`/products/${item.slug}/`}>{item.label}</Link>
                        <small>{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price}>{item.cells[1]}</td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.rowWa}
                    >
                      Прайс
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mugs" className={styles.section}>
        <h2>3. Керамические кружки оптом коробками (60 шт./кор.), кофейные пары и наборы</h2>
        <p>
          Заполняйте верхний объём контейнера коробками по 60 кружек 12 oz (от $12,70/коробка при заказе от 1 000
          коробок), подарочными 3D-кружками, белыми кофейными парами и наборами по 4 предмета.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Товар и код SKU</th>
                <th scope="col">Упаковка / Объём</th>
                <th scope="col">Прайс каталога (USD)</th>
                <th scope="col">MOQ / Шкалы</th>
                <th scope="col">Сегмент</th>
                <th scope="col">Запрос</th>
              </tr>
            </thead>
            <tbody>
              {mugItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image
                        src={item.product.image}
                        alt={item.label}
                        width={52}
                        height={52}
                        className={styles.productThumb}
                      />
                      <div className={styles.productMeta}>
                        <Link href={`/products/${item.slug}/`}>{item.label}</Link>
                        <small>{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price}>{item.cells[1]}</td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.rowWa}
                    >
                      Прайс
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Примечание по ценам:</strong> все суммы в USD — опубликованные справочные уровни каталога для
          конкретного кода и единицы продажи. Актуальные остатки, кубатура (CBM), вес нетто/брутто и условия доставки
          FOB/CIF подтверждаются письменно в коммерческом предложении.
        </p>
      </section>

      <section id="logistics" className={styles.section}>
        <h2>4. Логистика в Россию, Казахстан, Беларусь и СНГ: 4 шага закупки</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Выбор кодов и маршрута</h3>
            <p>
              Укажите коды, тоннаж или количество коробок и маршрут: море (Владивосток, Восточный, Новороссийск, СПб),
              ж/д до Москвы/Минска, авто через Хоргос на Алматы или доставка до склада карго в Китае.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Сверка свежих фото и веса</h3>
            <p>
              Получите датированные фото стока в Чаочжоу, кубатуру коробок и подтверждение веса нетто/брутто для точного
              расчёта себестоимости одной тарелки или кружки.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Таможня ЕАЭС и протоколы образцов</h3>
            <p>
              Проверьте с брокером коды ТН ВЭД (6911 10 / 6912 00) и требования ЕАЭС; ознакомьтесь с нашими{" "}
              <Link href="/factory/test-reports/">отчётами образцов 2023 SGS и ZTS</Link> (для указанных образцов).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Инспекция и погрузка контейнера</h3>
            <p>
              Возможна проверка товара на складе до оплаты остатка; тяжёлые коробки с тарелками укладываются вниз,
              коробки с кружками — сверху с соблюдением лимита загрузки контейнера.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Частые вопросы оптовых покупателей из РФ и СНГ</h2>
        <div className={styles.faqList}>
          {faqs.map((item) => (
            <article key={item.q} className={styles.faqItem}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="quote" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <span className={styles.eyebrow}>ПРЯМОЙ ЗАПРОС НА СКЛАД · ЧАОЧЖОУ, КИТАЙ</span>
            <h2>Запросите свежие фото стока, packing list и расчёт в USD</h2>
            <p>
              Напишите коды позиций, планируемый объём (тонны, коробки или контейнер 20GP/40HQ) и город или порт
              получения. Экспортная команда JOZING ответит с актуальными остатками.
            </p>
            <ul>
              <li>
                <strong>WhatsApp:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>E-mail:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <strong>Поставщик:</strong> {company.legalName} (опыт в керамике с 2003 г.; регистрация 2017 г.)
              </li>
            </ul>
            <p>
              Другие разделы на русском:{" "}
              <Link href="/ru/kruzhki-i-tarelki-optom/">Кружки и белые тарелки для HoReCa</Link> ·{" "}
              <Link href="/ru/posuda-optom-kazakhstan-almaty/">Посуда оптом в Алматы, Казахстан и СНГ</Link> ·{" "}
              <Link href="/factory/test-reports/">Отчёты SGS и ZTS</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="ru"
              initialProduct="Керамическая посуда оптом из Китая (тонны / коробки)"
              compact
            />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Главная (EN)</Link>
            <Link href="/ru/kruzhki-i-tarelki-optom/">Кружки и тарелки HoReCa</Link>
            <Link href="/ru/posuda-optom-kazakhstan-almaty/">Казахстан и СНГ</Link>
            <Link href="/stock/hot-sale-by-ton-carton/" lang="en">
              Ton Stocklots (EN)
            </Link>
            <Link href="/factory/test-reports/">Отчёты SGS и ZTS</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Связаться с JOZING в WhatsApp"
      >
        <b>WA</b>
        <span>Прайс в WhatsApp</span>
      </a>
    </main>
  );
}
