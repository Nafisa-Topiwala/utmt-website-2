import { NextResponse } from "next/server";
import {
  getDonationById,
  markDonationOutcome,
  markDonationSuccessful,
} from "@/lib/donations-db";
import { toPublicDonationDto } from "@/lib/donation-shared";
import {
  fetchRazorpayPayment,
  getRazorpayConfig,
  RazorpayApiError,
  RazorpayConfigError,
  verifyRazorpaySignature,
} from "@/lib/razorpay";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid verification payload." }, { status: 400 });
    }

    const donationId = typeof body.donationId === "string" ? body.donationId.trim() : "";
    const orderId = typeof body.razorpay_order_id === "string" ? body.razorpay_order_id.trim() : "";
    const paymentId = typeof body.razorpay_payment_id === "string" ? body.razorpay_payment_id.trim() : "";
    const signature = typeof body.razorpay_signature === "string" ? body.razorpay_signature.trim() : "";

    if (!donationId || !orderId || !paymentId || !signature) {
      return NextResponse.json(
        { error: "Missing required Razorpay verification fields." },
        { status: 400 }
      );
    }

    const record = getDonationById(donationId);
    if (!record) {
      return NextResponse.json({ error: "Donation record not found." }, { status: 404 });
    }

    if (record.razorpayOrderId !== orderId) {
      return NextResponse.json(
        { error: "Order ID mismatch against the stored donation record." },
        { status: 400 }
      );
    }

    // Prevent duplicate successful donation records
    if (record.status === "successful") {
      if (record.razorpayPaymentId === paymentId) {
        return NextResponse.json({
          verified: true,
          alreadyVerified: true,
          donation: toPublicDonationDto(record),
        });
      }
      return NextResponse.json(
        { error: "This donation order has already been completed with another payment." },
        { status: 409 }
      );
    }

    const { keySecret } = getRazorpayConfig();

    // Verify signature using the ORIGINAL server-stored order ID
    const signatureValid = verifyRazorpaySignature({
      orderId: record.razorpayOrderId,
      paymentId,
      signature,
      keySecret,
    });

    if (!signatureValid) {
      markDonationOutcome({
        id: record.id,
        status: "failed",
        razorpayPaymentId: paymentId,
        failureReason: "Razorpay signature verification failed.",
      });
      return NextResponse.json(
        { error: "Payment signature verification failed. Test donation was not confirmed." },
        { status: 400 }
      );
    }

    // Confirm directly with Razorpay API that amount, currency, order_id, and captured status match
    const { payment } = await fetchRazorpayPayment(paymentId);
    const matchesOrder = payment.order_id === record.razorpayOrderId;
    const matchesAmount = Number(payment.amount) === record.amountPaise;
    const matchesCurrency = payment.currency === record.currency;
    const isCaptured = payment.status === "captured";

    if (!matchesOrder || !matchesAmount || !matchesCurrency || !isCaptured) {
      markDonationOutcome({
        id: record.id,
        status: "failed",
        razorpayPaymentId: paymentId,
        failureReason: `Payment verification mismatch (status: ${String(payment.status)}).`,
      });
      return NextResponse.json(
        { error: "Payment details did not match the captured order record." },
        { status: 400 }
      );
    }

    const updated = markDonationSuccessful({
      id: record.id,
      razorpayPaymentId: paymentId,
    });

    return NextResponse.json({
      verified: true,
      donation: toPublicDonationDto(updated ?? record),
    });
  } catch (err) {
    if (err instanceof RazorpayConfigError || err instanceof RazorpayApiError) {
      return NextResponse.json({ error: err.message }, { status: err.statusCode });
    }
    console.error("Error verifying Razorpay payment:", err instanceof Error ? err.message : "Unknown error");
    return NextResponse.json(
      { error: "Unable to verify payment with Razorpay sandbox right now." },
      { status: 502 }
    );
  }
}
