import crypto from "node:crypto";

export class RazorpayConfigError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 503) {
    super(message);
    this.name = "RazorpayConfigError";
    this.statusCode = statusCode;
  }
}

export class RazorpayApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "RazorpayApiError";
    this.statusCode = statusCode;
  }
}

export type RazorpayConfig = {
  keyId: string;
  keySecret: string;
};

export type RazorpayOrderResponse = {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
};

export type RazorpayPaymentResponse = {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: string;
};

/**
 * Loads and validates Razorpay Test Mode credentials on the server.
 * Rejects missing credentials and any non-test (live) key IDs.
 */
export function getRazorpayConfig(): RazorpayConfig {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim() ?? "";
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() ?? "";

  if (!keyId || !keySecret) {
    throw new RazorpayConfigError(
      "Razorpay test credentials are not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env.local and restart the server.",
      503
    );
  }

  if (!keyId.startsWith("rzp_test_")) {
    throw new RazorpayConfigError(
      "Only Razorpay Test Mode credentials (rzp_test_...) are permitted in this academic sandbox. Live-mode credentials are rejected.",
      400
    );
  }

  return { keyId, keySecret };
}

function getAuthHeader(config: RazorpayConfig): string {
  const token = Buffer.from(`${config.keyId}:${config.keySecret}`, "utf8").toString("base64");
  return `Basic ${token}`;
}

export async function createRazorpayOrder(params: {
  amountPaise: number;
  currency: string;
  receipt: string;
  notes: Record<string, string>;
}): Promise<{ order: RazorpayOrderResponse; keyId: string }> {
  const config = getRazorpayConfig();

  let res: Response;
  try {
    res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: getAuthHeader(config),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: params.amountPaise,
        currency: params.currency,
        receipt: params.receipt,
        notes: params.notes,
      }),
      cache: "no-store",
    });
  } catch {
    throw new RazorpayApiError(
      "Unable to reach Razorpay sandbox API. Ensure the Next.js server has outbound internet access.",
      502
    );
  }

  const data = (await res.json().catch(() => null)) as
    | (RazorpayOrderResponse & { error?: { description?: string } })
    | null;

  if (!res.ok || !data?.id) {
    const desc = data?.error?.description;
    throw new RazorpayApiError(
      desc
        ? `Razorpay sandbox rejected order creation: ${desc}`
        : "Unable to create Razorpay test order right now. Please check your test credentials and try again.",
      res.status >= 400 && res.status < 500 ? res.status : 502
    );
  }

  return { order: data, keyId: config.keyId };
}

export async function fetchRazorpayPayment(paymentId: string): Promise<{
  payment: RazorpayPaymentResponse;
  keySecret: string;
}> {
  const config = getRazorpayConfig();

  let res: Response;
  try {
    res = await fetch(
      `https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`,
      {
        method: "GET",
        headers: {
          Authorization: getAuthHeader(config),
        },
        cache: "no-store",
      }
    );
  } catch {
    throw new RazorpayApiError(
      "Unable to reach Razorpay sandbox API to verify payment.",
      502
    );
  }

  const data = (await res.json().catch(() => null)) as
    | (RazorpayPaymentResponse & { error?: { description?: string } })
    | null;

  if (!res.ok || !data?.id) {
    const desc = data?.error?.description;
    throw new RazorpayApiError(
      desc ? `Razorpay payment verification error: ${desc}` : "Unable to fetch payment details from Razorpay.",
      res.status >= 400 && res.status < 500 ? res.status : 502
    );
  }

  return { payment: data, keySecret: config.keySecret };
}

/**
 * Verifies Razorpay Checkout payment signature using HMAC-SHA256
 * against the original server-stored order ID and secret.
 */
export function verifyRazorpaySignature(params: {
  orderId: string;
  paymentId: string;
  signature: string;
  keySecret: string;
}): boolean {
  const payload = `${params.orderId}|${params.paymentId}`;
  const expected = crypto
    .createHmac("sha256", params.keySecret)
    .update(payload)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const receivedBuf = Buffer.from(params.signature.trim(), "utf8");

  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}
