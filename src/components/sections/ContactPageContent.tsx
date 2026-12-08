"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { hero } from "@/content/home";
import { Icon } from "@/components/icons/Icon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import { SectionTransition } from "@/components/ui/SectionTransition";
import buttonStyles from "@/components/ui/Button.module.css";
import { revealDelay } from "@/lib/motion";
import styles from "./ContactPageContent.module.css";

type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  image: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    id: "sarojben",
    quote:
      "Beekeeping has chased away my anguish of my future. It has given me new opportunities and confidence.",
    name: "Deshmukh Sarojben",
    role: "Master Trainer • Supdahad, Dang (Gujarat)",
    image: "/images/case-studies/cs-05/card.jpg",
  },
  {
    id: "sangeeta",
    quote:
      "Beekeeping has given me multiple benefits — income from honey and colonies, and higher crop yields due to better pollination.",
    name: "Sangeeta Bahiram",
    role: "Beekeeper • Varpada, Dhule (Maharashtra)",
    image: "/images/case-studies/cs-04/card.jpg",
  },
  {
    id: "madhubhai",
    quote:
      "I am devoted to beekeeping for the rest of my life. Beekeeping has given me a direction in life and financial stability.",
    name: "Madhubhai Bhoya",
    role: "BPR Programme • Tutarkhed, Valsad (Gujarat)",
    image: "/images/case-studies/cs-03/card.jpg",
  },
  {
    id: "bhaskar",
    quote:
      "During these 70 years of my life I have grown up hunting bee colonies for honey. Now, having understood the significance of honeybees, I wish someone would have intervened earlier in my life.",
    name: "Bhaskar Jiva Rajad",
    role: "BPR Programme • Vassa Village (Maharashtra)",
    image: "/images/case-studies/cs-01/card.jpg",
  },
  {
    id: "tulsiram",
    quote:
      "The additional income has helped me save for my family and my children’s better education.",
    name: "Tulsiram",
    role: "Beekeeper • Umradi Village (Madhya Pradesh)",
    image: "/images/case-studies/cs-06/card.jpg",
  },
];

type Office = {
  id: string;
  label: string;
  kicker: string;
  title: string;
  address: string;
  phoneNote?: string;
  emailSubject?: string;
  mapsHref: string;
};

const OFFICES: Office[] = [
  {
    id: "loc-mumbai",
    label: "Mumbai Office",
    kicker: "Head office",
    title: "Mumbai Office",
    address:
      "318, 3rd Floor, Unique Industrial Estate, Bombay Dyeing Compound, Twin Tower Lane, Prabhadevi, Mumbai 400025",
    mapsHref:
      "https://www.google.com/maps/place/2R9H%2B2MH+Unique+Industrial+Estate,+Prabhadevi,+Mumbai,+Maharashtra+400025/@19.0178127,72.8288136,16z/data=!4m6!3m5!1s0x3be7cec7498305c3:0x52aad18eecdf2dff!8m2!3d19.0175669!4d72.829242!16s%2Fg%2F1tdmt2p1",
  },
  {
    id: "loc-gujarat",
    label: "Gujarat",
    kicker: "Regional centre",
    title: "Gujarat",
    address:
      "2nd Floor, Silver Hill, Beside Shree Rajchandra Viklang Center, Garden Road, Opp. State Hospital, Dharampur, Valsad, Gujarat – 396050",
    phoneNote: "(head office)",
    emailSubject: "Enquiry – Gujarat regional centre",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Silver%20Hill%2C%20Garden%20Road%2C%20Dharampur%2C%20Valsad%2C%20Gujarat%20396050",
  },
  {
    id: "loc-maharashtra",
    label: "Maharashtra",
    kicker: "Regional centre",
    title: "Maharashtra",
    address:
      "E-207, Vrundavan Appartment, Shrushti Manek, Gandhi Wadi, Umargam – 396171",
    phoneNote: "(head office)",
    emailSubject: "Enquiry – Maharashtra regional centre",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Vrundavan%20Apartment%2C%20Gandhi%20Wadi%2C%20Umargam%20396171",
  },
  {
    id: "loc-mp",
    label: "Madhya Pradesh",
    kicker: "Regional centre",
    title: "Madhya Pradesh",
    address:
      "E-8/124, Top Floor, Basant Kunj, Arera Colony, Bhopal, Madhya Pradesh – 462039",
    phoneNote: "(head office)",
    emailSubject: "Enquiry – Madhya Pradesh regional centre",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=E-8%2F124%20Basant%20Kunj%2C%20Arera%20Colony%2C%20Bhopal%20462039",
  },
];

