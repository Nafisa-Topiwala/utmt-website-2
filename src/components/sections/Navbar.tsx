"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import utmtLogo from "@/assets/images/brand/utmt-logo.png";
import { Icon } from "@/components/icons/Icon";
import { navigation, type NavItem } from "@/content/navigation";
import styles from "./Navbar.module.css";

type IndicatorState = {
  visible: boolean;
  glowX: number;
  lineX: number;
  lineW: number;
  animate: boolean;
};

function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.label === "About Us") {
    return (
      pathname.startsWith("/about-us") ||
      pathname === "/reports/annual-reports" ||
      pathname === "/reports/registrations"
    );
  }
  if (item.label === "Our Programmes") {
    return pathname.startsWith("/our-programmes");
  }
  if (item.label === "Case Studies") {
    return pathname.startsWith("/case-studies");
  }
  if (item.label === "Media") {
    return pathname.startsWith("/media") || pathname === "/reports/fcra-reports";
  }
  if (item.label === "Blog") {
    return pathname.startsWith("/blog");
  }
  if (item.label === "Contact Us") {
    return pathname.startsWith("/contact-us");
  }
  return false;
}

function isSubItemActive(subHref: string, pathname: string, currentHash: string): boolean {
  if (subHref.includes("#")) {
    const [targetPath, targetHash] = subHref.split("#");
    return pathname === targetPath && currentHash === `#${targetHash}`;
  }
  return pathname === subHref;
}

const DONATE_SHAPE_PATH =
  "M24 0H169A11 11 0 0 1 180 11V31Q180 34 177.5 36.5L166.5 46Q164 48 160.5 48H9A9 9 0 0 1 0 39V27Q0 24 2.2 21.5L17.8 2.5Q20 0 24 0Z";

function DonateCtaContent({ label }: { label: string }) {
  return (
    <>
      <svg
        className={`${styles.donateRipple} ${styles.donateRipple1}`}
        viewBox="0 0 180 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d={DONATE_SHAPE_PATH}
          fill="none"
          stroke="#FFB800"
          strokeWidth="2.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        className={`${styles.donateRipple} ${styles.donateRipple2}`}
        viewBox="0 0 180 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d={DONATE_SHAPE_PATH}
          fill="none"
          stroke="#FFB800"
          strokeWidth="2.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        className={`${styles.donateRipple} ${styles.donateRippleHover}`}
        viewBox="0 0 180 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d={DONATE_SHAPE_PATH}
          fill="none"
          stroke="#FFB800"
          strokeWidth="2.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        className={styles.donateBg}
        viewBox="0 0 180 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="nav-donate-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffca38" />
            <stop offset="55%" stopColor="#ffb600" />
            <stop offset="100%" stopColor="#ef9f00" />
          </linearGradient>
        </defs>
        <path d={DONATE_SHAPE_PATH} fill="url(#nav-donate-grad)" />
      </svg>
      <span className={styles.donateLabel}>
        {label}
        <Icon name="arrowUpRight" size={15} strokeWidth={2.2} className={styles.donateArrow} />
      </span>
    </>
  );
}

/**
 * Reusable global floating navigation bar for UTMT Society.
 * Matches the approved navbar mockup:
 * - Forest-green brand-shaped logo container with overlapping circular UTMT logo + wordmark
 * - Continuous warm ivory navigation strip with dropdowns
 * - Prominent honey-yellow brand-shaped Donate Now CTA
 * - Sticky compact mode on scroll & accessible mobile drawer
 */
