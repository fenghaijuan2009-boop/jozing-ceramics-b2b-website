import Link from "next/link";
import { guides } from "./guide-data";
import styles from "./guide-directory.module.css";

export function GuideDirectory() {
  return <nav className={"shell " + styles.library} aria-labelledby="buyer-guides">
    <h2 id="buyer-guides">Ceramic tableware buying guides</h2>
    <ul>{guides.map(guide => <li key={guide.slug}>
      <Link href={`/guides/${guide.slug}/`} prefetch={false}>
        <span>{guide.title}</span><span aria-hidden="true">↗</span>
      </Link>
    </li>)}</ul>
  </nav>;
}
