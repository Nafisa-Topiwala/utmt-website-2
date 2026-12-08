import Image from "next/image";
import Link from "next/link";
import landscapeHorizon from "@/assets/images/footer/landscape-horizon.jpg";
import { Icon } from "@/components/icons/Icon";
import { footerContent } from "@/content/footer";
import styles from "./Footer.module.css";

/**
 * Reusable site-wide footer for UTMT Society.
 * Matches the approved footer design (Images of our website/footer.jpeg).
 */
export function Footer() {
  return (
    <footer className={styles.footer} aria-label="Site footer">
      {/* Original layered-hills & tree-silhouettes landscape artwork from footer.jpeg */}
      <div className={styles.landscapeLayer} aria-hidden="true">
        <Image
          src={landscapeHorizon}
          alt=""
          fill
          sizes="100vw"
          quality={90}
          className={styles.landscapeImage}
        />
      </div>

      <div className={`container ${styles.inner}`} data-reveal="fade">
        {/* Top 4-column editorial grid */}
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <p className={styles.brandName}>
              {footerContent.brand.name.map((line) => (
                <span key={line} className={styles.brandLine}>
                  {line}
                </span>
              ))}
            </p>
            <p className={styles.brandTagline}>{footerContent.brand.tagline}</p>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>{footerContent.location.heading}</h2>
            <address className={styles.address}>
              <Icon name="mapPin" size={19} strokeWidth={1.5} className={styles.metaIcon} />
              <span>
                {footerContent.location.lines.map((line) => (
                  <span key={line} className={styles.addressLine}>
                    {line}
                  </span>
                ))}
              </span>
            </address>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>{footerContent.reports.heading}</h2>
            <nav aria-label={footerContent.reports.heading}>
              <ul className={styles.linkList}>
                {footerContent.reports.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.textLink}
                      >
                        <Icon name="arrowUpRight" size={16} strokeWidth={1.7} className={styles.linkArrow} />
                        <span>{link.label}</span>
                      </a>
                    ) : (
                      <Link href={link.href} className={styles.textLink}>
                        <Icon name="arrowUpRight" size={16} strokeWidth={1.7} className={styles.linkArrow} />
                        <span>{link.label}</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>{footerContent.contact.heading}</h2>
            <ul className={styles.contactList}>
              <li>
                <a href={footerContent.contact.phone.href} className={styles.textLink}>
                  <Icon name="phone" size={18} strokeWidth={1.5} className={styles.metaIcon} />
                  <span>{footerContent.contact.phone.display}</span>
                </a>
              </li>
              <li>
                <a href={footerContent.contact.email.href} className={styles.textLink}>
                  <Icon name="mail" size={18} strokeWidth={1.5} className={styles.metaIcon} />
                  <span>{footerContent.contact.email.display}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle bar: social links & closing tagline */}
        <div className={styles.middleBar}>
          <div className={styles.socialGroup}>
            <span className={styles.socialHeading}>{footerContent.social.heading}</span>
            <span className={styles.vDivider} aria-hidden="true" />
            <ul className={styles.socialList}>
              {footerContent.social.links.map((item) => (
                <li key={item.icon}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className={styles.socialButton}
                  >
                    <Icon name={item.icon} size={19} strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.taglineGroup}>
            <span className={styles.vDivider} aria-hidden="true" />
            <p className={styles.closingTagline}>{footerContent.closingTagline}</p>
          </div>
        </div>

        {/* Dedicated breathing space for the landscape horizon artwork */}
        <div className={styles.horizonSpace} aria-hidden="true" />

        {/* Bottom legal bar */}
        <div className={styles.bottomBar}>
          <p className={styles.legalText}>{footerContent.legal.copyright}</p>
          <a
            href={footerContent.legal.privacy.href}
            target={footerContent.legal.privacy.external ? "_blank" : undefined}
            rel={footerContent.legal.privacy.external ? "noopener noreferrer" : undefined}
            className={styles.privacyLink}
          >
            {footerContent.legal.privacy.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
