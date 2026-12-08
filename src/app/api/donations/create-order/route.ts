import { NextResponse } from "next/server";
import { createPendingDonation } from "@/lib/donations-db";
import {
  generateDonationId,
  isValidCause,
  isValidFrequency,
  parsePositiveAmountInr,
} from "@/lib/donation-shared";
import {
  createRazorpayOrder,
  RazorpayApiError,
  RazorpayConfigError,
} from "@/lib/razorpay";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const cause = body.cause;
    const amountInr = parsePositiveAmountInr(body.amountInr);
    const frequency = body.frequency;
    const donorName = typeof body.donorName === "string" ? body.donorName.trim() : "";
    const donorEmail = typeof body.donorEmail === "string" ? body.donorEmail.trim() : "";
    const donorPhoneRaw = typeof body.donorPhone === "string" ? body.donorPhone.trim() : "";
    const donorPhoneDigits = donorPhoneRaw.replace(/\D/g, "");

    if (!isValidCause(cause)) {
      return NextResponse.json({ error: "Please select a valid donation cause." }, { status: 400 });
    }
    if (amountInr === null) {
      return NextResponse.json(
        { error: "Please enter a valid whole-rupee donation amount (₹1 – ₹1,00,00,000)." },
        { status: 400 }
      );
    }
    if (!isValidFrequency(frequency)) {
      return NextResponse.json({ error: "Please select a valid donation frequency." }, { status: 400 });
    }
    if (donorName.length < 2 || donorName.length > 120) {
      return NextResponse.json(
        { error: "Please enter a full name between 2 and 120 characters." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(donorEmail) || donorEmail.length > 160) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (donorPhoneDigits.length < 10 || donorPhoneDigits.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid phone number (10–15 digits)." },
        { status: 400 }
      );
    }

    const donationId = generateDonationId();
    const amountPaise = Math.round(amountInr * 100);

    const { order, keyId } = await createRazorpayOrder({
      amountPaise,
      currency: "INR",
      receipt: donationId,
      notes: {
        donationId,
        cause,
        frequency,
        environment: "academic_sandbox_test",
      },
    });

    createPendingDonation({
      id: donationId,
      donorName,
      donorEmail,
      donorPhone: donorPhoneRaw,
      cause,
      amountInr,
      amountPaise,
      frequency,
      razorpayOrderId: order.id,
    });

    return NextResponse.json({
      donationId,
      orderId: order.id,
      amountPaise,
      amountInr,
      currency: "INR",
      keyId,
      testMode: true,
    });
  } catch (err) {
    if (err instanceof RazorpayConfigError || err instanceof RazorpayApiError) {
      return NextResponse.json({ error: err.message }, { status: err.statusCode });
    }
    console.error("Error creating Razorpay test order:", err instanceof Error ? err.message : "Unknown error");
    return NextResponse.json(
      { error: "Unable to create Razorpay test order right now. Please check your test credentials and try again." },
      { status: 502 }
    );
  }
}
