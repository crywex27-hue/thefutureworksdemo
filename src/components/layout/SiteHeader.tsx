"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TheFutureWorksLogo } from "@/components/brand/TheFutureWorksLogo";
import { Icon } from "@/components/ui/Icon";
import { BUSINESS_FACTS } from "@/data/business-facts";
const NAV_ITEMS = [
  { href: "/candidates", label: "Candidates" },
  { href: "/employers", label: "Employers" },
  { href: "/vacancies", label: "Vacancies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);
  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }
    const updateScrolledState = () => {
      setScrolled(window.scrollY > 24);
    };
    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, {
      passive: true,
    });
    return () => {
      window.removeEventListener("scroll", updateScrolledState);
    };
  }, [isHome]);
  const headerClassName = [
    "site-header",
    isHome ? "site-header--home" : "",
    isHome && scrolled ? "site-header--home-scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={headerClassName}>
        <div className="container nav-shell">
          <TheFutureWorksLogo
            variant="navbar"
            href="/"
            label="thefutureworks home"
          />
          <nav
            className={`nav-menu ${open ? "nav-menu--open" : ""}`}
            id="primary-nav"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const current =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="nav-actions">
            <a
              className="phone-link"
              href={`tel:${BUSINESS_FACTS.contact.phoneHref}`}
            >
              <Icon name="phone" size={17} />
              <span>024 7615 8815</span>
            </a>
            <Link
              className="button button--candidate nav-cta"
              href="/vacancies"
            >
              Find jobs
              <Icon name="arrow" size={17} />
            </Link>
            <button
              className="menu-toggle"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-controls="primary-nav"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      {open ? (
        <button
          className="nav-scrim"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}