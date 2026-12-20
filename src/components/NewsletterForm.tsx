"use client";

import { useState } from "react";
import styles from "./NewsletterForm.module.css";

/** Gravity Forms newsletter sign-up — client-side only, replaced by a thank-you note on submit. */
export default function NewsletterForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p className={styles.thanks} role="status">
        Thank you for subscribing! Check your inbox for your 10% off code.
      </p>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        placeholder="Email address"
        autoComplete="email"
        className={`form-control form-control--lg ${styles.input}`}
      />
      <button type="submit" className={`button ${styles.button}`}>
        Sign up
      </button>
    </form>
  );
}
