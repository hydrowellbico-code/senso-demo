import type { Metadata } from "next";
import ContentContactForm from "@/components/ContentContactForm";
import ContentLayout from "@/components/ContentLayout";
import ContentSocialIcons from "@/components/ContentSocialIcons";
import shared from "@/components/ContentPage.module.css";

export const metadata: Metadata = { title: { absolute: "CONTACT | SENSO SHOES" } };

const offices = [
  { title: "Head Office - Australia", phone: "+61 2 9356 3339" },
  { title: "Office - UK", phone: "+44 208 964 8386" },
];

function Sidebar() {
  return (
    <aside className={shared.sidebar}>
      {offices.map((office) => (
        <div key={office.title} className={shared.widget}>
          <h4 className={shared.widgetTitle}>{office.title}</h4>
          <ul className={`${shared.widgetList} ${shared.widgetListTight}`}>
            <li>
              T: <a href={`tel:${office.phone.replace(/\s/g, "")}`} title={`Call ${office.title}`}>{office.phone}</a>
            </li>
            <li>
              <a className={shared.linkUnderline} href="mailto:enquiries@senso.com.au" title={`Email ${office.title}`}>
                enquiries@senso.com.au
              </a>
            </li>
          </ul>
        </div>
      ))}
      <div className={shared.widget}>
        <h4 className={shared.widgetTitle}>Find us on social</h4>
        <ContentSocialIcons />
      </div>
      {/* Empty image block the theme prints after the widgets. */}
      <div aria-hidden="true">&nbsp;</div>
    </aside>
  );
}

export default function ContactPage() {
  return (
    <ContentLayout crumb="Contact Senso" title="Contact Senso" sidebar={<Sidebar />}>
      <div className={shared.rich}>
        <p>We endeavour to respond to all enquiries within 24 hours, Monday to Friday.</p>
      </div>
      <ContentContactForm />
    </ContentLayout>
  );
}
