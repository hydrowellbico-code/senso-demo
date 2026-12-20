"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import shared from "./ContentPage.module.css";
import styles from "./ContentAccountForms.module.css";

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** WooCommerce login + guest/register boxes. Nothing is sent anywhere: submitting only shows an inline message. */
export default function ContentAccountForms() {
  const [login, setLogin] = useState<{ ok: boolean; text: string } | null>(null);
  const [guest, setGuest] = useState<{ ok: boolean; text: string } | null>(null);

  const onLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("username") ?? "");
    const password = String(data.get("password") ?? "");
    if (!email.trim() || !password) {
      setLogin({ ok: false, text: "Please enter your email address and password." });
      return;
    }
    setLogin({ ok: true, text: "Thanks! Account sign-in is not available in this preview, so no details were sent." });
  };

  const onGuest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    if (!isEmail(email)) {
      setGuest({ ok: false, text: "Please provide a valid email address." });
      return;
    }
    setGuest({ ok: true, text: "Thanks! You can continue to checkout as a guest from your shopping bag." });
  };

  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.col}>
          <div className={styles.box}>
            <h6 className={styles.heading}>Have an account?</h6>
            <p>Please log in to your account using the form below. </p>
            {login && (
              <p className={login.ok ? shared.notice : styles.error} role="status">
                {login.text}
              </p>
            )}
            <form onSubmit={onLogin} noValidate>
              <label htmlFor="account-username" className={styles.srOnly}>
                Email address
              </label>
              <input
                id="account-username"
                name="username"
                type="text"
                placeholder="Email address"
                autoComplete="username"
                className={styles.control}
              />
              <label htmlFor="account-password" className={styles.srOnly}>
                Password
              </label>
              <input
                id="account-password"
                name="password"
                type="password"
                placeholder="Password"
                autoComplete="current-password"
                className={styles.control}
              />
              <div className={styles.actions}>
                <Link href="/my-account/" className={shared.linkUnderline}>
                  Forgot your password?
                </Link>
                <button type="submit" className={shared.button}>
                  Sign in
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className={styles.col}>
          <div className={styles.box}>
            <h6 className={styles.heading}>New Customer</h6>
            <p>Enter your email address to proceed to checkout as a guest.</p>
            {guest && (
              <p className={guest.ok ? shared.notice : styles.error} role="status">
                {guest.text}
              </p>
            )}
            <form onSubmit={onGuest} noValidate>
              <label htmlFor="account-email" className={styles.srOnly}>
                Email address
              </label>
              <input
                id="account-email"
                name="email"
                type="email"
                placeholder="Email address"
                autoComplete="email"
                className={styles.control}
              />
              <div className={styles.checkboxField}>
                <input type="checkbox" id="sign-up-updates" name="sign-up-updates" className={shared.checkbox} />
                <label htmlFor="sign-up-updates" className={shared.checkboxLabel}>
                  Sign up for news and updates.
                </label>
              </div>
              <p className={styles.newsletter}>
                <label>
                  <input type="checkbox" name="newsletter" defaultChecked className={styles.hiddenCheckbox} /> <span>Stay up to date with Senso</span>
                </label>
              </p>
              <div className={styles.actionsEnd}>
                <button type="submit" className={shared.button}>
                  Next
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
