import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { reportCategories, type ReportDocument } from "@/content/reports";
import styles from "@/app/reports/annual-reports/page.module.css";

type ReportsDirectoryProps = {
  eyebrow: string;
  title: string;
  intro: string;
  activeCategory: string;
  items: ReportDocument[];
};

/**
 * Reusable Reports & Resources directory layout shared by Annual Reports,
 * FCRA Reports, and Registrations.
 */
export function ReportsDirectory({
  eyebrow,
  title,
  intro,
  activeCategory,
  items,
}: ReportsDirectoryProps) {
  return (
    <main className={styles.page}>
      <div className={`container ${styles.inner}`}>
        {/* Breadcrumb Navigation */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <ol className={styles.breadcrumbList}>
            <li>
              <Link href="/" className={styles.breadcrumbLink}>
                Home
              </Link>
            </li>
            <li aria-hidden="true" className={styles.breadcrumbSep}>
              /
            </li>
            <li className={styles.breadcrumbMid}>Reports &amp; Resources</li>
            <li aria-hidden="true" className={styles.breadcrumbSep}>
              /
            </li>
            <li aria-current="page" className={styles.breadcrumbCurrent}>
              {title}
            </li>
          </ol>
        </nav>

        {/* Page Heading & Intro */}
        <header className={styles.header}>
          <span className={styles.headerAccent} aria-hidden="true" />
          <div className={styles.headerCopy}>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.intro}>{intro}</p>
          </div>
        </header>

        {/* Category Tabs */}
        <nav className={styles.tabs} aria-label="Reports & Resources categories">
          {reportCategories.map((cat) => {
            const isActive = cat.label === activeCategory;
            return cat.external ? (
              <a
                key={cat.label}
                href={cat.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.tab}
              >
                <span>{cat.label}</span>
              </a>
            ) : (
              <Link
                key={cat.label}
                href={cat.href}
                aria-current={isActive ? "page" : undefined}
                className={[styles.tab, isActive && styles.tabActive].filter(Boolean).join(" ")}
              >
                <span>{cat.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Clean Document List */}
        <ul className={styles.list} aria-label={`${title} list`}>
          {items.map((doc) => (
            <li key={doc.title} className={styles.item}>
              <a
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.row}
              >
                <span className={styles.rowLeft}>
                  <Icon name="fileText" size={19} strokeWidth={1.6} className={styles.docIcon} />
                  <span className={styles.rowTitle}>{doc.title}</span>
                </span>
                <Icon name="arrowUpRight" size={17} strokeWidth={1.7} className={styles.extIcon} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <FooterTransition />
    </main>
  );
}
