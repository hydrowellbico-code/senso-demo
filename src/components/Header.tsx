"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MAIN_NAV, type MegaPanelId } from "@/lib/navigation";
import MegaMenu from "./MegaMenu";
import MiniCart from "./MiniCart";
import MobileMenu from "./MobileMenu";
import { BarsIcon, HeartIcon, SearchIcon, SearchIconThin } from "./SiteIcons";
import SocialLinks from "./SocialLinks";
import styles from "./Header.module.css";

export default function Header() {
  const [panel, setPanel] = useState<MegaPanelId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close menus after client-side navigation
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setPanel(null);
    setMenuOpen(false);
  }

  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // app.js hides the mega menu 50ms after the pointer leaves the nav / panel area
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openPanel = (id: MegaPanelId | null) => {
    clearTimeout(closeTimer.current);
    setPanel(id);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setPanel(null), 50);
  };

  return (
    <header className={styles.header}>
      {/* Black announcement bar */}
      <div className={styles.top}>
        <div className={`container ${styles.topRow}`}>
          <div className={styles.topBar}>FREE SHIPPING WORLDWIDE (EXCLUSIONS APPLY)</div>
          <div className={styles.topLinks}>
            <ul className={styles.topMenu}>
              <li>
                <Link href="/contact-senso/" title="Help?">
                  Help?
                </Link>
              </li>
              <li>
                <Link href="/my-account/" title="Sign in">
                  Sign in
                </Link>
              </li>
            </ul>
            <SocialLinks className={styles.topSocial} itemClassName={styles.topSocialLink} iconClassName={styles.topSocialIcon} />
          </div>
        </div>
        {/* Advanced Woo Search bar (mobile only) */}
        <form className={styles.mobileSearch} action={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/search/`} method="get" role="search">
          <label className="sr-only" htmlFor="mobile-search">
            Search
          </label>
          <button type="submit" className={styles.mobileSearchButton}>
            <SearchIconThin className={styles.mobileSearchIcon} />
            <span className="sr-only">Search</span>
          </button>
          <input id="mobile-search" type="search" name="s" placeholder="Search" autoComplete="off" className={styles.mobileSearchField} />
        </form>
      </div>

      {/* Search / logo / wishlist + cart */}
      <div className={styles.middle}>
        <div className={`container ${styles.middleRow}`}>
          <div className={styles.menuToggleCol}>
            <button
              type="button"
              className={styles.menuToggle}
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <BarsIcon className={styles.menuIcon} />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
          <div className={styles.searchCol}>
            <form className={styles.search} action={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/search/`} method="get" role="search">
              <label className="sr-only" htmlFor="site-search">
                Search site
              </label>
              <input id="site-search" type="search" name="s" placeholder="Search site" className={styles.searchField} />
              <button type="submit" className={styles.searchButton}>
                <SearchIcon className={styles.searchIcon} />
                <span className="sr-only">Search</span>
              </button>
            </form>
          </div>
          <div className={styles.logoCol}>
            <Link href="/" className={styles.logo} title="Senso">
              <img src="/senso-demo/img/site/2018/10/senso-logo.svg" alt="Senso" width={200} height={41} />
            </Link>
          </div>
          <div className={styles.rightCol}>
            <div className={styles.headRight}>
              <div className={styles.wishlist}>
                <Link href="/wishlist/" title="Wishlist">
                  <HeartIcon className={styles.heartIcon} />
                  <span className="sr-only">Wishlist</span>
                </Link>
              </div>
              <div className={styles.cartCol}>
                <MiniCart />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation + mega menu */}
      <div className={styles.navArea} onMouseLeave={scheduleClose} onMouseEnter={() => clearTimeout(closeTimer.current)}>
        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {MAIN_NAV.map((item) => (
              <li
                key={item.label}
                className={styles.navItem}
                onMouseEnter={() => openPanel(item.panel ?? null)}
              >
                <Link
                  href={item.href}
                  className="hover-line"
                  aria-haspopup={item.panel ? "true" : undefined}
                  aria-expanded={item.panel ? panel === item.panel : undefined}
                  onFocus={() => openPanel(item.panel ?? null)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MegaMenu active={panel} onNavigate={() => setPanel(null)} />
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
