import { AwardsAccordion } from "@/components/sections/AwardsAccordion";
import { Button } from "@/components/ui/Button";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import { SectionTransition } from "@/components/ui/SectionTransition";
import { revealDelay } from "@/lib/motion";
import styles from "./MediaPageContent.module.css";

function CalendarIcon() {
  return (
    <svg className={styles.iCal} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M12 14h2M8 17h2" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg className={styles.iExt} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function MediaPageContent() {
  return (
    <div className={styles.pageRoot}>
      {/* 1. HERO */}
      <section className={`${styles.hero} ${styles.heroMediaWrap}`} aria-labelledby="media-hero-title">
        <span className={styles.heroWash} aria-hidden="true" />
        <div className={`${styles.container} ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <p className={styles.pill}>In the spotlight</p>
            <h1 className={styles.heroTitle} id="media-hero-title">
              In The
              <br />
              Spotlight
            </h1>
            <span className={styles.ruleHoney} aria-hidden="true" />
            <p className={styles.heroLead}>
              Recognising the stories, milestones and achievements that bring our work with indigenous bees and rural communities into focus.
            </p>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <img
            src="/images/media/hero-beekeeper-smiling.jpg"
            alt="A smiling woman beekeeper holding up an empty hive frame"
            width={1354}
            height={1348}
            fetchPriority="high"
          />
        </div>
        <SectionTransition
          className={styles.heroWave}
          layers={[
            { color: "#dce5c0", opacity: 0.72 },
            { color: "#9eb36f", opacity: 0.68 },
            {
              gradient: [
                { offset: "0%", color: "#607d43" },
                { offset: "38%", color: "#547039" },
                { offset: "72%", color: "#476333" },
                { offset: "100%", color: "#3d572e" },
              ],
            },
          ]}
        />
      </section>

      {/* 2. AWARDS & RECOGNITION */}
      <section className={styles.awards} id="awards" aria-labelledby="awards-title">
        <div className={`${styles.container} ${styles.awardsInner}`}>
          <div className={styles.awardsIntro} data-reveal="">
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>Awards &amp; recognition</p>
            <h2 className={`${styles.h2} ${styles.h2Light} ${styles.awardsTitle}`} id="awards-title">
              Recognition That <em>Inspires Us.</em>
            </h2>
            <p>
              Our efforts towards sustainable beekeeping, rural livelihoods and biodiversity conservation have received recognition from organisations and institutions.
            </p>
          </div>

          <AwardsAccordion />
        </div>

        <SectionTransition
          flip
          className={styles.awardsWave}
          layers={[
            { color: "#547039", opacity: 0.56 },
            { color: "#b9c98a", opacity: 0.64 },
            { color: "#faf5e9" },
          ]}
        />
      </section>

      {/* 3. MEDIA MENTIONS */}
      <section className={styles.news} id="in-the-news" aria-labelledby="news-title">
        <div className={styles.container}>
          <header className={styles.newsHead} data-reveal="">
            <p className={styles.eyebrow}>Media mentions</p>
            <h2 className={`${styles.h2} ${styles.newsTitle}`} id="news-title">
              Our Work, <em>In The News.</em>
            </h2>
            <p>
              From indigenous honeybees and sustainable agriculture to women-led beekeeping initiatives, explore stories and conversations featuring UTMT Society across various publications.
            </p>
          </header>

          <ul className={styles.newsGrid}>
            <li
              className={`${styles.newsCard} ${styles.newsCardFeatured}`}
              data-reveal=""
              style={revealDelay(50)}
            >
              <div className={styles.newsCardInner}>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCardPub}>Mongabay India</p>
                  <h3 className={styles.newsCardTitle}>
                    Beekeeping Empowers Women, Brings in Honey and Lush Kitchen Gardens
                  </h3>
                  <p className={styles.newsCardDate}>
                    <CalendarIcon />
                    <time dateTime="2020-10-09">October 9, 2020</time>
                  </p>
                  <p className={styles.newsCardSummary}>
                    Most of these women were honey hunters; they became beekeepers after the training. The beekeepers found feral colonies of indigenous bees such as the Indian honey bee (Apis cerana indica), giant Asian honey bee (Apis dorsata), and the Indian stingless bee (Tetragonula iridipennis).
                  </p>
                  <a
                    className={styles.newsCardLink}
                    href="https://india.mongabay.com/2020/10/beekeeping-empowers-women-brings-in-honey-and-lush-kitchen-gardens/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read article: Beekeeping Empowers Women, Brings in Honey and Lush Kitchen Gardens (Mongabay India, opens in a new tab)"
                  >
                    Read Article <span className={styles.newsCardArrow} aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </li>

            <li className={styles.newsCard} data-reveal="" style={revealDelay(100)}>
              <div className={styles.newsCardInner}>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCardPub}>Food Tank</p>
                  <h3 className={styles.newsCardTitle}>
                    15 Organisations and Initiatives Helping to Save the Bees
                  </h3>
                  <p className={styles.newsCardDate}>
                    <CalendarIcon />
                    <time dateTime="2020-09-04">September 4, 2020</time>
                  </p>
                  <p className={styles.newsCardSummary}>
                    Under The Mango Tree Society was founded with the mission to improve the livelihoods of smallholder farmers in rural India. The organization teaches farmers how to maintain bee boxes on their farms, harvest honey, and has trained upwards of 1,000 women to be beekeepers.
                  </p>
                  <a
                    className={styles.newsCardLink}
                    href="https://foodtank.com/news/2020/09/fifteen-organizations-and-initiatives-helping-to-save-the-bees/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read article: 15 Organisations and Initiatives Helping to Save the Bees (Food Tank, opens in a new tab)"
                  >
                    Read Article <span className={styles.newsCardArrow} aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </li>

            <li className={styles.newsCard} data-reveal="" style={revealDelay(150)}>
              <div className={styles.newsCardInner}>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCardPub}>The Hindu</p>
                  <h3 className={styles.newsCardTitle}>Indian Honey Bees Need Some Love</h3>
                  <p className={styles.newsCardDate}>
                    <CalendarIcon />
                    <time dateTime="2020-05-20">May 20, 2020</time>
                  </p>
                  <p className={styles.newsCardSummary}>
                    “A road map for beekeeping was laid out as an agricultural input because pollination is 40 times more important than honey. But with the focus shifting to large holder agriculture, these plans remained on paper,” says Sujana Krishnamoorthy, Executive Director of UTMT.
                  </p>
                  <a
                    className={styles.newsCardLink}
                    href="https://www.thehindu.com/life-and-style/indian-honey-bees-need-some-love/article31630751.ece"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read article: Indian Honey Bees Need Some Love (The Hindu, opens in a new tab)"
                  >
                    Read Article <span className={styles.newsCardArrow} aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </li>

            <li className={styles.newsCard} data-reveal="" style={revealDelay(80)}>
              <div className={styles.newsCardInner}>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCardPub}>The Economic Times</p>
                  <h3 className={styles.newsCardTitle}>Bee, The Change to Right Metrics</h3>
                  <p className={styles.newsCardDate}>
                    <CalendarIcon />
                    <time dateTime="2020-05-21">May 21, 2020</time>
                  </p>
                  <p className={styles.newsCardSummary}>
                    The real value of bees comes from pollination. Many important crops would not appear at all without pollination from bees, or would produce less efficiently. UTMT has done independent studies in Maharashtra, Madhya Pradesh and Gujarat establishing the impact of bees on crops.
                  </p>
                  <a
                    className={styles.newsCardLink}
                    href="https://m.economictimes.com/news/economy/policy/view-bee-the-change-to-right-metrics/amp_articleshow/75854882.cms"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read article: Bee, The Change to Right Metrics (The Economic Times, opens in a new tab)"
                  >
                    Read Article <span className={styles.newsCardArrow} aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </li>

            <li className={styles.newsCard} data-reveal="" style={revealDelay(130)}>
              <div className={styles.newsCardInner}>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCardPub}>Mint</p>
                  <h3 className={styles.newsCardTitle}>India Needs to Go Local With Bees Too</h3>
                  <p className={styles.newsCardDate}>
                    <CalendarIcon />
                    <time dateTime="2020-05-20">May 20, 2020</time>
                  </p>
                  <p className={styles.newsCardSummary}>
                    In his address to the nation on 12 May, Prime Minister Narendra Modi pointed out the criticality of local production. While its implications for industry et al have been discussed, one area where this matters more than anything else is the beekeeping policy.
                  </p>
                  <a
                    className={styles.newsCardLink}
                    href="https://www.livemint.com/opinion/online-views/india-needs-to-go-local-with-bees-too-11589985451890.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read article: India Needs to Go Local With Bees Too (Mint, opens in a new tab)"
                  >
                    Read Article <span className={styles.newsCardArrow} aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </li>

            <li className={styles.newsCard} data-reveal="" style={revealDelay(180)}>
              <div className={styles.newsCardInner}>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCardPub}>The News Strike</p>
                  <h3 className={styles.newsCardTitle}>
                    HCL Foundation Announces Winners of Fifth Edition of HCL Grant
                  </h3>
                  <p className={styles.newsCardDate}>
                    <CalendarIcon />
                    <time dateTime="2020-02-27">February 27, 2020</time>
                  </p>
                  <p className={styles.newsCardSummary}>
                    HCL Grant is one of the biggest and most coveted institutionalized CSR grants in India that aims to recognize the rise of the Fifth Estate – the Non-Governmental Organizations (NGOs) – and support their breakthrough projects reaching out to rural communities.
                  </p>
                  <a
                    className={styles.newsCardLink}
                    href="https://thenewsstrike.com/hcl-foundation-announces-winners-of-the-fifth-edition-of-hcl-grant-2020/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read article: HCL Foundation Announces Winners of Fifth Edition of HCL Grant (The News Strike, opens in a new tab)"
                  >
                    Read Article <span className={styles.newsCardArrow} aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </li>

            <li className={styles.newsCard} data-reveal="" style={revealDelay(110)}>
              <div className={styles.newsCardInner}>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCardPub}>Mint</p>
                  <h3 className={styles.newsCardTitle}>Unseen 2019: Silence of the Bees</h3>
                  <p className={styles.newsCardDate}>
                    <CalendarIcon />
                    <time dateTime="2019-12-28">December 28, 2019</time>
                  </p>
                  <p className={styles.newsCardSummary}>
                    The UN acknowledged their contribution by instituting a World Bee Day last year. In a statement on 20 May, the Food and Agriculture Organization urged countries to step up efforts to protect bees—crucial allies in the fight against hunger.
                  </p>
                  <a
                    className={styles.newsCardLink}
                    href="https://www.livemint.com/mint-lounge/features/unseen-2019-silence-of-the-bees-11577463902137.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read article: Unseen 2019: Silence of the Bees (Mint, opens in a new tab)"
                  >
                    Read Article <span className={styles.newsCardArrow} aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </li>

            <li className={styles.newsCard} data-reveal="" style={revealDelay(160)}>
              <div className={styles.newsCardInner}>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCardPub}>BusinessLine</p>
                  <h3 className={styles.newsCardTitle}>Thinking Out of the Beebox</h3>
                  <p className={styles.newsCardDate}>
                    <CalendarIcon />
                    <time dateTime="2019-09-27">September 27, 2019</time>
                  </p>
                  <p className={styles.newsCardSummary}>
                    “Bees don’t discriminate between men and women when they sting. Then why should we wonder if working with bees is more suitable for men or women,” jokes Kalpana-tai in Warli, spoken by Adivasis near the Maharashtra-Gujarat border.
                  </p>
                  <a
                    className={styles.newsCardLink}
                    href="https://www.thehindubusinessline.com/blink/know/thinking-out-of-the-beebox/article29528444.ece"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read article: Thinking Out of the Beebox (BusinessLine, opens in a new tab)"
                  >
                    Read Article <span className={styles.newsCardArrow} aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </li>

            <li className={styles.newsCard} data-reveal="" style={revealDelay(210)}>
              <div className={styles.newsCardInner}>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCardPub}>Bees Abroad</p>
                  <h3 className={styles.newsCardTitle}>
                    Under The Mango Tree – Latest from Our Project in India
                  </h3>
                  <p className={styles.newsCardDate}>
                    <CalendarIcon />
                    <time dateTime="2019-06-06">June 6, 2019</time>
                  </p>
                  <p className={styles.newsCardSummary}>
                    In a cluster of villages with even scarcer water resources UTMT has expanded into a kitchen garden project. Apart from increasing bee forage, the key aims are to help villagers grow more healthy food for themselves – while making use of waste water.
                  </p>
                  <a
                    className={styles.newsCardLink}
                    href="https://beesabroad.org.uk/under-the-mango-tree-latest-from-our-project-in-india/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read article: Under The Mango Tree – Latest from Our Project in India (Bees Abroad, opens in a new tab)"
                  >
                    Read Article <span className={styles.newsCardArrow} aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <SectionTransition
          className={styles.newsWave}
          layers={[
            { color: "#d4e0b1", opacity: 0.72 },
            { color: "#7f964e", opacity: 0.64 },
            {
              gradient: [
                { offset: "0%", color: "#354d26" },
                { offset: "38%", color: "#2b4221" },
                { offset: "72%", color: "#20361b" },
                { offset: "100%", color: "#192d17" },
              ],
            },
          ]}
        />
      </section>

      {/* 4. CLOSING CTA + FooterTransition */}
      <section className={styles.future} id="get-involved" aria-labelledby="future-title">
        <div className={`${styles.container} ${styles.futureInner}`}>
          <div className={styles.futureText}>
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>Our impact</p>
            <h2 className={`${styles.h2} ${styles.h2Light} ${styles.h2Xl} ${styles.futureTitle}`} id="future-title">
              Every Story Creates
              <br />
              <em>an Impact.</em>
            </h2>
            <p>
              We continue working towards stronger rural communities, sustainable agriculture and a future where indigenous bees and biodiversity thrive.
            </p>
            <Button href="/contact-us" variant="cream">
              Be Part of Our Journey
            </Button>
          </div>
          <figure className={styles.futureMedia}>
            <PhotoAccents
              dots={[
                { color: "honey", size: 10, top: "-12px", right: "20px", delay: 180 },
                { color: "slate", size: 7, top: "20%", left: "-14px", hideOnMobile: true, delay: 240 },
                { color: "botanical", size: 8, bottom: "-10px", left: "24px", hideOnMobile: true, delay: 300 },
              ]}
            />
            <div className={styles.futureMediaFrame}>
              <img
                src="/images/media/cta-children.jpg"
                alt="Smiling children from a beekeeping community sharing a bowl of food"
                width={1100}
                height={1097}
                loading="lazy"
              />
            </div>
          </figure>
        </div>

        <SectionTransition
          className={styles.futureWave}
          layers={[
            { color: "#354d26", opacity: 0.24 },
            { color: "#243c20", opacity: 0.34 },
            {
              gradient: [
                { offset: "0%", color: "#586f30" },
                { offset: "38%", color: "#3b5224" },
                { offset: "72%", color: "#2a401a" },
                { offset: "100%", color: "#223616" },
              ],
            },
          ]}
        />
      </section>
    </div>
  );
}
