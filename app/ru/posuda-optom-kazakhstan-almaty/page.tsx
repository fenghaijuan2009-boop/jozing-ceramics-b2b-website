import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ru/posuda-optom-kazakhstan-almaty/";
const pageTitle = "Посуда оптом в Алматы, Казахстан и СНГ из Китая | JOZING";
const pageDescription =
  "Керамические тарелки, кружки и белая посуда оптом из Китая в Алматы (Барахолка), Астану, Минск и Тбилиси по тоннам и коробкам. Прямой склад Чаочжоу.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%20JOZING%2C%20%D0%BD%D1%83%D0%B6%D0%B5%D0%BD%20%D0%BF%D1%80%D0%B0%D0%B9%D1%81%20%D0%BD%D0%B0%20%D0%BF%D0%BE%D1%81%D1%83%D0%B4%D1%83%20%D0%BE%D0%BF%D1%82%D0%BE%D0%BC%20%D0%B8%D0%B7%20%D0%9A%D0%B8%D1%82%D0%B0%D1%8F%20%D0%B2%20%D0%9A%D0%B0%D0%B7%D0%B0%D1%85%D1%81%D1%82%D0%B0%D0%BD%20%2F%20%D0%A1%D0%9D%D0%93%20(ru%2Fposuda-optom-kazakhstan-almaty).%20%D0%93%D0%BE%D1%80%D0%BE%D0%B4%3A%20___%20%2F%20%D0%9A%D0%BE%D0%B4%3A%20___%20%2F%20%D0%9E%D0%B1%D1%8A%D1%91%D0%BC%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "ru-KZ": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "ru_KZ",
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
    label: "Сток белых керамических тарелок, мисок и блюд по тоннам",
    cells: ["Белый микс эконом", "$258 · $242 · $228 / тонна", "1–9 · 10–27 · ≥28 тонн", "Барахолка Алматы и дискаунтеры"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Крупный микс белой посуды по тоннам (60–70 шт./коробка)",
    cells: ["Тарелки и пиалы/миски", "$299 · $284 · $269 / тонна", "1–14 · 15–27 · ≥28 тонн", "Региональные базы РК, РБ и Грузии"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Чисто-белые тарелки 8\"–16\" микс по тоннам",
    cells: ["Белые тарелки 20–40 см", "$430 · $418 · $398 / тонна", "1–27 · 28–99 · ≥100 тонн", "Тойханы, банкетные залы и опт"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Белый гостиничный и ресторанный фарфор по тоннам",
    cells: ["Тарелки, миски и блюда", "$460 · $450 · $435 / тонна", "1–27 · 28–99 · ≥100 тонн", "Отели и рестораны Астаны, Алматы, Минска"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Цветная керамика микс (кружки, миски, тарелки) по тоннам",
    cells: ["60–70 шт. / коробка", "$588 · $559 · $529 / тонна", "1–4 · 5–27 · ≥28 тонн", "Магазины хозтоваров и рынки СНГ"],
  },
];

const cartonPlateRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Коробки по 60 кружек 12 oz (350–400 мл) микс",
    cells: ["60 шт. / коробка", "$16,10 · $14,60 · $13,40 · $12,70 / кор.", "6–39 · 40–99 · 100–999 · ≥1 000 кор.", "Хиты оптовых рынков и дискаунтеров"],
  },
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Белые рамекины / соусники (9 и 10 см)",
    cells: ["9 см · 10 см", "$0,10–$0,12 / шт.", "≥200 шт.", "Кафе, рестораны и розница"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Белые тарелки гладкие и секционные (16,5 и 20 см)",
    cells: ["16,5 см · 20 см", "$0,17–$0,23 / шт.", "≥200 шт.", "Столовые и эконом-магазины"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Белая глянцевая тарелка 23,5 см",
    cells: ["23,5 см круглая", "$0,38 · $0,36 · $0,34 / шт.", "200–999 · 1 000–4 999 · ≥5 000 шт.", "Базовая белая тарелка оптом"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Фарфоровая тарелка 26,9 см (5 дизайнов)",
    cells: ["26,9 см", "$0,51 / шт.", "≥200 шт.", "Банкетные залы, отели и HoReCa"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Фарфоровый набор 4 предмета в коробке",
    cells: ["Коробка 4 предмета", "$2,32 / набор", "≥200 наборов", "Подарочный и розничный опт"],
  },
];

const faqs = [
  {
    q: "Как оптовикам из Алматы (Барахолка) и Астаны доставить посуду с вашего склада в Чаочжоу?",
    a: "Вы можете забрать полную фуру или ж/д контейнер напрямую со склада в Чаочжоу через переходы Хоргос / Алашанькоу — Достык до Алматы или Астаны, либо заказать внутреннюю доставку по Китаю до склада вашей карго-компании в Гуанчжоу, Иу или Урумчи (стоимость внутренней перевозки согласуется письменно).",
  },
  {
    q: "Работаете ли вы с импортёрами из Беларуси, Грузии, Армении и Азербайджана?",
    a: "Да. Для Беларуси обычно используются ж/д контейнерные сервисы Китай — Минск или морские маршруты через порты СНГ; для Грузии, Армении и Азербайджана — морские контейнеры до порта Поти/Батуми или ж/д коридоры. Мы готовим инвойс, упаковочный лист и подтверждаем условия FOB/CIF под ваш маршрут.",
  },
  {
    q: "Какой минимальный объём для пробной закупки в Казахстан или Беларусь?",
    a: "Отдельные стоковые лоты по тоннам начинаются от 1 тонны, коробки по 60 кружек — от 6 коробок, а поштучные белые тарелки — от 200 штук на модель. Несколько позиций можно объединить в одну сборную отправку через вашего логиста или в контейнер 20GP/40HQ.",
  },
  {
    q: "Входят ли таможенные пошлины ЕАЭС и сертификация в опубликованные цены?",
    a: "Нет, все цены на сайте указаны в USD за товар (справочные шкалы каталога) без международной перевозки, таможенных пошлин и НДС. Для Казахстана и Беларуси (ЕАЭС) брокер импортёра заранее проверяет ставки по ТН ВЭД 6911 10 / 6912 00 и требования к декларированию соответствия; для Грузии и Азербайджана действуют национальные таможенные тарифы.",
  },
  {
    q: "Могу ли я проверить реальные фото партии и вес до оплаты?",
    a: "Обязательно. Перед подтверждением заказа мы предоставляем свежие фото конкретного лота на складе в Чаочжоу, подтверждаем базу веса (нетто керамики или брутто в коробках) и габариты коробок (CBM).",
  },
];

function buildRowWa(code: string) {
  const msg = `Здравствуйте JOZING, пришлите оптовый прайс и упаковку для Казахстана/СНГ по коду ${code} (страница jozing.com${pagePath}). Город: ___ / Объём: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function RussianCisAlmatyPage() {
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const cartonItems = cartonPlateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...tonItems, ...cartonItems];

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
          { "@type": "ListItem", position: 2, name: "Посуда оптом из Китая", item: "https://www.jozing.com/ru/posuda-optom-iz-kitaya/" },
          { "@type": "ListItem", position: 3, name: "Алматы, Казахстан и СНГ", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Посуда оптом из Китая в Алматы, Казахстан, Беларусь и СНГ — JOZING",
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
          <span>Чаочжоу (Китай) → Алматы (Барахолка) · Астана · Минск · Тбилиси · Баку · Ереван</span>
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
            <span>CERAMICS · КАЗАХСТАН &amp; СНГ</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Навигация Казахстан и СНГ">
            <Link href="/ru/posuda-optom-iz-kitaya/">Посуда оптом из Китая</Link>
            <Link href="/ru/kruzhki-i-tarelki-optom/">Кружки и тарелки HoReCa</Link>
            <Link href={pagePath} aria-current="page">
              Казахстан и СНГ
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
          <span className={styles.eyebrow}>КАЗАХСТАН · АЛМАТЫ · АСТАНА · БЕЛАРУСЬ · ГРУЗИЯ · КАВКАЗ</span>
          <h1>Керамическая посуда, белые тарелки и кружки оптом из Китая в Алматы, Казахстан и СНГ</h1>
          <p>
            Закупайте напрямую со склада 6 000 м² в Чаочжоу без лишних посредников: стоковые белые тарелки и миски по
            тоннам от <strong>$228/т (от 28 т)</strong>, коробки по 60 кружек 12 oz от{" "}
            <strong>$12,70/коробка (от 1 000 коробок)</strong> и белые тарелки от <strong>$0,17/шт.</strong> — с
            отгрузкой в контейнерах 20GP/40HQ или до склада вашего карго в Китае.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Получить прайс и фото для Казахстана/СНГ в WhatsApp
            </a>
            <a href="#routes" className={styles.secondaryButton}>
              Коридоры доставки в СНГ ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Каталог 2026 (PDF)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>От $228 / тонна (от 28 т)</strong>
              <span>Белый сток для рынков (Барахолка) и сетей</span>
            </div>
            <div className={styles.trustItem}>
              <strong>От $12,70 / коробка (≥1 000)</strong>
              <span>60 керамических кружек 12 oz в коробке</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Хоргос / ЖД / Море</strong>
              <span>Отгрузка на Алматы, Астану, Минск и Поти</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Склад карго в Китае</strong>
              <span>Доставка до вашего консолидатора в Гуанчжоу/Иу</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={tonItems[0].product.image}
            alt="Посуда оптом из Китая в Алматы, Казахстан, Беларусь и страны СНГ по тоннам и коробкам — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Прямой склад в Чаочжоу:</strong> подтверждаем наличие, вес нетто/брутто, габариты коробок и фото
            до погрузки.
          </figcaption>
        </figure>
      </section>

      <section id="routes" className={styles.section}>
        <h2>1. Основные маршруты доставки посуды из Китая в Казахстан и СНГ</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Страна / Регион</th>
                <th scope="col">Ключевые узлы и порты</th>
                <th scope="col">Основные каналы продаж</th>
                <th scope="col">Таможенные ориентиры</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Казахстан</strong>
                </td>
                <td>Алматы (Барахолка), Астана, Шымкент · Хоргос / Алашанькоу — Достык</td>
                <td>Оптовые рынки, сети хозтоваров, тойханы и рестораны</td>
                <td>ТН ВЭД 6911 10 / 6912 00, проверка декларации ЕАЭС с брокером</td>
              </tr>
              <tr>
                <td>
                  <strong>Беларусь</strong>
                </td>
                <td>Минск (ЖД-контейнеры Китай — РБ, сборные грузы)</td>
                <td>Сети дискаунтеров, базы хозтоваров и HoReCa</td>
                <td>ЕАЭС (ТН ВЭД 6911 10 / 6912 00), инвойс и упаковочный лист</td>
              </tr>
              <tr>
                <td>
                  <strong>Грузия, Армения и Азербайджан</strong>
                </td>
                <td>Порт Поти / Батуми, Тбилиси, Ереван, Баку (море / ж/д)</td>
                <td>Дистрибьюторы посуды, отели и торговые дома</td>
                <td>Национальные тарифы (Армения — ЕАЭС), сверка с таможенным агентом</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="ton-lots" className={styles.section}>
        <h2>2. Сток керамической посуды по тоннам (от $228/т при заказе от 28 т)</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Лот и код SKU</th>
                <th scope="col">Ассортимент</th>
                <th scope="col">Прайс каталога (USD/т)</th>
                <th scope="col">Шкала объёмов</th>
                <th scope="col">Применение</th>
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

      <section id="cartons" className={styles.section}>
        <h2>3. Коробки по 60 кружек, белые тарелки и наборы для оптовых рынков</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Товар и код SKU</th>
                <th scope="col">Упаковка / Размер</th>
                <th scope="col">Прайс каталога (USD)</th>
                <th scope="col">MOQ / Шкалы</th>
                <th scope="col">Канал</th>
                <th scope="col">Запрос</th>
              </tr>
            </thead>
            <tbody>
              {cartonItems.map((item) => (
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
          <strong>Примечание:</strong> указаны справочные цены каталога в USD за товар без перевозки и таможни.
          Фактические остатки, вес и упаковка подтверждаются в коммерческом предложении.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>4. Частые вопросы импортёров Казахстана и СНГ</h2>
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
            <span className={styles.eyebrow}>ПРЯМОЙ ЭКСПОРТ ИЗ КИТАЯ · КАЗАХСТАН И СНГ</span>
            <h2>Запросите фото стока, packing list и расчёт партии</h2>
            <p>
              Укажите ваш город (Алматы, Астана, Минск, Тбилиси, Баку или Ереван), коды товаров и объём — ответим с
              актуальными остатками и вариантами доставки.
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
                <strong>Поставщик:</strong> {company.legalName} (опыт с 2003 г.; регистрация 2017 г.)
              </li>
            </ul>
            <p>
              Другие разделы: <Link href="/ru/posuda-optom-iz-kitaya/">Посуда оптом из Китая (РФ и СНГ)</Link> ·{" "}
              <Link href="/ru/kruzhki-i-tarelki-optom/">Кружки и белые тарелки для HoReCa</Link> ·{" "}
              <Link href="/factory/test-reports/">Отчёты SGS и ZTS</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="ru"
              initialProduct="Посуда оптом из Китая в Казахстан / СНГ (тонны / коробки)"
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
            <Link href="/ru/posuda-optom-iz-kitaya/">Посуда оптом из Китая</Link>
            <Link href="/ru/kruzhki-i-tarelki-optom/">Кружки и тарелки HoReCa</Link>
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
