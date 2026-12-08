"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import styles from "./DonatePageContent.module.css";

const PRESETS = [500, 1000, 2500, 5000] as const;

type VerifiedDonation = {
  id: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  cause: string;
  amountInr: number;
  amountPaise: number;
  currency: string;
  frequency: "one-time" | "monthly";
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
};

type RazorpaySuccessResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayFailedEvent = {
  error?: {
    description?: string;
    reason?: string;
    metadata?: { payment_id?: string };
  };
};

type RazorpayInstance = {
  open: () => void;
  on: (event: "payment.failed", handler: (res: RazorpayFailedEvent) => void) => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.Razorpay)), { once: true });
      existing.addEventListener("error", () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const CAUSES = [
  {
    value: "Beekeeping Training for Adivasi Farmers",
    titleId: "cause-bee-title",
    descId: "cause-bee-desc",
    titleTop: "Beekeeping Training",
    titleBottom: "for Adivasi Farmers",
    description: "Equip Adivasi farmers with beekeeping skills to create sustainable income.",
    image: "/images/donate/donate-beekeeping.jpg",
    width: 353,
    height: 165,
    alt: "An Adivasi farmer in a bee veil holding a honeycomb frame beside wooden hives",
  },
  {
    value: "General Fund",
    titleId: "cause-gen-title",
    descId: "cause-gen-desc",
    titleTop: "General Fund",
    titleBottom: null,
    description: "Support our ongoing programs in livelihoods, education and community development.",
    image: "/images/donate/donate-general-fund.jpg",
    width: 352,
    height: 154,
    alt: "A community group of women and men standing together in a forest clearing",
  },
] as const;

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const inrWhole = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function DonatePageContent() {
  const [cause, setCause] = useState<string>(CAUSES[0].value);
  const [preset, setPreset] = useState<number | null>(1000);
  const [lastPreset, setLastPreset] = useState<number>(1000);
  const [customRaw, setCustomRaw] = useState("");
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [customError, setCustomError] = useState("");
  const [donorModalOpen, setDonorModalOpen] = useState(false);
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [donorFormError, setDonorFormError] = useState("");
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [flowError, setFlowError] = useState("");
  const [verifiedDonation, setVerifiedDonation] = useState<VerifiedDonation | null>(null);

  const customInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const checkoutHandledRef = useRef(false);

  const customNumber = parseInt(customRaw.replace(/\D/g, ""), 10) || 0;
  const baseAmount = customNumber > 0 ? customNumber : (preset ?? 0);
  const targetTotal = baseAmount;

  const [displayTotal, setDisplayTotal] = useState<number>(targetTotal);
  const shownRef = useRef<number>(targetTotal);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || shownRef.current === targetTotal) {
      shownRef.current = targetTotal;
      setDisplayTotal(targetTotal);
      return;
    }

    const from = shownRef.current;
    const start = performance.now();
    const dur = 320;
    let rafId = 0;

    const step = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      const next = from + (targetTotal - from) * eased;
      shownRef.current = k < 1 ? next : targetTotal;
      setDisplayTotal(k < 1 ? next : targetTotal);
      if (k < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [targetTotal]);

  const handlePresetChange = (val: number) => {
    setPreset(val);
    setLastPreset(val);
    setCustomRaw("");
    setCustomError("");
  };

  const handleCustomChange = (val: string) => {
    const digits = val.replace(/\D/g, "").replace(/^0+/, "").slice(0, 7);
    setCustomRaw(digits ? Number(digits).toLocaleString("en-IN") : "");
    setCustomError("");
    if (digits) {
      setPreset(null);
    } else {
      setPreset(lastPreset);
    }
  };

  useEffect(() => {
    if (!donorModalOpen) return;
    nameInputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !checkoutBusy) {
        setDonorModalOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [donorModalOpen, checkoutBusy]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!baseAmount || baseAmount <= 0) {
      setCustomError("Please choose or enter a valid amount.");
      customInputRef.current?.focus();
      return;
    }
    setFlowError("");
    setDonorFormError("");
    setDonorModalOpen(true);
  };

  const recordOutcome = async (
    donationId: string,
    status: "failed" | "cancelled",
    reason: string,
    paymentId?: string
  ) => {
    await fetch("/api/donations/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        donationId,
        status,
        reason,
        razorpayPaymentId: paymentId ?? null,
      }),
    }).catch(() => null);
  };

  const handleProceedToCheckout = async (e: FormEvent) => {
    e.preventDefault();
    if (checkoutBusy) return;

    const trimmedName = donorName.trim();
    const trimmedEmail = donorEmail.trim();
    const trimmedPhone = donorPhone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      setDonorFormError("Please enter your full name (at least 2 characters).");
      nameInputRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setDonorFormError("Please enter a valid dummy email address.");
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setDonorFormError("Please enter a valid 10–15 digit phone number.");
      return;
    }

    setDonorFormError("");
    setFlowError("");
    setCheckoutBusy(true);
    checkoutHandledRef.current = false;

    try {
      const orderRes = await fetch("/api/donations/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cause,
          amountInr: baseAmount,
          frequency,
          donorName: trimmedName,
          donorEmail: trimmedEmail,
          donorPhone: trimmedPhone,
        }),
      });

      const orderData = (await orderRes.json().catch(() => ({}))) as {
        donationId?: string;
        orderId?: string;
        amountPaise?: number;
        currency?: string;
        keyId?: string;
        error?: string;
      };

      if (!orderRes.ok || !orderData.orderId || !orderData.keyId || !orderData.donationId) {
        setDonorFormError(orderData.error || "Could not create Razorpay test order.");
        setCheckoutBusy(false);
        return;
      }

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        setDonorFormError("Unable to load Razorpay Checkout. Please check your network and retry.");
        setCheckoutBusy(false);
        return;
      }

      const donationId = orderData.donationId;
      const freqLabel =
        frequency === "monthly" ? "Monthly (Simulated Preference)" : "One-time";

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amountPaise,
        currency: orderData.currency ?? "INR",
        name: "UTMT Society (Test Mode)",
        description: `${cause} · ${freqLabel}`,
        image: `${window.location.origin}/icon.png`,
        order_id: orderData.orderId,
        prefill: {
          name: trimmedName,
          email: trimmedEmail,
          contact: trimmedPhone,
        },
        notes: {
          donationId,
          mode: "sandbox_test",
        },
        theme: {
          color: "#3d5522",
        },
        handler: async (response: RazorpaySuccessResponse) => {
          checkoutHandledRef.current = true;
          try {
            const verifyRes = await fetch("/api/donations/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                donationId,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = (await verifyRes.json().catch(() => ({}))) as {
              verified?: boolean;
              donation?: VerifiedDonation;
              error?: string;
            };

            if (!verifyRes.ok || !verifyData.verified || !verifyData.donation) {
              setFlowError(
                verifyData.error || "Server-side payment verification failed. Please retry."
              );
              setDonorModalOpen(false);
              setCheckoutBusy(false);
              return;
            }

            setVerifiedDonation(verifyData.donation);
            setDonorModalOpen(false);
            setCheckoutBusy(false);
          } catch {
            setFlowError("Network error while verifying your test payment. Please try again.");
            setDonorModalOpen(false);
            setCheckoutBusy(false);
          }
        },
        modal: {
          ondismiss: async () => {
            if (checkoutHandledRef.current) return;
            await recordOutcome(donationId, "cancelled", "Checkout closed by user.");
            setFlowError("Checkout was cancelled before payment completion. You can retry anytime.");
            setDonorModalOpen(false);
            setCheckoutBusy(false);
          },
        },
      });

      rzp.on("payment.failed", async (failed: RazorpayFailedEvent) => {
        checkoutHandledRef.current = true;
        const reason =
          failed.error?.description || failed.error?.reason || "Test payment failed in Razorpay.";
        await recordOutcome(
          donationId,
          "failed",
          reason,
          failed.error?.metadata?.payment_id
        );
        setFlowError(`Test payment failed: ${reason}`);
        setDonorModalOpen(false);
        setCheckoutBusy(false);
      });

      setDonorModalOpen(false);
      rzp.open();
    } catch {
      setDonorFormError("Network error while connecting to the donation server. Please retry.");
      setCheckoutBusy(false);
    }
  };

  return (
    <section className={styles.donate} aria-labelledby="donate-title">
      <div className={styles.donateInner}>
        {/* LEFT: intro + cause selection */}
        <section className={styles.causesCol} aria-labelledby="donate-title">
          <header className={styles.intro}>
            <h1 className={styles.introTitle} id="donate-title">
              Donate Now
            </h1>
            <span className={styles.introRule} aria-hidden="true" />
            <p className={styles.introLead}>
              Support forest communities, empower local livelihoods, and build a more sustainable and equitable future.
            </p>
          </header>

          <div className={styles.causesHead}>
            <h2 className={styles.causesTitle} id="cause-title">
              Choose a Cause
            </h2>
            <span className={styles.causesRule} aria-hidden="true" />
          </div>

          <div className={styles.causes} role="radiogroup" aria-labelledby="cause-title">
            <PhotoAccents
              dots={[
                { color: "honey", size: 9, top: "-12px", left: "-12px", hideOnMobile: true, delay: 160 },
                { color: "slate", size: 6, top: "44%", left: "-14px", hideOnMobile: true, delay: 220 },
                { color: "botanical", size: 8, bottom: "-12px", left: "16%", hideOnMobile: true, delay: 280 },
              ]}
            />
            {CAUSES.map((item) => {
              const isSelected = cause === item.value;
              return (
                <label key={item.value} className={styles.cause}>
                  <span className={styles.causeMedia}>
                    <img src={item.image} width={item.width} height={item.height} alt={item.alt} />
                  </span>
                  <span className={styles.causeBody}>
                    <span className={styles.causeTitle} id={item.titleId}>
                      {item.titleTop}
                      {item.titleBottom && (
                        <>
                          {" "}
                          <br className={styles.brWide} />
                          {item.titleBottom}
                        </>
                      )}
                    </span>
                    <span className={styles.causeDesc} id={item.descId}>
                      {item.description}
                    </span>
                  </span>
                  <input
                    className={styles.srInput}
                    type="radio"
                    name="cause"
                    value={item.value}
                    form="donate-form"
                    aria-labelledby={item.titleId}
                    aria-describedby={item.descId}
                    checked={isSelected}
                    onChange={() => setCause(item.value)}
                  />
                  <span className={`${styles.radio} ${styles.radioCause}`} aria-hidden="true" />
                </label>
              );
            })}
          </div>
        </section>

        {/* RIGHT: contribution panel */}
        <aside className={styles.contrib} aria-labelledby="contrib-title">
          <form className={styles.contribForm} id="donate-form" noValidate onSubmit={handleSubmit}>
            <h2 className={styles.contribTitle} id="contrib-title">
              Your Contribution
            </h2>

            <p className={styles.contribLabel} id="amount-label">
              Select an amount
            </p>
            <div className={styles.amounts} role="radiogroup" aria-labelledby="amount-label">
              {PRESETS.map((amt) => (
                <label key={amt} className={styles.pill}>
                  <input
                    className={styles.srInput}
                    type="radio"
                    name="amount"
                    value={amt}
                    checked={preset === amt && customNumber === 0}
                    onChange={() => handlePresetChange(amt)}
                  />
                  <span className={styles.pillFace}>{inrWhole.format(amt)}</span>
                </label>
              ))}
            </div>

            <label className={`${styles.contribLabel} ${styles.contribLabelCustom}`} htmlFor="dn-custom">
              Or enter a custom amount
            </label>
            <div
              className={[
                styles.amountField,
                customNumber > 0 && styles.isActive,
                customError && styles.hasError,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className={styles.amountPrefix} aria-hidden="true">
                ₹
              </span>
              <input
                ref={customInputRef}
                className={styles.amountInput}
                id="dn-custom"
                name="custom_amount"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                maxLength={9}
                placeholder="Enter an amount"
                aria-invalid={customError ? "true" : undefined}
                aria-describedby="dn-custom-error"
                value={customRaw}
                onChange={(e) => handleCustomChange(e.target.value)}
              />
            </div>
            <p className={styles.contribError} id="dn-custom-error" role="alert">
              {customError}
            </p>

            <p className={`${styles.contribLabel} ${styles.contribLabelFreq}`} id="freq-label">
              Frequency
            </p>
            <div className={styles.freqs} role="radiogroup" aria-labelledby="freq-label">
              <label className={styles.freq}>
                <input
                  className={styles.srInput}
                  type="radio"
                  name="frequency"
                  value="one-time"
                  checked={frequency === "one-time"}
                  onChange={() => setFrequency("one-time")}
                />
                <span className={styles.freqFace}>
                  <span className={`${styles.radio} ${styles.radioFreq}`} aria-hidden="true" />
                  One-time
                </span>
              </label>
              <label className={styles.freq}>
                <input
                  className={styles.srInput}
                  type="radio"
                  name="frequency"
                  value="monthly"
                  checked={frequency === "monthly"}
                  onChange={() => setFrequency("monthly")}
                />
                <span className={styles.freqFace}>
                  <span className={`${styles.radio} ${styles.radioFreq}`} aria-hidden="true" />
                  Monthly
                </span>
              </label>
            </div>
            {frequency === "monthly" && (
              <p className={styles.freqSimNote}>
                Simulated monthly contribution preference for this test demonstration (no recurring mandate created).
              </p>
            )}

            <div className={styles.total}>
              <span className={styles.totalLabel}>Total Contribution</span>
              <span className={styles.totalValue} aria-hidden="true">
                {inr.format(displayTotal)}
              </span>
              <span className="visually-hidden" aria-live="polite">
                Total contribution {inr.format(targetTotal)}
              </span>
            </div>

            <button className={styles.btnDonate} type="submit" disabled={checkoutBusy}>
              {checkoutBusy ? "Preparing Test Checkout…" : "Donate Now"}
            </button>

            <p className={styles.taxNote}>
              <svg className={styles.taxNoteLeaf} viewBox="0 0 32 28" aria-hidden="true">
                <path d="M15.2 25C7.4 24.6 2.6 18.7 2.4 7.8c8.6.6 13.6 6 12.8 17.2Z" />
                <path d="M16.8 25c-.2-9.4 4.6-15.7 13-17.2.4 9.8-4.6 16.4-13 17.2Z" />
              </svg>
              <span>
                <strong>Tax benefit:</strong> 50% under Section 80G of the Income Tax Act.
              </span>
            </p>

            {flowError && (
              <div className={styles.dnErrorBox} role="alert">
                <p>{flowError}</p>
                <button
                  type="button"
                  className={styles.retryBtn}
                  onClick={() => {
                    setFlowError("");
                    setDonorModalOpen(true);
                  }}
                >
                  Retry Test Donation
                </button>
              </div>
            )}
          </form>
        </aside>

        <hr className={styles.donateRule} />
      </div>

      {/* Donor Information Modal */}
      {donorModalOpen && (
        <div
          className={styles.modalOverlay}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget && !checkoutBusy) {
              setDonorModalOpen(false);
            }
          }}
        >
          <div
            className={styles.modalCard}
            role="dialog"
            aria-modal="true"
            aria-labelledby="donor-modal-title"
          >
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalEyebrow}>Razorpay Test Mode</p>
                <h2 id="donor-modal-title" className={styles.modalTitle}>
                  Donor Information
                </h2>
              </div>
              <button
                type="button"
                className={styles.modalClose}
                aria-label="Close donor information dialog"
                disabled={checkoutBusy}
                onClick={() => setDonorModalOpen(false)}
              >
                &times;
              </button>
            </div>

            <div className={styles.testNotice}>
              <strong>TEST ENVIRONMENT:</strong> Enter dummy personal details only. No real money or bank settlement will occur.
            </div>

            <div className={styles.modalSummary}>
              <div>
                <span>Selected Cause</span>
                <strong>{cause}</strong>
              </div>
              <div>
                <span>Amount</span>
                <strong>{inr.format(baseAmount)}</strong>
              </div>
              <div>
                <span>Frequency</span>
                <strong>
                  {frequency === "monthly" ? "Monthly (Simulated Preference)" : "One-time"}
                </strong>
              </div>
            </div>

            <form className={styles.modalForm} onSubmit={handleProceedToCheckout} noValidate>
              <label className={styles.modalField}>
                <span>Full Name</span>
                <input
                  ref={nameInputRef}
                  type="text"
                  name="donorName"
                  placeholder="e.g. Aarav Sharma"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  required
                />
              </label>

              <label className={styles.modalField}>
                <span>Email Address</span>
                <input
                  type="email"
                  name="donorEmail"
                  placeholder="e.g. test.donor@example.com"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  required
                />
              </label>

              <label className={styles.modalField}>
                <span>Phone Number</span>
                <input
                  type="tel"
                  name="donorPhone"
                  placeholder="e.g. 9876543210"
                  value={donorPhone}
                  onChange={(e) => setDonorPhone(e.target.value)}
                  required
                />
              </label>

              {donorFormError && (
                <p className={styles.modalError} role="alert">
                  {donorFormError}
                </p>
              )}

              <div className={styles.modalActions}>
                <button
                  type="button"
                  className={styles.modalCancelBtn}
                  disabled={checkoutBusy}
                  onClick={() => setDonorModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={styles.modalSubmitBtn}
                  disabled={checkoutBusy}
                >
                  {checkoutBusy ? "Opening Checkout…" : "Proceed to Razorpay Test Checkout"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Verified Test Donation Success Experience */}
      {verifiedDonation && (
        <div className={styles.modalOverlay} role="presentation">
          <div
            className={styles.successCard}
            role="dialog"
            aria-modal="true"
            aria-labelledby="donation-success-title"
          >
            <div className={styles.successCheck} aria-hidden="true">
              <svg viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" />
                <path d="M11 18.5l4.8 4.8L25 13.5" />
              </svg>
            </div>

            <p className={styles.successBanner}>
              TEST DONATION — No real money has been deducted.
            </p>

            <h2 id="donation-success-title" className={styles.successTitle}>
              Thank you for making a difference.
            </h2>
            <p className={styles.successSubtitle}>
              Your test donation has been successfully processed.
            </p>

            <dl className={styles.successDetails}>
              <div>
                <dt>Contribution Amount</dt>
                <dd>{inr.format(verifiedDonation.amountInr)}</dd>
              </div>
              <div>
                <dt>Selected Cause</dt>
                <dd>{verifiedDonation.cause}</dd>
              </div>
              <div>
                <dt>Donation Frequency</dt>
                <dd>
                  {verifiedDonation.frequency === "monthly"
                    ? "Monthly (Simulated Preference)"
                    : "One-time"}
                </dd>
              </div>
              <div>
                <dt>Donor Name</dt>
                <dd>{verifiedDonation.donorName}</dd>
              </div>
              <div>
                <dt>Donation Reference</dt>
                <dd>
                  {verifiedDonation.id}
                  {verifiedDonation.razorpayPaymentId
                    ? ` · ${verifiedDonation.razorpayPaymentId}`
                    : ""}
                </dd>
              </div>
              <div>
                <dt>Transaction Date</dt>
                <dd>
                  {new Intl.DateTimeFormat("en-IN", {
                    dateStyle: "long",
                    timeStyle: "short",
                  }).format(new Date(verifiedDonation.updatedAt))}
                </dd>
              </div>
            </dl>

            <div className={styles.successActions}>
              <a
                href={`/api/donations/${encodeURIComponent(verifiedDonation.id)}/receipt`}
                className={styles.receiptBtn}
              >
                Download Sample Receipt
              </a>
              <Link href="/" className={styles.homeBtn}>
                Return to Homepage
              </Link>
            </div>

            <button
              type="button"
              className={styles.resetFlowBtn}
              onClick={() => setVerifiedDonation(null)}
            >
              Make another test donation
            </button>
          </div>
        </div>
      )}

      <FooterTransition />
    </section>
  );
}
