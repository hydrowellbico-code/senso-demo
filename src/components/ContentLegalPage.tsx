import type { LegalPage } from "@/data/pages/legal";
import ContentLayout, { ContentLinksWidget, importantLinks } from "./ContentLayout";
import styles from "./ContentPage.module.css";

/** Long-form policy page: breadcrumb, title, captured rich text and the "Important Links" sidebar. */
export default function ContentLegalPage({ page }: { page: LegalPage }) {
  return (
    <ContentLayout crumb={page.title} title={page.title} sidebar={<ContentLinksWidget title="Important Links" links={importantLinks} />}>
      <div className={styles.rich} dangerouslySetInnerHTML={{ __html: page.html }} />
    </ContentLayout>
  );
}
