import type { Metadata } from "next";
import ContentLayout from "@/components/ContentLayout";
import styles from "./page.module.css";

export const metadata: Metadata = { title: { absolute: "Sydney Boutique - Senso" } };

const hours = [
  ["Monday", "9.30 am – 5:30 pm"],
  ["Tuesday", "9.30 am – 5:30 pm"],
  ["Wednesday", "9.30 am – 5:30 pm"],
  ["Thursday", "9.30 am – 6 pm"],
  ["Friday", "9.30 am – 6 pm"],
  ["Saturday", "9.30 am – 6 pm"],
  ["Sunday", "10 am – 5.30 pm"],
];

function Details() {
  return (
    <>
      <section className={styles.hours}>
        <table className={styles.table}>
          <tbody>
            {hours.map(([day, time]) => (
              <tr key={day}>
                <td>{day}</td>
                <td>{time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className={styles.address}>
        <h4>22 Glenmore Rd, Paddington NSW 2021</h4>
        <div>
          Phone: <a href="tel:+61280909430">(02) 8090 9430</a>
        </div>
      </section>
    </>
  );
}

export default function SydneyBoutiquePage() {
  return (
    <ContentLayout
      crumb="Sydney Boutique"
      title="Sydney Boutique"
      sidebar={<Details />}
      contentClassName={styles.content}
      asideClassName={styles.aside}
    >
      <img
        src="/senso-demo/img/site/2026/03/SYDNEY-BOUTIQUE-GIF-1024x683.webp"
        alt="SENSO Sydney boutique, 22 Glenmore Rd, Paddington"
        width={1024}
        height={683}
        className={styles.image}
      />
    </ContentLayout>
  );
}
