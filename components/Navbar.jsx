"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE_CONFIG } from "@/js/siteData";
import { attachEscapeKeyHandler, isRouteActive } from "@/js/navigationLogic";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    return attachEscapeKeyHandler(menuOpen, () => setMenuOpen(false));
  }, [menuOpen]);

  return (
    <header className={styles.headerWrapper}>
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <p className={styles.topNotice}>
            <strong>{SITE_CONFIG.name}</strong> — {SITE_CONFIG.specialization}
          </p>
          <div className={styles.topContacts}>
            <a
              id="top-phone-link"
              href={SITE_CONFIG.phoneHref}
              className={styles.topLink}
            >
              Call: {SITE_CONFIG.phone}
            </a>
            <span className={styles.divider} aria-hidden="true">
              |
            </span>
            <a
              id="top-email-link"
              href={SITE_CONFIG.emailHref}
              className={styles.topLink}
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </div>

      <div className={styles.navBar}>
        <div className={`container ${styles.navInner}`}>
          <Link
            id="brand-logo-link"
            href="/"
            className={styles.brand}
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={SITE_CONFIG.emblemLogo}
              alt="Anuj Academy Emblem"
              width={48}
              height={48}
              className={styles.brandEmblem}
            />
            <span className={styles.brandTextGroup}>
              <span className={styles.brandTitle}>
                <span className={styles.brandFirst}>ANUJ</span>{" "}
                <span className={styles.brandSecond}>ACADEMY</span>
              </span>
              <span className={styles.brandTagline}>
                <span className={styles.taglineRed}>SOARING</span>{" "}
                <span className={styles.taglineBlack}>FOR</span>{" "}
                <span className={styles.taglineRed}>SUCCESS</span>
              </span>
            </span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Main Navigation">
            <ul className={styles.navList}>
              {NAV_LINKS.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      id={`nav-link-${item.label.toLowerCase()}`}
                      href={item.href}
                      className={`${styles.navLink} ${
                        active ? styles.navLinkActive : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.navActions}>
            <a
              id="header-call-btn"
              href={SITE_CONFIG.phoneHref}
              className={styles.callBadge}
            >
              <span className={styles.callIcon} aria-hidden="true">
                ☎
              </span>
              <span>{SITE_CONFIG.phone}</span>
            </a>
            <Link
              id="header-enquire-btn"
              href="/admissions/"
              className={`btnPrimary ${styles.desktopEnquireBtn}`}
            >
              Free Demo
            </Link>
            <button
              id="mobile-menu-toggle"
              type="button"
              className={styles.menuToggle}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav-drawer"
            className={styles.mobileDrawer}
            aria-label="Mobile Navigation"
          >
            <div className="container">
              <ul className={styles.mobileList}>
                {NAV_LINKS.map((item) => {
                  const active = isRouteActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`${styles.mobileLink} ${
                          active ? styles.mobileLinkActive : ""
                        }`}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className={styles.mobileFooterActions}>
                <Link
                  href="/admissions/"
                  className="btnPrimary"
                  onClick={() => setMenuOpen(false)}
                >
                  Book Free Demo
                </Link>
                <a href={SITE_CONFIG.phoneHref} className="btnSecondary">
                  Call {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