const FALLBACK_EMAIL = "info@utmtsociety.org";
const PHONE_DISPLAY = "+91 81045 80799";
const PHONE_HREF = "tel:+918104580799";
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/;

function validateName(v: string): string {
  if (!v) return "Please enter your name.";
  if (v.length < 2) return "Your name looks a little short. Please check it.";
  return "";
}

function validateEmail(v: string): string {
  if (!v) return "Please enter your email address.";
  if (!EMAIL_RE.test(v)) return "Please enter a valid email address, like name@example.com.";
  return "";
}

export function ContactPageContent() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean }>({});
  const [errors, setErrors] = useState<{ name: string; email: string }>({ name: "", email: "" });

  const [status, setStatus] = useState<{
    type: "success" | "error";
    title: string;
    detail?: string;
    mailtoHref?: string;
    copyText?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Testimonial manual carousel state
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const currentTestimonial = TESTIMONIALS[activeTestimonialIdx];

  // Office directory state & animated indicator
  const [activeOfficeId, setActiveOfficeId] = useState<string>(OFFICES[0].id);
  const locLayerRef = useRef<HTMLDivElement>(null);
  const locLabelRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const hasMeasuredLocRef = useRef(false);
  const [locIndicator, setLocIndicator] = useState({
    visible: false,
    glowX: 0,
    lineX: 0,
    lineW: 0,
    animate: false,
  });

  const activeOffice = OFFICES.find((o) => o.id === activeOfficeId) ?? OFFICES[0];
  const activeMailHref = activeOffice.emailSubject
    ? `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(activeOffice.emailSubject)}`
    : `mailto:${FALLBACK_EMAIL}`;

  const measureLocIndicator = useCallback(
    (allowAnimate: boolean) => {
      const layer = locLayerRef.current;
      const labelEl = locLabelRefs.current[activeOfficeId];
      if (!layer || !labelEl) return;
      const layerRect = layer.getBoundingClientRect();
      const labelRect = labelEl.getBoundingClientRect();
      if (labelRect.width <= 0) return;

      const lineX = labelRect.left - layerRect.left;
      const lineW = labelRect.width;
      const glowX = lineX + lineW / 2;

      setLocIndicator({
        visible: true,
        glowX,
        lineX,
        lineW,
        animate: allowAnimate,
      });
    },
    [activeOfficeId]
  );

  useLayoutEffect(() => {
    measureLocIndicator(hasMeasuredLocRef.current);
    hasMeasuredLocRef.current = true;
  }, [measureLocIndicator]);

  useEffect(() => {
    const onResize = () => measureLocIndicator(false);
    window.addEventListener("resize", onResize);
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) measureLocIndicator(false);
    });
    const layer = locLayerRef.current;
    const ro = layer ? new ResizeObserver(() => measureLocIndicator(false)) : null;
    if (layer && ro) ro.observe(layer);
    return () => {
      active = false;
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, [measureLocIndicator]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setCopied(false);

    const nameErr = validateName(name.trim());
    const emailErr = validateEmail(email.trim());
    setTouched({ name: true, email: true });
    setErrors({ name: nameErr, email: emailErr });

    if (nameErr || emailErr) {
      setStatus({
        type: "error",
        title: "Please check the highlighted fields.",
        detail: "Your name and a valid email address are required.",
      });
      if (nameErr) nameRef.current?.focus();
      else emailRef.current?.focus();
      return;
    }

    if (website.trim()) {
      setStatus({
        type: "success",
        title: "Thank you!",
        detail: "Your enquiry has been received.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim() || `Website enquiry from ${cleanName}`;
    const cleanMessage = message.trim() || "(No message provided)";
    const body = `${cleanMessage}\n\n— — —\nName: ${cleanName}\nEmail: ${cleanEmail}\nSent via the UTMT Society website contact form`;
    const mailtoHref = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(body)}`;
    const copyText = `To: ${FALLBACK_EMAIL}\nSubject: ${cleanSubject}\n\n${body}`;

    setStatus({
      type: "success",
      title: "Almost there — your email app is opening.",
      mailtoHref,
      copyText,
    });
    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    if (!status?.copyText) return;
    try {
      await navigator.clipboard?.writeText(status.copyText);
      setCopied(true);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className={styles.page}>
      {/* 1. ASYMMETRIC THREE-PART PHOTOGRAPHIC HERO + FORM + TESTIMONIALS */}
      <section className={styles.heroStage} aria-labelledby="enquiry-title">
        <span className={styles.heroLight} aria-hidden="true" />

        {/* Far-left homepage hero photograph — warm monochrome scene with golden honeycomb */}
        <div className={styles.leftPhoto} aria-hidden="true" data-reveal="fade">
          <Image
            src={hero.image.src}
            alt=""
            fill
            priority
            quality={90}
            placeholder="blur"
            sizes="(max-width: 820px) 100vw, 56vw"
            className={styles.leftPhotoImg}
          />
          <span className={styles.honeyGlow} />
        </div>

        <span className={styles.heroGrain} aria-hidden="true" />

        {/* Lower-right subtle dissolved bee-on-flower photograph */}
        <div className={styles.bgBeePhoto} aria-hidden="true">
          <img src="/images/contact/contact-bee.jpg" alt="" width={680} height={384} />
        </div>

        <div className={`container ${styles.stageContainer}`}>
          <div className={styles.stageGrid}>
            {/* Track 1: Open space revealing the woman beekeeper's face & hive frame */}
            <div className={styles.photoSpacer} aria-hidden="true">
              <PhotoAccents
                dots={[
                  { color: "honey", size: 10, top: "14%", left: "6%", hideOnMobile: true, delay: 180 },
                  { color: "slate", size: 7, bottom: "16%", left: "12%", hideOnMobile: true, delay: 240 },
                  { color: "botanical", size: 8, bottom: "10%", right: "14%", hideOnMobile: true, delay: 300 },
                ]}
              />
            </div>

            {/* Track 2: Overlapping Ivory Enquiry Form in exact UTMT silhouette */}
            <div className={styles.formWrap} data-reveal style={revealDelay(80)}>
              <div className={styles.formCard}>
                <h1 className={styles.formTitle} id="enquiry-title">
                  Send us an enquiry
                </h1>

                <form className={styles.enquiryForm} id="enquiry-form" noValidate onSubmit={handleSubmit}>
                  <div className={[styles.field, errors.name && styles.isInvalid].filter(Boolean).join(" ")}>
                    <label className={styles.fieldLabel} htmlFor="f-name">
                      Your name <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      ref={nameRef}
                      className={styles.fieldControl}
                      id="f-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={120}
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby="f-name-error"
                      value={name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setName(val);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: validateName(val.trim()) }));
                      }}
                      onBlur={() => {
                        if (name.trim() !== "" || touched.name) {
                          setTouched((prev) => ({ ...prev, name: true }));
                          setErrors((prev) => ({ ...prev, name: validateName(name.trim()) }));
                        }
                      }}
                    />
                    {errors.name && (
                      <p className={styles.fieldError} id="f-name-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className={[styles.field, errors.email && styles.isInvalid].filter(Boolean).join(" ")}>
                    <label className={styles.fieldLabel} htmlFor="f-email">
                      Your email <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      ref={emailRef}
                      className={styles.fieldControl}
                      id="f-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      maxLength={254}
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby="f-email-error"
                      value={email}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEmail(val);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: validateEmail(val.trim()) }));
                      }}
                      onBlur={() => {
                        if (email.trim() !== "" || touched.email) {
                          setTouched((prev) => ({ ...prev, email: true }));
                          setErrors((prev) => ({ ...prev, email: validateEmail(email.trim()) }));
                        }
                      }}
                    />
                    {errors.email && (
                      <p className={styles.fieldError} id="f-email-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="f-subject">
                      Subject
                    </label>
                    <input
                      className={styles.fieldControl}
                      id="f-subject"
                      name="subject"
                      type="text"
                      maxLength={160}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="f-message">
                      Your message
                    </label>
                    <textarea
                      ref={msgRef}
                      className={`${styles.fieldControl} ${styles.fieldTextarea}`}
                      id="f-message"
                      name="message"
                      rows={3}
                      maxLength={4000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {/* Honeypot */}
                  <div className={styles.hp} aria-hidden="true">
                    <label htmlFor="f-website">Website</label>
                    <input
                      id="f-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <button
                    className={`${buttonStyles.button} ${buttonStyles.honey} ${styles.sendBtn}`}
                    type="submit"
                  >
                    <span>Send enquiry</span>
                    <svg className={styles.sendArrow} viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M5 12h13M13 6l6 6-6 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {status && (
                    <div
                      className={[
                        styles.formStatus,
                        status.type === "success" ? styles.formStatusSuccess : styles.formStatusError,
                      ].join(" ")}
                      role="status"
                      aria-live="polite"
                    >
                      <strong>{status.title}</strong>
                      {status.detail ? (
                        <span>{status.detail}</span>
                      ) : (
                        <span>
                          We’ve prepared your enquiry to{" "}
                          <a href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a>. Just press send in your mail app.
                          Nothing opened?{" "}
                          {status.mailtoHref && <a href={status.mailtoHref}>Try again</a>} or{" "}
                          <button type="button" className={styles.linkBtn} onClick={handleCopy}>
                            {copied ? "copied ✓" : "copy your message"}
                          </button>{" "}
                          and email us directly.
                        </span>
                      )}
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Track 3: Community Testimonials */}
            <div className={styles.testimonialCol} data-reveal style={revealDelay(180)}>
              <Eyebrow tone="light">Testimonials</Eyebrow>
              <h2 className={styles.testTitle}>
                What our communities
                <br />
                say about <em>our work.</em>
              </h2>

              <div className={styles.testCarousel} aria-live="polite">
                <div key={currentTestimonial.id} className={styles.testSlide}>
                  <blockquote className={styles.testBlockquote}>
                    <span className={styles.testQuoteMark} aria-hidden="true">
                      “
                    </span>
                    <p className={styles.testQuoteText}>{currentTestimonial.quote}</p>
                  </blockquote>

                  <div className={styles.testAuthor}>
                    <img
                      src={currentTestimonial.image}
                      alt={currentTestimonial.name}
                      width={56}
                      height={56}
                      className={styles.testAvatar}
                    />
                    <div>
                      <p className={styles.testName}>{currentTestimonial.name}</p>
                      <p className={styles.testRole}>{currentTestimonial.role}</p>
                    </div>
                  </div>
                </div>

                <div className={styles.testControls}>
                  <div className={styles.testArrows}>
                    <button
                      type="button"
                      className={styles.testArrowBtn}
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setActiveTestimonialIdx((prev) =>
                          prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                        )
                      }
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M15 5l-7 7 7 7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className={styles.testArrowBtn}
                      aria-label="Next testimonial"
                      onClick={() =>
                        setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                      }
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  <div className={styles.testDots} role="tablist" aria-label="Select testimonial">
                    {TESTIMONIALS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeTestimonialIdx}
                        aria-label={`Testimonial ${idx + 1}: ${item.name}`}
                        className={[
                          styles.testDot,
                          idx === activeTestimonialIdx && styles.testDotActive,
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        onClick={() => setActiveTestimonialIdx(idx)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <SectionTransition
          flip
          className={styles.heroWave}
          layers={[
            { color: "#547039", opacity: 0.56 },
            { color: "#b9c98a", opacity: 0.64 },
            { color: "#f8f4e9" },
          ]}
        />
      </section>

      {/* 2. COMPACT HORIZONTAL OUR LOCATIONS SECTION */}
      <section className={styles.locationsSection} aria-labelledby="locations-heading">
        <div className="container">
          <div className={styles.locationsGrid}>
            <div className={styles.locationsHeader}>
              <Eyebrow>Our Locations</Eyebrow>
              <h2 id="locations-heading" className={styles.locationsHeading}>
                Closer to our communities.
              </h2>
            </div>

            <div className={styles.locationsDirectory}>
              <div className={styles.locBarWrap}>
                <div ref={locLayerRef} className={styles.locIndicatorLayer} aria-hidden="true">
                  <span
                    className={[
                      styles.locGlow,
                      locIndicator.visible && styles.locIndicatorVisible,
                      locIndicator.animate && styles.locIndicatorAnimate,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={{
                      transform: `translate3d(calc(${locIndicator.glowX}px - 50%), -50%, 0)`,
                    }}
                  />
                  <span
                    className={[
                      styles.locUnderline,
                      locIndicator.visible && styles.locIndicatorVisible,
                      locIndicator.animate && styles.locIndicatorAnimate,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={{
                      width: `${locIndicator.lineW}px`,
                      transform: `translate3d(${locIndicator.lineX}px, 0, 0)`,
                    }}
                  />
                </div>

                <div className={styles.locTabs} role="tablist" aria-label="Office locations">
                  {OFFICES.map((office) => {
                    const isSelected = office.id === activeOfficeId;
                    return (
                      <button
                        key={office.id}
                        type="button"
                        role="tab"
                        id={`tab-${office.id}`}
                        aria-selected={isSelected}
                        aria-controls={`panel-${office.id}`}
                        className={[styles.locTab, isSelected && styles.locTabActive]
                          .filter(Boolean)
                          .join(" ")}
                        onClick={() => setActiveOfficeId(office.id)}
                      >
                        <span
                          ref={(el) => {
                            locLabelRefs.current[office.id] = el;
                          }}
                          className={styles.locTabLabel}
                          data-text={office.label}
                        >
                          {office.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.locStage} aria-live="polite">
                <div
                  key={activeOffice.id}
                  id={`panel-${activeOffice.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${activeOffice.id}`}
                  className={styles.locDetailPanel}
                >
                  <div className={styles.locDetailTop}>
                    <p className={styles.locKicker}>{activeOffice.kicker}</p>
                    <h3 className={styles.locTitle}>{activeOffice.title}</h3>
                    <address className={styles.locAddress}>{activeOffice.address}</address>
                  </div>

                  <ul className={styles.locMetaRow}>
                    <li className={styles.locMetaItem}>
                      <a href={PHONE_HREF} className={styles.locActionLink}>
                        <Icon name="phone" size={17} strokeWidth={1.7} />
                        <span>
                          {PHONE_DISPLAY}{" "}
                          {activeOffice.phoneNote && <small>{activeOffice.phoneNote}</small>}
                        </span>
                      </a>
                    </li>
                    <li className={styles.locMetaItem}>
                      <a href={activeMailHref} className={styles.locActionLink}>
                        <Icon name="mail" size={17} strokeWidth={1.7} />
                        <span>{FALLBACK_EMAIL}</span>
                      </a>
                    </li>
                    <li className={styles.locMetaItem}>
                      <a
                        href={activeOffice.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.locActionLink}
                      >
                        <Icon name="mapPin" size={17} strokeWidth={1.7} />
                        <span>
                          View on Google Maps
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterTransition className={styles.contactFooterHills} />
    </div>
  );
}
