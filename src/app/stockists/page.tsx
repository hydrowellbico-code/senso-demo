import type { Metadata } from "next";
import ContentBreadcrumb from "@/components/ContentBreadcrumb";
import shared from "@/components/ContentPage.module.css";
import ContentStockists from "@/components/ContentStockists";
import styles from "./page.module.css";

export const metadata: Metadata = { title: { absolute: "Stockists - Senso" } };

export default function StockistsPage() {
  return (
    <div className={shared.page}>
      <section className={styles.section}>
        <div className={shared.row}>
          <ContentBreadcrumb current="Stockists" />
        </div>
        <div className={shared.row}>
          <div className={styles.heading}>
            <h2>Stockists</h2>
          </div>
          <ContentStockists />
        </div>
      </section>
    </div>
  );
}