export function Navbar() {
  const pathname = usePathname() ?? "/";
  const [currentHash, setCurrentHash] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<IndicatorState>({
    visible: false,
    glowX: 0,
    lineX: 0,
    lineW: 0,
    animate: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const indicatorLayerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const hasMeasuredRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  const activeItem = navigation.items.find((item) => isNavItemActive(item, pathname)) ?? null;
  const activeLabel = activeItem?.label ?? null;

  useEffect(() => {
    const syncHash = () => {
      setCurrentHash(window.location.hash || "");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    window.addEventListener("utmt:hashchange", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
      window.removeEventListener("utmt:hashchange", syncHash);
    };
  }, [pathname]);

  const measureIndicator = useCallback(
    (allowAnimate: boolean) => {
      const layer = indicatorLayerRef.current;
      const labelEl = activeLabel ? labelRefs.current[activeLabel] : null;
      if (!layer || !labelEl) {
        setIndicator((prev) => (prev.visible ? { ...prev, visible: false, animate: allowAnimate } : prev));
        return;
      }
      const layerRect = layer.getBoundingClientRect();
      const labelRect = labelEl.getBoundingClientRect();
      if (labelRect.width <= 0) return;

      const lineX = labelRect.left - layerRect.left;
      const lineW = labelRect.width;
      const glowX = lineX + lineW / 2;

      setIndicator({
        visible: true,
        glowX,
        lineX,
        lineW,
        animate: allowAnimate,
      });
    },
    [activeLabel]
  );

  useLayoutEffect(() => {
    const shouldAnimate = hasMeasuredRef.current;
    measureIndicator(shouldAnimate);
    if (activeLabel) {
      hasMeasuredRef.current = true;
    }
  }, [activeLabel, measureIndicator, scrolled]);

  useEffect(() => {
    const onResize = () => measureIndicator(false);
    window.addEventListener("resize", onResize);

    let active = true;
    document.fonts?.ready.then(() => {
      if (active) measureIndicator(false);
    });

    const layer = indicatorLayerRef.current;
    const ro = layer ? new ResizeObserver(() => measureIndicator(false)) : null;
    if (layer && ro) ro.observe(layer);

    return () => {
      active = false;
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, [measureIndicator]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (label: string) => {
    clearCloseTimer();
    setOpenDropdown(label);
  };

  const scheduleCloseMenu = (label: string) => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown((curr) => (curr === label ? null : curr));
      closeTimerRef.current = null;
    }, 180);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={[styles.header, scrolled && styles.scrolled].filter(Boolean).join(" ")}
    >
      <div className={`container ${styles.container}`}>
        <div className={styles.bar}>
          {/* Decorative feathered backdrop blur layer (appears on scroll, behind all navbar elements) */}
          <span className={styles.barBackdrop} aria-hidden="true" />

          {/* Left: Forest-green brand-shaped logo container */}
          <Link
            href={navigation.brand.homeHref}
            className={styles.brand}
            aria-label={navigation.brand.ariaLabel}
            onClick={() => {
              setOpenDropdown(null);
              setMobileOpen(false);
              if (window.location.pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <svg
              className={styles.brandBg}
              viewBox="0 0 260 60"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="nav-brand-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#4f692f" />
                  <stop offset="52%" stopColor="#3b5322" />
                  <stop offset="100%" stopColor="#283d19" />
                </linearGradient>
              </defs>
              <path
                d="M27 1.5H218Q226 1.5 230.5 8.5L257.5 52Q260.5 57.5 254 58.5H12Q3 58.5 1.5 51Q0.5 46 3.5 41L19.5 8.5Q22.5 1.5 27 1.5Z"
                fill="url(#nav-brand-grad)"
                stroke="#f8f4e9"
                strokeWidth="1.6"
                strokeOpacity="0.92"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <span className={styles.logoBadge}>
              <Image
                src={utmtLogo}
                alt=""
                fill
                sizes="(max-width: 760px) 64px, 76px"
                priority
                className={styles.logoImg}
              />
            </span>

            <span className={styles.brandDivider} aria-hidden="true" />

            <span className={styles.wordmark}>
              {navigation.brand.lines.map((line) => (
                <span key={line} className={styles.wordmarkLine}>
                  {line}
                </span>
              ))}
            </span>
          </Link>

          {/* Center + Right: Continuous warm ivory strip housing links & Donate Now */}
          <div className={styles.strip}>
            {/* Cropped glow & bottom golden underline layer — never clips dropdowns */}
            <div ref={indicatorLayerRef} className={styles.indicatorLayer} aria-hidden="true">
              <span
                className={[
                  styles.activeGlow,
                  indicator.visible && styles.indicatorVisible,
                  indicator.animate && styles.indicatorAnimate,
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{
                  transform: `translate3d(calc(${indicator.glowX}px - 50%), -50%, 0)`,
                }}
              />
              <span
                className={[
                  styles.activeUnderline,
                  indicator.visible && styles.indicatorVisible,
                  indicator.animate && styles.indicatorAnimate,
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{
                  width: `${indicator.lineW}px`,
                  transform: `translate3d(${indicator.lineX}px, 0, 0)`,
                }}
              />
            </div>

            <nav className={styles.desktopNav} aria-label="Primary navigation">
              <ul className={styles.navList}>
                {navigation.items.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const isOpen = openDropdown === item.label;
                  const isCurrent = activeLabel === item.label;

                  return (
                    <li
                      key={item.label}
                      className={styles.navItem}
                      onMouseEnter={() => hasChildren && openMenu(item.label)}
                      onMouseLeave={() => hasChildren && scheduleCloseMenu(item.label)}
                    >
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            className={[
                              styles.navLink,
                              isOpen && styles.navLinkOpen,
                              isCurrent && styles.navLinkCurrent,
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            aria-expanded={isOpen}
                            aria-haspopup="true"
                            aria-current={isCurrent ? "true" : undefined}
                            onClick={() => {
                              clearCloseTimer();
                              setOpenDropdown(isOpen ? null : item.label);
                            }}
                          >
                            <span
                              ref={(el) => {
                                labelRefs.current[item.label] = el;
                              }}
                              className={styles.navLabelText}
                              data-text={item.label}
                            >
                              {item.label}
                            </span>
                            <Icon
                              name="chevronDown"
                              size={13}
                              strokeWidth={2}
                              className={[styles.chevron, isOpen && styles.chevronOpen]
                                .filter(Boolean)
                                .join(" ")}
                            />
                          </button>

                          {isOpen && (
                            <ul
                              className={styles.dropdown}
                              role="menu"
                              onMouseEnter={() => openMenu(item.label)}
                              onMouseLeave={() => scheduleCloseMenu(item.label)}
                            >
                              {item.children!.map((sub) => {
                                const isSubCurrent =
                                  !sub.external && isSubItemActive(sub.href, pathname, currentHash);
                                return (
                                  <li key={sub.label} role="none">
                                    {sub.external ? (
                                      <a
                                        href={sub.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        role="menuitem"
                                        className={styles.dropdownLink}
                                        onClick={() => {
                                          clearCloseTimer();
                                          setOpenDropdown(null);
                                        }}
                                      >
                                        {sub.label}
                                      </a>
                                    ) : (
                                      <Link
                                        href={sub.href}
                                        role="menuitem"
                                        aria-current={isSubCurrent ? "page" : undefined}
                                        className={[
                                          styles.dropdownLink,
                                          isSubCurrent && styles.dropdownLinkActive,
                                        ]
                                          .filter(Boolean)
                                          .join(" ")}
                                        onClick={() => {
                                          clearCloseTimer();
                                          setOpenDropdown(null);
                                          if (sub.href.includes("#")) {
                                            window.setTimeout(() => {
                                              window.dispatchEvent(new Event("utmt:hashchange"));
                                            }, 0);
                                          }
                                        }}
                                      >
                                        {sub.label}
                                      </Link>
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </>
                      ) : item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.navLink}
                        >
                          <span
                            ref={(el) => {
                              labelRefs.current[item.label] = el;
                            }}
                            className={styles.navLabelText}
                            data-text={item.label}
                          >
                            {item.label}
                          </span>
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          aria-current={isCurrent ? "page" : undefined}
                          className={[styles.navLink, isCurrent && styles.navLinkCurrent]
                            .filter(Boolean)
                            .join(" ")}
                          onClick={(e) => {
                            if (e.detail > 0) e.currentTarget.blur();
                          }}
                        >
                          <span
                            ref={(el) => {
                              labelRefs.current[item.label] = el;
                            }}
                            className={styles.navLabelText}
                            data-text={item.label}
                          >
                            {item.label}
                          </span>
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Far Right: Honey-yellow brand-shaped Donate Now CTA (always visible) */}
            {navigation.cta.external ? (
              <a
                href={navigation.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.donateBtn}
              >
                <DonateCtaContent label={navigation.cta.label} />
              </a>
            ) : (
              <Link href={navigation.cta.href} className={styles.donateBtn}>
                <DonateCtaContent label={navigation.cta.label} />
              </Link>
            )}

            {/* Mobile/Tablet Hamburger Toggle */}
            <button
              type="button"
              className={styles.menuBtn}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <Icon name={mobileOpen ? "close" : "menu"} size={22} strokeWidth={1.9} />
            </button>
          </div>
        </div>

        {/* Accessible Mobile/Tablet Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            className={styles.mobileDrawer}
            aria-label="Mobile navigation"
          >
            <ul className={styles.mobileList}>
              {navigation.items.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = mobileExpanded === item.label;

                return (
                  <li key={item.label} className={styles.mobileItem}>
                    {hasChildren ? (
                      <>
                        <button
                          type="button"
                          className={styles.mobileTrigger}
                          aria-expanded={isExpanded}
                          onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                        >
                          <span>{item.label}</span>
                          <Icon
                            name="chevronDown"
                            size={16}
                            strokeWidth={2}
                            className={[styles.chevron, isExpanded && styles.chevronOpen]
                              .filter(Boolean)
                              .join(" ")}
                          />
                        </button>
                        {isExpanded && (
                          <ul className={styles.mobileSubList}>
                            {item.children!.map((sub) => (
                              <li key={sub.label}>
                                {sub.external ? (
                                  <a
                                    href={sub.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.mobileSubLink}
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {sub.label}
                                  </a>
                                ) : (
                                  <Link
                                    href={sub.href}
                                    className={styles.mobileSubLink}
                                    onClick={() => {
                                      setMobileOpen(false);
                                      if (sub.href.includes("#")) {
                                        window.setTimeout(() => {
                                          window.dispatchEvent(new Event("utmt:hashchange"));
                                        }, 0);
                                      }
                                    }}
                                  >
                                    {sub.label}
                                  </Link>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.mobileLink}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className={styles.mobileLink}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
