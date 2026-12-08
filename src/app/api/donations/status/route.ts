import { NextResponse } from "next/server";
import { getDonationById, markDonationOutcome } from "@/lib/donations-db";
import { toPublicDonationDto } from "@/lib/donation-shared";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const donationId = typeof body.donationId === "string" ? body.donationId.trim() : "";
  const status = body.status;
  const paymentId = typeof body.razorpayPaymentId === "string" ? body.razorpayPaymentId.trim() : null;
  const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 240) : null;

  if (!donationId || (status !== "failed" && status !== "cancelled")) {
    return NextResponse.json({ error: "Invalid donation status update." }, { status: 400 });
  }

  const record = getDonationById(donationId);
  if (!record) {
    return NextResponse.json({ error: "Donation record not found." }, { status: 404 });
  }

  // Never downgrade an already-verified successful donation
  if (record.status === "successful") {
    return NextResponse.json({ donation: toPublicDonationDto(record) });
  }

  const updated = markDonationOutcome({
    id: record.id,
    status,
    razorpayPaymentId: paymentId,
    failureReason: reason,
  });

  return NextResponse.json({ donation: toPublicDonationDto(updated ?? record) });
}
