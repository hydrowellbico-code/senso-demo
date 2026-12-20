"use client";

import { useEffect, useState } from "react";
import { AfterpayLogo } from "./SiteIcons";
import styles from "./AfterpayInfo.module.css";

const PERKS = [
  { img: "/senso-demo/img/site/2018/12/pay-overtime.webp", width: 58, height: 58, title: "Pay over time", text: "Pay in 4 simple installments over 8 weeks" },
  { img: "/senso-demo/img/site/2018/12/nohidden-fees.webp", width: 56, height: 56, title: "NO HIDDEN FEES", text: "100% interest-free. No extras. No catches." },
  { img: "/senso-demo/img/site/2018/12/noard-application.webp", width: 60, height: 56, title: "NO CARD APPLICATION", text: "No lengthy application. Instant approval online" },
];

/** "Shop now, pay later with afterpay  Find out more" + the #ap-cont info popup. */
export default function AfterpayInfo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <p className={styles.line}>
        Shop now, pay later with <AfterpayLogo className={styles.logo} />{" "}
        <button type="button" className={`link-underline ${styles.more}`} onClick={() => setOpen(true)}>
          Find out more
        </button>
      </p>

      {open ? (
        <>
          <div className={styles.overlay} onClick={() => setOpen(false)} aria-hidden="true" />
          <div className={styles.popup} role="dialog" aria-modal="true" aria-label="Afterpay">
            <button type="button" className={styles.close} onClick={() => setOpen(false)}>
              X<span className="sr-only"> Close</span>
            </button>
            <AfterpayLogo className={styles.popupLogo} />
            <h1 className={styles.popupTitle}>BUY NOW. PAY LATER. INTEREST-FREE.</h1>
            <ul className={styles.perks}>
              {PERKS.map((perk) => (
                <li key={perk.title}>
                  <img src={perk.img} alt="" width={perk.width} height={perk.height} />
                  <h6>{perk.title}</h6>
                  <p>{perk.text}</p>
                </li>
              ))}
            </ul>
            <p className={styles.zip}>
              Zip Pay. Minimum monthly repayments are required. A monthly account fee of $9.95 applies and is subject to change. Pay
              your closing balance in full by the due date each month and we&apos;ll waive the fee. Available to approved applicants
              only and subject to completion of satisfactory credit assessment. Other charges may be payable. Fees and charges subject
              to change. T&amp;Cs apply. Credit provided by ZipMoney Payments Pty Ltd (ABN 58 164 440 993), Australian Credit Licence
              Number 441878.
            </p>
            <div className={styles.bottom}>
              <p>
                Simply select Afterpay at checkout.
                <br />
                <a className="link-underline" href="http://www.afterpay.com.au/terms/" target="_blank" rel="noopener noreferrer">
                  Terms &amp; Conditions apply
                </a>
              </p>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
