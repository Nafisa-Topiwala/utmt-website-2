import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons/Icon";
import { ReadingProgress } from "@/components/motion/ReadingProgress";
import { EditorialBand } from "@/components/ui/EditorialBand";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import { blogArticles } from "@/content/blog";
import styles from "./page.module.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.lead,
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const index = blogArticles.findIndex((a) => a.slug === slug);
  if (index === -1) notFound();

  const article = blogArticles[index];
  const nextArticle = blogArticles[(index + 1) % blogArticles.length];
  const isAlternating = Boolean(article.firstBlockImage && article.secondaryImage);
  const isAtarEditorial = article.slug === "a-day-spent-with-atar-singh-ji";
  const isBeeCauseEditorial = article.slug === "bee-cause";

  return (
    <main className={styles.page}>
      <ReadingProgress />

      {/* Organic background composition: warm honey-ivory upper/left,
          flowing into soft botanical green lower/right */}
      <svg
        className={styles.atmosphere}
        viewBox="0 0 1440 1400"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="article-honey-upper-left" x1="0" y1="0" x2="0.85" y2="0.85">
            <stop offset="0%" stopColor="#E6C369" stopOpacity="0.34" />
            <stop offset="44%" stopColor="#F1D68D" stopOpacity="0.22" />
            <stop offset="78%" stopColor="#F8EAC5" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="article-honey-mid-left" x1="0" y1="0.35" x2="0.85" y2="0.65">
            <stop offset="0%" stopColor="#F1D68D" stopOpacity="0.32" />
            <stop offset="52%" stopColor="#F8EAC5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="article-botanical-lower-right" x1="0.15" y1="0.15" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAF5E9" stopOpacity="0" />
            <stop offset="48%" stopColor="#DCE8BE" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#C7D89E" stopOpacity="0.48" />
          </linearGradient>
        </defs>
        <path
          d="M0 0H760C590 140 420 280 280 460C160 615 70 720 0 760Z"
          fill="url(#article-honey-upper-left)"
        />
        <path
          d="M0 540C200 600 360 720 470 890C560 1030 680 1170 840 1290H0Z"
          fill="url(#article-honey-mid-left)"
        />
        <path
          d="M1440 1400V680C1220 750 1010 870 820 1020C640 1160 440 1290 220 1400Z"
          fill="url(#article-botanical-lower-right)"
        />
      </svg>

      <div className={`container ${styles.inner}`}>
        {/* Top bar: Back to Stories */}
        <div className={styles.topRow}>
          <Link href="/blog" className={styles.backLink}>
            <Icon name="arrowLeft" size={16} strokeWidth={1.8} />
            <span>Back to Stories</span>
          </Link>
        </div>

        {/* Brand-shaped Hero Photograph */}
        <div className={styles.heroStage}>
          <EditorialBand />
          <PhotoAccents
            dots={[
              { color: "honey", size: 10, top: "-12px", right: "26px", delay: 180 },
              { color: "slate", size: 6, top: "24px", left: "-12px", hideOnMobile: true, delay: 220 },
              { color: "botanical", size: 7, bottom: "-12px", left: "26px", hideOnMobile: true, delay: 260 },
            ]}
          />

          <div className={styles.heroCornerTopLeft} aria-hidden="true">
            <span className={styles.cornerEyebrow}>OUR</span>
            <span className={styles.cornerEyebrow}>BLOG</span>
            <span className={styles.cornerAccent} />
          </div>

          <div
            className={styles.heroCard}
            style={{ viewTransitionName: `blog-hero-${article.slug}` }}
          >
            <Image
              src={article.image.src}
              alt={article.image.alt}
              fill
              priority
              placeholder="blur"
              quality={92}
              sizes="(max-width: 760px) 90vw, (max-width: 1200px) 50vw, 820px"
              className={styles.heroImage}
              style={{ objectPosition: article.image.position ?? "50% 45%" }}
            />
            <div className={styles.heroScrim} aria-hidden="true" />

            <div className={styles.heroContent}>
              <span className={styles.region}>{article.region}</span>
              <h1 className={styles.title}>{article.title}</h1>
              <p className={styles.meta}>
                <span className={styles.metaItem}>
                  <Icon name="user" size={15} strokeWidth={1.6} />
                  <span>{article.author}</span>
                </span>
                <span className={styles.metaSep} aria-hidden="true">
                  |
                </span>
                <span className={styles.metaItem}>
                  <Icon name="award" size={15} strokeWidth={1.6} />
                  <span>{article.cohort}</span>
                </span>
                <span className={styles.metaSep} aria-hidden="true">
                  |
                </span>
                <span className={styles.metaItem}>
                  <Icon name="calendar" size={15} strokeWidth={1.6} />
                  <time>{article.datePublished}</time>
                </span>
              </p>
            </div>
          </div>

          <div
            className={styles.heroCornerBottomRight}
            aria-label={`Article ${article.number} of 0${blogArticles.length}`}
          >
            <span className={styles.cornerNumber}>{article.number}</span>
            <span className={styles.cornerSub}>OF 0{blogArticles.length}</span>
          </div>
        </div>

        {isAlternating ? (
          <>
            {/* Full-width Editorial Introduction */}
            <section className={styles.introSingle}>
              <div className={styles.leadBlock}>
                <span className={styles.leadAccent} aria-hidden="true" />
                <p className={styles.leadText}>{article.lead}</p>
              </div>
              <p className={styles.introNote}>{article.introNote}</p>
            </section>

            {/* Block 1: Authentic Photo on Left + Story Paragraphs on Right */}
            <section className={styles.altBlock}>
              <figure className={`${styles.altFigure} ${styles.altFigureShadow}`} data-reveal="fade">
                <div className={styles.silhouetteFrame}>
                  <Image
                    src={article.firstBlockImage!.src}
                    alt={article.firstBlockImage!.alt}
                    fill
                    placeholder="blur"
                    quality={92}
                    sizes="(max-width: 760px) 92vw, 520px"
                    className={styles.frameImg}
                    style={{ objectPosition: article.firstBlockImage!.position ?? "50% 0%" }}
                  />
                </div>
              </figure>

              <div className={styles.altText}>
                {article.sections[0]?.heading && (
                  <h2 className={styles.sectionHeading}>
                    <span className={styles.sectionBar} aria-hidden="true" />
                    <span>{article.sections[0].heading}</span>
                  </h2>
                )}
                {article.sections[0]?.paragraphs.map((p, idx) => (
                  <p key={idx} className={styles.paragraph}>
                    {p}
                  </p>
                ))}
              </div>
            </section>

            {/* Block 2: Full-width Editorial Quotation */}
            <blockquote className={styles.quote}>
              <span className={styles.quoteMark} aria-hidden="true">
                “
              </span>
              <span className={styles.quoteDivider} aria-hidden="true" />
              <p className={styles.quoteText}>{article.quote}</p>
            </blockquote>

            {/* Block 3: Story Paragraphs on Left + Landscape Photo on Right */}
            <section className={`${styles.altBlock} ${styles.altBlockReverse}`}>
              <div className={styles.altText}>
                {article.sections[1]?.heading && (
                  <h2 className={styles.sectionHeading}>
                    <span className={styles.sectionBar} aria-hidden="true" />
                    <span>{article.sections[1].heading}</span>
                  </h2>
                )}
                {article.sections[1]?.paragraphs.map((p, idx) => (
                  <p key={idx} className={styles.paragraph}>
                    {p}
                  </p>
                ))}
              </div>

              <figure className={`${styles.altFigure} ${styles.altFigureLandscape}`} data-reveal="fade">
                <div className={`${styles.silhouetteFrame} ${styles.frameLandscape}`}>
                  <Image
                    src={article.secondaryImage!.src}
                    alt={article.secondaryImage!.alt}
                    fill
                    placeholder="blur"
                    quality={92}
                    sizes="(max-width: 760px) 92vw, 540px"
                    className={styles.frameImg}
                  />
                </div>
              </figure>
            </section>
          </>
        ) : isAtarEditorial ? (
          <>
            {/* Full-width Editorial Introduction */}
            <section className={styles.introSingle}>
              <div className={styles.leadBlock}>
                <span className={styles.leadAccent} aria-hidden="true" />
                <p className={styles.leadText}>{article.lead}</p>
              </div>
              <p className={styles.introNote}>{article.introNote}</p>
            </section>

            {/* First Editorial Block: Authentic Field Photo on Left + Subsections 1 & 2 on Right */}
            <section className={styles.altBlock}>
              <figure className={`${styles.altFigure} ${styles.altFigureShadow}`} data-reveal="fade">
                <div className={styles.silhouetteFrame}>
                  <Image
                    src={article.image.src}
                    alt={article.image.alt}
                    fill
                    placeholder="blur"
                    quality={92}
                    sizes="(max-width: 760px) 92vw, 520px"
                    className={styles.frameImg}
                    style={{ objectPosition: article.image.position ?? "50% 18%" }}
                  />
                </div>
              </figure>

              <div className={styles.altText}>
                {article.sections.slice(0, 2).map((section, idx) => (
                  <section key={idx} className={styles.storySection}>
                    {section.heading && (
                      <h2 className={styles.sectionHeading}>
                        <span className={styles.sectionBar} aria-hidden="true" />
                        <span>{section.heading}</span>
                      </h2>
                    )}
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className={styles.paragraph}>
                        {p}
                      </p>
                    ))}
                  </section>
                ))}
              </div>
            </section>

            {/* Middle Editorial Quotation */}
            <blockquote className={styles.quote}>
              <span className={styles.quoteMark} aria-hidden="true">
                “
              </span>
              <span className={styles.quoteDivider} aria-hidden="true" />
              <p className={styles.quoteText}>{article.quote}</p>
            </blockquote>

            {/* Closing Two-Column Editorial Spread: Subsections 3 & 4 */}
            <div className={styles.sectionsGrid}>
              {article.sections.slice(2).map((section, idx) => (
                <section key={idx} className={styles.storySection}>
                  {section.heading && (
                    <h2 className={styles.sectionHeading}>
                      <span className={styles.sectionBar} aria-hidden="true" />
                      <span>{section.heading}</span>
                    </h2>
                  )}
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className={styles.paragraph}>
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </>
        ) : isBeeCauseEditorial ? (
          <>
            {/* Full-width Editorial Introduction */}
            <section className={styles.introSingle}>
              <div className={styles.leadBlock}>
                <span className={styles.leadAccent} aria-hidden="true" />
                <p className={styles.leadText}>{article.lead}</p>
              </div>
              <p className={styles.introNote}>{article.introNote}</p>
            </section>

            {/* Opening Two-Column Spread: Life in Painkhed & A difficult beginning */}
            <div className={styles.sectionsGrid}>
              {article.sections.slice(0, 2).map((section, idx) => (
                <section key={idx} className={styles.storySection}>
                  {section.heading && (
                    <h2 className={styles.sectionHeading}>
                      <span className={styles.sectionBar} aria-hidden="true" />
                      <span>{section.heading}</span>
                    </h2>
                  )}
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className={styles.paragraph}>
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {/* Middle Editorial Quotation */}
            <blockquote className={styles.quote}>
              <span className={styles.quoteMark} aria-hidden="true">
                “
              </span>
              <span className={styles.quoteDivider} aria-hidden="true" />
              <p className={styles.quoteText}>{article.quote}</p>
            </blockquote>

            {/* Closing Alternating Block: Working together & Looking ahead on Left + Couple Photo on Right */}
            <section className={`${styles.altBlock} ${styles.altBlockReverse}`}>
              <div className={styles.altText}>
                {article.sections.slice(2).map((section, idx) => (
                  <section key={idx} className={styles.storySection}>
                    {section.heading && (
                      <h2 className={styles.sectionHeading}>
                        <span className={styles.sectionBar} aria-hidden="true" />
                        <span>{section.heading}</span>
                      </h2>
                    )}
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className={styles.paragraph}>
                        {p}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              {article.secondaryImage && (
                <figure className={`${styles.altFigure} ${styles.altFigureShadow}`} data-reveal="fade">
                  <div className={styles.silhouetteFrame}>
                    <Image
                      src={article.secondaryImage.src}
                      alt={article.secondaryImage.alt}
                      fill
                      placeholder="blur"
                      quality={92}
                      sizes="(max-width: 760px) 92vw, 520px"
                      className={styles.frameImg}
                      style={{ objectPosition: "50% 18%" }}
                    />
                  </div>
                </figure>
              )}
            </section>
          </>
        ) : (
          <>
            {/* Standard layout for remaining articles */}
            <div className={styles.leadGrid}>
              <div className={styles.leadBlock}>
                <span className={styles.leadAccent} aria-hidden="true" />
                <p className={styles.leadText}>{article.lead}</p>
              </div>
              <p className={styles.introNote}>{article.introNote}</p>
            </div>

            <blockquote className={styles.quote}>
              <span className={styles.quoteMark} aria-hidden="true">
                “
              </span>
              <span className={styles.quoteDivider} aria-hidden="true" />
              <p className={styles.quoteText}>{article.quote}</p>
            </blockquote>

            <div className={styles.sectionsGrid}>
              {article.sections.map((section, idx) => (
                <section key={idx} className={styles.storySection}>
                  {section.heading && (
                    <h2 className={styles.sectionHeading}>
                      <span className={styles.sectionBar} aria-hidden="true" />
                      <span>{section.heading}</span>
                    </h2>
                  )}
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className={styles.paragraph}>
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </>
        )}

        {/* Bottom Author & Editorial Next Story Preview */}
        <footer className={styles.articleFooter}>
          <div className={styles.authorBox}>
            <span className={styles.authorAvatar} aria-hidden="true">
              <Icon name="user" size={20} strokeWidth={1.6} />
            </span>
            <div>
              <p className={styles.authorName}>{article.author}</p>
              <p className={styles.authorCohort}>{article.cohort}</p>
            </div>
          </div>

          <Link href={`/blog/${nextArticle.slug}`} className={styles.nextCard}>
            <div className={styles.nextThumb}>
              <Image
                src={nextArticle.image.src}
                alt=""
                fill
                sizes="160px"
                className={styles.nextThumbImg}
                style={{ objectPosition: nextArticle.image.position ?? "50% 30%" }}
              />
            </div>
            <div className={styles.nextBody}>
              <span className={styles.nextLabel}>
                {nextArticle.number} · {nextArticle.region}
              </span>
              <span className={styles.nextTitle}>{nextArticle.title}</span>
              <span className={styles.nextCta}>
                <span>Read Next Story</span>
                <Icon name="arrowRight" size={15} strokeWidth={2} className={styles.nextArrow} />
              </span>
            </div>
          </Link>
        </footer>
      </div>

      <FooterTransition />
    </main>
  );
}
