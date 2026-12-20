"use client";

import { useState, type FormEvent } from "react";
import shared from "./ContentPage.module.css";
import styles from "./ContentForms.module.css";

const subjects = ["Customer Care", "Returns", "Media Enquiries", "Careers", "General", "Order information"];

/** Gravity Forms "Contact Senso" form — validated and acknowledged client-side only, nothing is sent. */
export default function ContentContactForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const next = {
      emailMissing: !email,
      email: Boolean(email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      message: !message,
    };
    setErrors(next);
    if (!next.emailMissing && !next.email && !next.message) setSent(true);
  };

  if (sent) {
    return (
      <div className={styles.confirmation} role="status">
        Thanks for contacting us! We will get in touch with you shortly.
      </div>
    );
  }

  return (
    <form className={styles.gform} onSubmit={onSubmit} noValidate>
      {Object.values(errors).some(Boolean) && (
        <h2 className={styles.validationSummary} role="alert">
          There was a problem with your submission. Please review the fields below.
        </h2>
      )}
      <label className={styles.srOnly} htmlFor="contact-first">
        First name
      </label>
      <input id="contact-first" name="first" type="text" placeholder="First name" className={shared.input} autoComplete="given-name" />
      <label className={styles.srOnly} htmlFor="contact-last">
        Last name
      </label>
      <input id="contact-last" name="last" type="text" placeholder="Last name" className={shared.input} autoComplete="family-name" />
      <label className={styles.srOnly} htmlFor="contact-email">
        Email
      </label>
      <input
        id="contact-email"
        name="email"
        type="email"
        placeholder="Email"
        className={shared.input}
        autoComplete="email"
        aria-invalid={errors.email || errors.emailMissing || undefined}
        required
      />
      {errors.emailMissing && <p className={styles.validation}>This field is required.</p>}
      {errors.email && (
        <p className={styles.validation}>The email address entered is invalid, please check the formatting (e.g. email@domain.com).</p>
      )}
      <label className={styles.srOnly} htmlFor="contact-phone">
        Phone
      </label>
      <input id="contact-phone" name="phone" type="tel" placeholder="Phone" className={shared.input} autoComplete="tel" />
      <label className={styles.srOnly} htmlFor="contact-subject">
        Subject
      </label>
      <select id="contact-subject" name="subject" defaultValue="" className={`${shared.input} ${styles.select}`}>
        <option value="">Subject</option>
        {subjects.map((subject) => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </select>
      <label className={styles.srOnly} htmlFor="contact-message">
        Message
      </label>
      <textarea
        id="contact-message"
        name="message"
        placeholder="Message"
        rows={10}
        className={`${shared.input} ${styles.textarea}`}
        aria-invalid={errors.message || undefined}
        required
      />
      {errors.message && <p className={styles.validation}>This field is required.</p>}
      <div className={styles.copyRow}>
        <input id="contact-copy" name="copy" type="checkbox" className={shared.checkbox} />
        <label htmlFor="contact-copy" className={shared.checkboxLabel}>
          Send me a copy of the message
        </label>
      </div>
      <div className={styles.footer}>
        <button type="submit" className={`${shared.button} ${styles.submit}`}>
          Submit
        </button>
      </div>
    </form>
  );
}
