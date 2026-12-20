import Link from "next/link";
import styles from "./ContentPage.module.css";

type Props = {
  /** Current page label, e.g. "Our Story". */
  current: string;
};

/** "HOME > CURRENT" trail used at the top of every CMS page. */
export default function ContentBreadcrumb({ current }: Props) {
  return (
    <nav aria-label="Breadcrumb">
      <ul className={styles.breadcrumbs}>
        <li>
          <Link href="/" title="Senso" className={styles.linkUnderline}>
            Home
          </Link>
        </li>
        <li aria-current="page">{current}</li>
      </ul>
    </nav>
  );
}

/** The thin rule (hr.clear-line) under the main navigation, shown on desktop only. */
export function ContentClearLine() {
  return (
    <div className={styles.row}>
      <hr className={styles.clearLine} />
    </div>
  );
}
