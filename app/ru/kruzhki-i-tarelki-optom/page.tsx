import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ru/kruzhki-i-tarelki-optom/";
const pageTitle = "Кружки и белые тарелки оптом для ресторанов | JOZING";
const pageDescription =
  "Керамические кружки оптом (60 шт./коробка), белые фарфоровые тарелки и посуда для ресторанов и HoReCa со склада в Китае. Прайс в USD и пакинг-лист.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%20JOZING%2C%20%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%B5%D1%81%D1%83%D1%8E%D1%82%20%D0%BA%D1%80%D1%83%D0%B6%D0%BA%D0%B8%20%D0%B8%20%D0%B1%D0%B5%D0%BB%D1%8B%D0%B5%20%D1%82%D0%B0%D1%80%D0%B5%D0%BB%D0%BA%D0%B8%20%D0%BE%D0%BF%D1%82%D0%BE%D0%BC%20(ru%2Fkruzhki-i-tarelki-optom).%20%D0%93%D0%BE%D1%80%D0%BE%D0%B4%3A%20___%20%2F%20%D0%9A%D0%BE%D0%B4%3A%20___%20%2F%20%D0%9A%D0%BE%D0%BB-%D0%B2%D0%BE%3A%20___";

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

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Керамические кружки 12 oz (350–400 мл) микс коробками по 60 шт.",
    cells: ["60 шт. / коробка", "$16,10 · $14,60 · $13,40 · $12,70 / кор.", "6–39 · 40–99 · 100–999 · ≥1 000 кор.", "Кружки оптом дёшево (сток)"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Текстурированные кружки 300–350 мл по цене склада",
    cells: ["50–55 шт. / коробка", "$0,23 · $0,22 · $0,21 / шт.", "200–1 999 · 2 000–9 999 · ≥10 000 шт.", "Кофейни, дискаунтеры и розница"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Подарочные 3D кружки с декором оптом",
    cells: ["54 шт. / короб (0,07 CBM)", "$0,42 · $0,38 · $0,33 / шт.", "1 000–9 999 · 10 000–29 999 · ≥30 000 шт.", "Магазины подарков и маркетплейсы"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Белая кофейная чашка 220 мл с блюдцем",
    cells: ["220 мл (чашка + блюдце)", "$0,45 · $0,40 · $0,35 / пара", "200–999 · 1 000–4 999 · ≥5 000 пар", "Кафе, кофейни и гостиницы"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Белые фарфоровые чашки эспрессо 90 мл с блюдцем по тоннам",
    cells: ["90 мл белый фарфор", "$808,80 · $779,40 · $735,30 / тонна", "1–27 · 28–99 · ≥100 тонн", "Дистрибьюторы HoReCa и кофеен"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Чёрная подарочная кружка 450 мл в коробке (Зодиак)",
    cells: ["450 мл в подарочной коробке", "$0,52 · $0,51 · $0,49 / шт.", "200–499 · 500–999 · ≥1 000 шт.", "Корпоративные подарки и ритейл"],
  },
];

const horecaPlateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Белые рифлёные рамекины / соусники (9 и 10 см)",
    cells: ["9 см · 10 см", "$0,10–$0,12 / шт.", "≥200 шт.", "Подача соусов и десертов в кафе"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Белые гладкие и секционные тарелки (16,5 и 20 см)",
    cells: ["16,5 см · 20 см", "$0,17–$0,23 / шт.", "≥200 шт.", "Столовые, фастфуд и эконом-опт"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Белые рельефные фарфоровые тарелки и салатники HoReCa",
    cells: ["20,6 см · 25,9 см", "$0,22 · $0,42 / шт.", "≥200 шт.", "Профессиональная посуда ресторанов"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "Квадратные белые тарелки с ажурным бортом (19 и 27 см)",
    cells: ["19 см · 27 см", "$0,32–$0,56 / шт.", "≥200 шт.", "Банкетная подача и витрины"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Белая глянцевая обеденная тарелка 23,5 см",
    cells: ["23,5 см круглая", "$0,38 · $0,36 · $0,34 / шт.", "200–999 · 1 000–4 999 · ≥5 000 шт.", "Стандарт для кафе и столовых"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Фарфоровая ресторанная тарелка 26,9 см (5 форм)",
    cells: ["26,9 см", "$0,51 / шт.", "≥200 шт.", "Рестораны, гостиницы и кейтеринг"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Белый гостиничный фарфор HoReCa микс по тоннам",
    cells: ["Тарелки, миски и блюда", "$460 · $450 · $435 / тонна", "1–27 · 28–99 · ≥100 тонн", "Крупные оптовые базы HoReCa"],
  },
];

const faqs = [
  {
    q: "Какой минимальный заказ на керамические кружки оптом в коробках по 60 штук?",
    a: "Ассорти-кружки 12 oz (350–400 мл) в мастер-коробках по 60 штук доступны от 6 коробок ($16,10/коробка), со снижением цены до $14,60 (40–99 коробок), $13,40 (100–999 коробок) и $12,70/коробка при заказе от 1 000 коробок. Поштучные рельефные кружки 300–350 мл начинаются от 200 штук.",
  },
  {
    q: "Подходят ли ваши белые фарфоровые тарелки для посудомоечных машин и микроволновых печей в ресторанах?",
    a: "Условия эксплуатации зависят от конкретного артикула, глазури и наличия металлического декора. Перед крупным заказом для HoReCa запросите спецификацию по выбранным кодам и, при необходимости, закажите образцы для проверки штабелирования, прочности края и совместимости с профессиональными посудомойками.",
  },
  {
    q: "Можно ли скомбинировать тяжёлые белые тарелки и лёгкие коробки с кружками в одном контейнере?",
    a: "Да — это самый выгодный способ загрузки 20GP или 40HQ контейнера: тяжёлые белые тарелки размещаются в нижнем ярусе с учётом допустимой грузоподъёмности, а объёмные коробки по 60 кружек заполняют верхнее пространство.",
  },
  {
    q: "Возможна ли печать логотипа или индивидуальный цвет на кружках и тарелках?",
    a: "Готовый сток и контрактное производство (OEM/ODM) — два отдельных направления. Опубликованные стоковые цены не включают нанесение логотипа. Если вам нужна повторяемая линейка для сети ресторанов или корпоративного бренда, отправьте макет, желаемый объём и модель — мы подготовим расчёт OEM/ODM и план образцов.",
  },
  {
    q: "Какую документацию по качеству предоставляет JOZING?",
    a: "На сайте доступны оригинальные PDF-протоколы 2023 года на имя Xiamen Jozing Industrial Co., Ltd.: SGS ISO 6486-1 (CANHG2307611901) и ZTS EU 84/500/EEC (ZTS23090909ZRCR1). Они подтверждают результаты испытаний конкретных образцов 2023 года; для оформления деклараций соответствия в РФ/ЕАЭС уточните у вашего брокера необходимость тестирования образцов из отгружаемой партии.",
  },
];

function buildRowWa(code: string) {
  const msg = `Здравствуйте JOZING, нужен оптовый прайс и упаковка по коду ${code} (страница jozing.com${pagePath}). Город/порт: ___ / Количество: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function RussianKruzhkiTarelkiPage() {
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateItems = horecaPlateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...mugItems, ...plateItems];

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
          { "@type": "ListItem", position: 3, name: "Кружки и белые тарелки HoReCa", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Керамические кружки оптом и белые тарелки для ресторанов и HoReCa — JOZING",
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
          <span>Склад в Чаочжоу (Китай) · Кружки коробками по 60 шт. и белая посуда для ресторанов (HoReCa)</span>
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
            <span>CERAMICS · HORECA &amp; ОПТ</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Навигация кружки и тарелки">
            <Link href="/ru/posuda-optom-iz-kitaya/">Посуда оптом из Китая</Link>
            <Link href={pagePath} aria-current="page">
              Кружки и тарелки HoReCa
            </Link>
            <Link href="/ru/posuda-optom-kazakhstan-almaty/">Казахстан и СНГ</Link>
            <Link href="/oem-odm/custom-ceramic-mugs/" lang="en">
              OEM Кружки (EN)
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Получить расчёт →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>КРУЖКИ ОПТОМ ДЁШЕВО · БЕЛАЯ ФАРФОРОВАЯ ПОСУДА ДЛЯ РЕСТОРАНОВ</span>
          <h1>Керамические кружки оптом в коробках и белые тарелки для ресторанов и HoReCa</h1>
          <p>
            Поставляем со склада в Чаочжоу готовые коробки по 60 керамических кружек 12 oz от{" "}
            <strong>$12,70/коробка (от 1 000 коробок)</strong>, рельефные кружки 300–350 мл от{" "}
            <strong>$0,21/шт.</strong>, а также белые фарфоровые тарелки для кафе, столовых и ресторанов от{" "}
            <strong>$0,17/шт.</strong> и гостиничный фарфор по тоннам.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Запросить актуальный прайс и фото в WhatsApp
            </a>
            <a href="#mugs-table" className={styles.secondaryButton}>
              Смотреть цены на кружки и тарелки ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Каталог 2026 (PDF)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>60 кружек / коробка</strong>
              <span>От $16,10 (6–39 кор.) до $12,70 (≥1 000 коробок)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Белые тарелки от $0,17</strong>
              <span>Фиксированные диаметры от 16,5 см до 26,9 см</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Микс в 20GP / 40HQ</strong>
              <span>Тарелки внизу + коробки с кружками сверху</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Сток + OEM / ODM</strong>
              <span>Отгрузки готового стока и производство под бренд</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={mugItems[0].product.image}
            alt="Керамические кружки оптом в коробках по 60 штук и белые фарфоровые тарелки для ресторанов от JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Кружки и белая посуда в наличии:</strong> подтверждаем количество в коробке, CBM и свежие фото
            партии до оплаты.
          </figcaption>
        </figure>
      </section>

      <section id="mugs-table" className={styles.section}>
        <h2>1. Керамические кружки оптом (60 шт./коробка), кофейные пары и подарочные кружки</h2>
        <p>
          Сравните оптовые цены в USD за коробку, штуку, кофейную пару или тонну для магазинов фиксированных цен,
          кофеен, подарочного ритейла и маркетплейсов.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Позиция и код SKU</th>
                <th scope="col">Объём / Упаковка</th>
                <th scope="col">Прайс каталога (USD)</th>
                <th scope="col">MOQ / Шкалы</th>
                <th scope="col">Назначение</th>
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
      </section>

      <section id="horeca-plates" className={styles.section}>
        <h2>2. Белые фарфоровые и керамические тарелки оптом для ресторанов и HoReCa</h2>
        <p>
          Подберите ходовые диаметры от 9 см рамекинов до 26,9 см основных ресторанных тарелок либо выгодный
          гостиничный микс по тоннам.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Позиция и код SKU</th>
                <th scope="col">Диаметр / Формат</th>
                <th scope="col">Прайс каталога (USD)</th>
                <th scope="col">MOQ / Шкалы</th>
                <th scope="col">Применение</th>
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
        <p className={styles.disclaimer}>
          <strong>Важно:</strong> цены приведены по опубликованному каталогу для указанной единицы продажи и
          минимальной партии. Наличие на складе, вес коробок, кубатура (CBM) и стоимость доставки подтверждаются в
          персональном расчёте.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>3. Вопросы по закупке кружек и посуды для ресторанов</h2>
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
            <span className={styles.eyebrow}>ОПТОВЫЙ РАСЧЁТ · КРУЖКИ И ТАРЕЛКИ HORECA</span>
            <h2>Получите спецификацию, фото и расчёт сборного контейнера</h2>
            <p>
              Укажите коды кружек и белых тарелок, количество коробок или штук и город доставки — мы подготовим
              упаковочный лист и варианты погрузки.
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
              Связанные страницы: <Link href="/ru/posuda-optom-iz-kitaya/">Сток посуды оптом по тоннам</Link> ·{" "}
              <Link href="/ru/posuda-optom-kazakhstan-almaty/">Поставки в Алматы, Казахстан и СНГ</Link> ·{" "}
              <Link href="/factory/test-reports/">Отчёты SGS и ZTS</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="ru"
              initialProduct="Кружки оптом (60 шт./кор.) и белые тарелки для ресторанов"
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
            <Link href="/ru/posuda-optom-kazakhstan-almaty/">Казахстан и СНГ</Link>
            <Link href="/stock/ceramic-mug-cup/" lang="en">
              Bulk Mugs (EN)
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
        aria-label="Написать JOZING в WhatsApp"
      >
        <b>WA</b>
        <span>Прайс в WhatsApp</span>
      </a>
    </main>
  );
}
