"use client";

import { useEffect, useState } from "react";
import styles from "./quote-list.module.css";

export type QuoteListItem = {
  code: string;
  name: string;
  slug: string;
  price?: string;
  moq?: string;
  qty: string;
};

const STORAGE_KEY = "jozing_quote_list_v1";
const CHANGE_EVENT = "jozing:quote-list-changed";
const OPEN_EVENT = "jozing:quote-list-open";
const MAX_ITEMS = 20;

function readList(): QuoteListItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is QuoteListItem =>
        Boolean(item && typeof item.code === "string" && typeof item.name === "string" && typeof item.slug === "string"),
    );
  } catch {
    return [];
  }
}

function writeList(items: QuoteListItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_ITEMS)));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore private-mode storage errors cleanly.
  }
}

export function QuoteAddButton({
  item,
  variant = "card",
}: {
  item: Omit<QuoteListItem, "qty">;
  variant?: "card" | "detail";
}) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const sync = () => setAdded(readList().some((entry) => entry.code === item.code));
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [item.code]);

  function handleClick() {
    const current = readList();
    if (current.some((entry) => entry.code === item.code)) {
      if (variant === "detail") {
        window.dispatchEvent(new Event(OPEN_EVENT));
      } else {
        writeList(current.filter((entry) => entry.code !== item.code));
      }
      return;
    }
    const defaultQty = item.moq ? `MOQ: ${item.moq}` : "Confirm quantity";
    writeList([...current, { ...item, qty: defaultQty }]);
  }

  const className =
    variant === "detail"
      ? `${styles.detailBtn}${added ? ` ${styles.detailBtnAdded}` : ""}`
      : `${styles.cardBtn}${added ? ` ${styles.cardBtnAdded}` : ""}`;

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      aria-pressed={added}
      aria-label={added ? `${item.name} is in your quote list` : `Add ${item.name} to mixed-container quote list`}
    >
      {variant === "detail"
        ? added
          ? "✓ In Quote List (Open)"
          : "+ Add to Quote List"
        : added
          ? "✓ In Quote List"
          : "+ Quote List"}
    </button>
  );
}

export function QuoteListDrawer() {
  const [items, setItems] = useState<QuoteListItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => setItems(readList());
    const openDrawer = () => {
      sync();
      setOpen(true);
    };
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener(OPEN_EVENT, openDrawer);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener(OPEN_EVENT, openDrawer);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (items.length === 0) return null;

  function updateQty(code: string, qty: string) {
    writeList(items.map((item) => (item.code === code ? { ...item, qty: qty.slice(0, 80) } : item)));
  }

  function removeItem(code: string) {
    const next = items.filter((item) => item.code !== code);
    writeList(next);
    if (next.length === 0) setOpen(false);
  }

  function clearAll() {
    writeList([]);
    setOpen(false);
  }

  const summaryLines = items.map(
    (item, index) =>
      `${index + 1}. ${item.code} — ${item.name} | Qty: ${item.qty || "TBD"} | https://www.jozing.com/products/${item.slug}/`,
  );
  const fullBrief = [
    `Mixed-container wholesale quote shortlist (${items.length} SKUs):`,
    ...summaryLines,
    "Please confirm current stock availability, carton dimensions/CBM, gross weight and FOB/CIF quotation.",
  ]
    .join("\n")
    .slice(0, 1480);

  const productHeadline =
    items.length === 1
      ? `${items[0].code} - ${items[0].name}`
      : `Mixed container shortlist (${items.length} SKUs: ${items.map((i) => i.code).join(", ")})`.slice(0, 235);

  const contactHref = `/contact/?${new URLSearchParams({
    product: productHeadline,
    quantity: `${items.length} SKUs (see itemized quantities below)`,
    purchaseType: items.length > 1 ? "Mixed container" : "Ready stock",
    message: fullBrief,
  }).toString()}#rfq-form`;

  const whatsappHref = `https://wa.me/8617825907898?text=${encodeURIComponent(
    `Hello JOZING, please quote this ${items.length}-item wholesale shortlist:\n\n${summaryLines.join("\n")}\n\nPlease confirm availability, carton packing, CBM and FOB/CIF quote.`,
  )}`;

  return (
    <>
      <button
        type="button"
        className={styles.pill}
        onClick={() => setOpen(true)}
        aria-label={`Open mixed-container quote list with ${items.length} products`}
      >
        <span className={styles.badge}>{items.length}</span>
        <span>Quote List · Review &amp; Send ↑</span>
      </button>

      {open && (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-drawer-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className={styles.drawer}>
            <div className={styles.drawerHead}>
              <div>
                <h2 id="quote-drawer-title">Mixed-Container Quote Shortlist ({items.length})</h2>
                <p>Adjust quantities below, then send all SKU codes together to our export team.</p>
              </div>
              <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close quote list">
                ×
              </button>
            </div>

            <div className={styles.list}>
              {items.map((item) => (
                <div className={styles.row} key={item.code}>
                  <div className={styles.rowMeta}>
                    <a href={`/products/${item.slug}/`} onClick={() => setOpen(false)}>
                      {item.name}
                    </a>
                    <small>
                      {item.code}
                      {item.price ? ` · ${item.price}` : ""}
                      {item.moq ? ` · Min: ${item.moq}` : ""}
                    </small>
                  </div>
                  <input
                    type="text"
                    className={styles.qtyInput}
                    value={item.qty}
                    maxLength={80}
                    aria-label={`Target quantity for ${item.code}`}
                    placeholder="e.g. 500 pcs / 2 tons"
                    onChange={(event) => updateQty(item.code, event.target.value)}
                  />
                  <button type="button" className={styles.removeBtn} onClick={() => removeItem(item.code)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className={styles.drawerFoot}>
              <button type="button" className={styles.clearBtn} onClick={clearAll}>
                Clear shortlist
              </button>
              <div className={styles.footActions}>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.waLink}
                  data-inquiry-category="quote-shortlist-wa"
                >
                  Send list on WhatsApp ↗
                </a>
                <a href={contactHref} rel="nofollow" className={styles.submitLink} onClick={() => setOpen(false)}>
                  Send via Quote Form →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
