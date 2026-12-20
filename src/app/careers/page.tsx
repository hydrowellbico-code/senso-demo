import type { Metadata } from "next";
import ContentBreadcrumb, { ContentClearLine } from "@/components/ContentBreadcrumb";
import ContentCardSlider from "@/components/ContentCardSlider";
import cards from "@/components/ContentCards.module.css";
import shared from "@/components/ContentPage.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = { title: { absolute: "Careers - Apply for Fashion Internships Sydney | SENSO" } };

/** Open positions, in the order the live slider starts on. "Apply" opens a pre-filled email like the original. */
const jobs = [
  {
    title: "Boutique Manager",
    subject: "Boutique Manager",
    text: "SENSO is looking for a Boutique Manager to join our small, friendly & hardworking team. You will be responsible for our Paddington Boutique and Concession in David Jones Elizabeth Street. Previous experience in retail is essential. The successful candidate will possess strong communication and customer service skills, attention to detail and a positive attitude. If you meet the outlined criteria, please apply within.",
  },
  {
    title: "Fashion Head Office Internship | Sydney",
    subject: "Head Office Intern",
    text: "We're looking for hard working, enthusiastic interns with a great work ethic & attention to detail to help out in our busy Surry Hills head office.  If you think you've got what it takes and are looking for some hands on experience in the fashion industry, please apply within.",
  },
  {
    title: "Accounting/Bookkeeping Internship | Sydney",
    subject: "Accounting Internship",
    text: "We're looking for an accounting intern to assist a professional CPA accountant on the job. A perfect opportunity for a student studying accounting or a fresh graduate to gain practical experience. The position has high expectations for diligence and consistent effort in learning. No prior experience required, 2 weekdays per week - 3 months minimum duration.",
  },
  {
    title: "Production Internship | Sydney",
    subject: "Production Internship",
    text: "We're looking for hard working, enthusiastic interns with a great work ethic & attention to detail to assist our Production Manager in our Surry Hills head office.  If you think you've got what it takes and are looking for some hands on experience in the fashion industry, please apply within.",
  },
  {
    title: "Casual Retail Stylist | David Jones Sydney",
    subject: "David Jones Retail Assistant",
    text: "We're looking for a casual Retail Stylist to look after the SENSO brand in David Jones Elizabeth Street & Bondi Junction. Must have availability on Monday and Friday. Previous experience in retail is essential and previous experience in footwear is an advantage, please apply within.",
  },
  {
    title: "Casual Retail Assistant | Sydney",
    subject: "Casual Retail Assistant",
    text: "SENSO is hiring experienced Casual Retail Assistants, with positions available in our Paddington boutique and Sydney CBD. Previous experience in retail is essential. The successful candidate will possess strong communication and customer service skills, attention to detail and a positive attitude. If you meet the outlined criteria, please apply within.",
  },
  {
    title: "Graphic Design Internship | Sydney",
    subject: "Graphic Design Intern",
    text: "We're looking for Graphic Design interns to join our small, friendly team. The role will vary but will mainly consist of assisting with photographing and deep-etching products for our eboutique, assisting with digital content design and creating and managing EDM/promotional collateral.  You will be taught all skills needed by our team, however a basic understanding of tasks is favourable.",
  },
];

export default function CareersPage() {
  return (
    <div className={shared.page}>
      <ContentClearLine />
      <div className={shared.row}>
        <ContentBreadcrumb current="Careers" />
      </div>
      <div className={styles.intro}>
        <h1>Careers</h1>
        <p aria-hidden="true">&nbsp;</p>
      </div>
      <section className={cards.section}>
        <ContentCardSlider label="Open positions">
          {jobs.map((job) => (
            <div key={job.title} className={cards.card}>
              <div className={cards.cardSection}>
                <h3 className={cards.cardTitle}>{job.title}</h3>
                <p className={cards.cardText}>{job.text}</p>
                <a
                  href={`mailto:enquiries@senso.com.au?subject=${encodeURIComponent(job.subject)}`}
                  className={cards.moreLink}
                  title="Apply"
                >
                  Apply
                </a>
              </div>
            </div>
          ))}
        </ContentCardSlider>
      </section>
    </div>
  );
}
