import { NextResponse } from "next/server";
import { getDonationById } from "@/lib/donations-db";
import { toPublicDonationDto } from "@/lib/donation-shared";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const record = getDonationById(id);

  if (!record) {
    return NextResponse.json({ error: "Test donation record not found." }, { status: 404 });
  }

  return NextResponse.json({ donation: toPublicDonationDto(record) });
}
