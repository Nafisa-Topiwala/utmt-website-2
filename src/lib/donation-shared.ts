import crypto from "node:crypto";
import type { DonationFrequency, DonationRecord } from "./donations-db";

export const ALLOWED_CAUSES = [
  "Beekeeping Training for Adivasi Farmers",
  "General Fund",
] as const;

export const MIN_DONATION_INR = 1;
export const MAX_DONATION_INR = 10_000_000;

export function generateDonationId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `UTMT-TEST-${datePart}-${randPart}`;
}

export function isValidCause(value: unknown): value is (typeof ALLOWED_CAUSES)[number] {
  return typeof value === "string" && (ALLOWED_CAUSES as readonly string[]).includes(value);
}

export function isValidFrequency(value: unknown): value is DonationFrequency {
  return value === "one-time" || value === "monthly";
}

export function parsePositiveAmountInr(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value) || !Number.isInteger(value)) {
    return null;
  }
  if (value < MIN_DONATION_INR || value > MAX_DONATION_INR) {
    return null;
  }
  return value;
}

export function toPublicDonationDto(record: DonationRecord) {
  return {
    id: record.id,
    donorName: record.donorName,
    donorEmail: record.donorEmail,
    donorPhone: record.donorPhone,
    cause: record.cause,
    amountInr: record.amountInr,
    amountPaise: record.amountPaise,
    currency: record.currency,
    frequency: record.frequency,
    razorpayOrderId: record.razorpayOrderId,
    razorpayPaymentId: record.razorpayPaymentId,
    status: record.status,
    failureReason: record.failureReason,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    testMode: true,
  };
}
