import type { Metadata } from "next";
import ContentAccountForms from "@/components/ContentAccountForms";
import { ContentClearLine } from "@/components/ContentBreadcrumb";
import shared from "@/components/ContentPage.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = { title: { absolute: "My Account - Senso" } };

/** Logged-out WooCommerce account page: the theme hides breadcrumb, title and sidebar for guests. */
export default function MyAccountPage() {
  return (
    // "woocommerce-account" mirrors the live body class: app-fix.css restyles every h2 on this page (see Footer.module.css).
    <div className={`${shared.page} woocommerce-account`}>
      <ContentClearLine />
      <div className={styles.wrap}>
        <h1 className={styles.srOnly}>My Account</h1>
        <ContentAccountForms />
      </div>
    </div>
  );
}
