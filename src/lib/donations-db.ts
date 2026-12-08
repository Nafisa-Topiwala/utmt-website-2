import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export type DonationStatus = "pending" | "successful" | "failed" | "cancelled";
export type DonationFrequency = "one-time" | "monthly";

export type DonationRecord = {
  id: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  cause: string;
  amountInr: number;
  amountPaise: number;
  currency: string;
  frequency: DonationFrequency;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  status: DonationStatus;
  failureReason: string | null;
  createdAt: string;
  updatedAt: string;
};

type DbRow = {
  id: string;
  donor_name: string;
  donor_email: string;
  donor_phone: string;
  cause: string;
  amount_inr: number;
  amount_paise: number;
  currency: string;
  frequency: DonationFrequency;
  razorpay_order_id: string;
  razorpay_payment_id: string | null;
  status: DonationStatus;
  failure_reason: string | null;
  created_at: string;
  updated_at: string;
};

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  const dataDir = path.join(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, "donations.db");

  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS donations (
      id TEXT PRIMARY KEY,
      donor_name TEXT NOT NULL,
      donor_email TEXT NOT NULL,
      donor_phone TEXT NOT NULL,
      cause TEXT NOT NULL,
      amount_inr INTEGER NOT NULL,
      amount_paise INTEGER NOT NULL,
      currency TEXT NOT NULL DEFAULT 'INR',
      frequency TEXT NOT NULL CHECK(frequency IN ('one-time', 'monthly')),
      razorpay_order_id TEXT UNIQUE NOT NULL,
      razorpay_payment_id TEXT UNIQUE,
      status TEXT NOT NULL CHECK(status IN ('pending', 'successful', 'failed', 'cancelled')),
      failure_reason TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_donations_order_id ON donations(razorpay_order_id);
  `);

  dbInstance = db;
  return db;
}

function mapRow(row: DbRow): DonationRecord {
  return {
    id: row.id,
    donorName: row.donor_name,
    donorEmail: row.donor_email,
    donorPhone: row.donor_phone,
    cause: row.cause,
    amountInr: row.amount_inr,
    amountPaise: row.amount_paise,
    currency: row.currency,
    frequency: row.frequency,
    razorpayOrderId: row.razorpay_order_id,
    razorpayPaymentId: row.razorpay_payment_id,
    status: row.status,
    failureReason: row.failure_reason,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function createPendingDonation(input: {
  id: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  cause: string;
  amountInr: number;
  amountPaise: number;
  frequency: DonationFrequency;
  razorpayOrderId: string;
}): DonationRecord {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO donations (
      id, donor_name, donor_email, donor_phone, cause,
      amount_inr, amount_paise, currency, frequency,
      razorpay_order_id, razorpay_payment_id, status, failure_reason,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'INR', ?, ?, NULL, 'pending', NULL, ?, ?)`
  ).run(
    input.id,
    input.donorName,
    input.donorEmail,
    input.donorPhone,
    input.cause,
    input.amountInr,
    input.amountPaise,
    input.frequency,
    input.razorpayOrderId,
    now,
    now
  );

  return getDonationById(input.id)!;
}

export function getDonationById(id: string): DonationRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM donations WHERE id = ? LIMIT 1")
    .get(id) as DbRow | undefined;
  return row ? mapRow(row) : null;
}

export function getDonationByOrderId(orderId: string): DonationRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM donations WHERE razorpay_order_id = ? LIMIT 1")
    .get(orderId) as DbRow | undefined;
  return row ? mapRow(row) : null;
}

export function markDonationSuccessful(params: {
  id: string;
  razorpayPaymentId: string;
}): DonationRecord | null {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `UPDATE donations
     SET status = 'successful',
         razorpay_payment_id = ?,
         failure_reason = NULL,
         updated_at = ?
     WHERE id = ? AND status != 'successful'`
  ).run(params.razorpayPaymentId, now, params.id);

  return getDonationById(params.id);
}

export function markDonationOutcome(params: {
  id: string;
  status: "failed" | "cancelled";
  razorpayPaymentId?: string | null;
  failureReason?: string | null;
}): DonationRecord | null {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `UPDATE donations
     SET status = ?,
         razorpay_payment_id = COALESCE(?, razorpay_payment_id),
         failure_reason = ?,
         updated_at = ?
     WHERE id = ? AND status = 'pending'`
  ).run(
    params.status,
    params.razorpayPaymentId ?? null,
    params.failureReason ?? null,
    now,
    params.id
  );

  return getDonationById(params.id);
}
