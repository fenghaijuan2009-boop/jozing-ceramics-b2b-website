import { stockCategories } from "./stock-categories";

export function StockMenu() {
  return <details name="jozing-header-menus" className="stock-menu">
    <summary>Ready Stock <span aria-hidden="true">⌄</span></summary>
    <div className="stock-submenu">
      <a className="stock-menu-all" href="/stock/">All Ready Stock →</a>
      <a href="/stock/catalog/">Compare products &amp; prices →</a>
      {stockCategories.filter(category => category.codes.length > 0).map(category => <a key={category.slug} href={`/stock/${category.slug}/`}>{category.name}</a>)}
    </div>
  </details>;
}
