import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getDonationById } from "@/lib/donations-db";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getLogoDataUri(): string {
  try {
    const logoPath = path.join(process.cwd(), "src", "assets", "images", "brand", "utmt-logo.png");
    const buf = fs.readFileSync(logoPath);
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    return "";
  }
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const record = getDonationById(id);

  if (!record || record.status !== "successful") {
    return NextResponse.json(
      { error: "Verified test donation receipt not found." },
      { status: 404 }
    );
  }

  const amountFormatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(record.amountInr);

  const dateFormatted = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(record.updatedAt));

  const frequencyLabel =
    record.frequency === "monthly"
      ? "Monthly (Simulated Preference — Test Mode)"
      : "One-time (Test Mode)";

  const logoSrc = getLogoDataUri();

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Sample Donation Receipt — ${escapeHtml(record.id)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 36px 20px;
      background: #f6f2e4;
      color: #293e1c;
      font-family: "Lato", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .sheet {
      position: relative;
      max-width: 720px;
      margin: 0 auto;
      padding: 40px 44px;
      background: #fffdf6;
      border: 1px solid rgba(67, 91, 41, 0.22);
      border-radius: 18px;
      overflow: hidden;
    }
    .watermark {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-24deg);
      font-size: 28px;
      font-weight: 800;
      letter-spacing: 0.14em;
      color: rgba(180, 72, 32, 0.12);
      text-align: center;
      pointer-events: none;
      white-space: nowrap;
      z-index: 0;
    }
    .content { position: relative; z-index: 1; }
    .banner {
      padding: 10px 14px;
      margin-bottom: 24px;
      border-radius: 8px;
      background: #fff3d1;
      border: 1px solid #e2b84a;
      color: #5c3d00;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      text-align: center;
    }
    .head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      padding-bottom: 22px;
      border-bottom: 2px solid #ffb600;
    }
    .brand { display: flex; align-items: center; gap: 14px; }
    .brand img { width: 56px; height: 56px; object-fit: contain; border-radius: 50%; }
    .brand h1 { margin: 0; font-family: Georgia, serif; font-size: 20px; color: #293e1c; }
    .brand p { margin: 3px 0 0; font-size: 12px; color: #5b6d46; }
    .ref { text-align: right; font-size: 12px; color: #5b6d46; }
    .ref strong { display: block; font-size: 13px; color: #293e1c; margin-top: 2px; }
    .heroAmount {
      margin: 26px 0;
      padding: 20px 24px;
      border-radius: 12px;
      background: linear-gradient(120deg, #eff4df 0%, #f8f5eb 100%);
      border: 1px solid rgba(67, 91, 41, 0.16);
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 16px;
    }
    .heroAmount span { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #435b29; }
    .heroAmount strong { font-family: Georgia, serif; font-size: 30px; color: #293e1c; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th, td {
      padding: 11px 6px;
      border-bottom: 1px solid rgba(67, 91, 41, 0.14);
      font-size: 14px;
      text-align: left;
    }
    th { width: 38%; color: #5b6d46; font-weight: 600; }
    td { color: #293e1c; font-weight: 700; }
    .foot {
      margin-top: 26px;
      padding-top: 16px;
      border-top: 1px solid rgba(67, 91, 41, 0.16);
      font-size: 12px;
      line-height: 1.55;
      color: #5b6d46;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .sheet { border: 0; border-radius: 0; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="watermark">SAMPLE — NOT VALID FOR TAX PURPOSES</div>
    <div class="content">
      <div class="banner">SAMPLE — NOT VALID FOR TAX PURPOSES · TEST DONATION (NO REAL MONEY DEDUCTED)</div>
      <div class="head">
        <div class="brand">
          ${logoSrc ? `<img src="${logoSrc}" alt="UTMT Society Logo" />` : ""}
          <div>
            <h1>Under The Mango Tree Society</h1>
            <p>Academic Sandbox Demonstration · Razorpay Test Mode</p>
          </div>
        </div>
        <div class="ref">
          Sample Receipt Ref
          <strong>${escapeHtml(record.id)}</strong>
        </div>
      </div>

      <div class="heroAmount">
        <span>Test Contribution Amount</span>
        <strong>${escapeHtml(amountFormatted)}</strong>
      </div>

      <table>
        <tbody>
          <tr><th>Donor Name</th><td>${escapeHtml(record.donorName)}</td></tr>
          <tr><th>Email Address</th><td>${escapeHtml(record.donorEmail)}</td></tr>
          <tr><th>Phone Number</th><td>${escapeHtml(record.donorPhone)}</td></tr>
          <tr><th>Selected Cause</th><td>${escapeHtml(record.cause)}</td></tr>
          <tr><th>Donation Frequency</th><td>${escapeHtml(frequencyLabel)}</td></tr>
          <tr><th>Razorpay Order ID</th><td>${escapeHtml(record.razorpayOrderId)}</td></tr>
          <tr><th>Razorpay Payment ID</th><td>${escapeHtml(record.razorpayPaymentId ?? "—")}</td></tr>
          <tr><th>Transaction Status</th><td>Verified (Test Mode)</td></tr>
          <tr><th>Transaction Date</th><td>${escapeHtml(dateFormatted)} IST</td></tr>
        </tbody>
      </table>

      <p class="foot">
        <strong>Disclaimer:</strong> This document is a sample receipt generated from a Razorpay Test Mode sandbox for academic demonstration purposes only. No real funds were transferred or settled, and this document is <strong>not</strong> an official Section 80G tax-exemption certificate.
      </p>
    </div>
  </div>
</body>
</html>`;

  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="UTMT-Sample-Receipt-${record.id}.html"`,
      "Cache-Control": "no-store",
    },
  });
}
