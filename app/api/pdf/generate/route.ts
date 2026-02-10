import { prisma } from "@/lib/prisma";
import { generateKycApplicationPdf } from "@/lib/pdf/generate-kyc-application";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { submissionId } = await request.json();

    if (!submissionId) {
      return NextResponse.json(
        { error: "submissionId is required" },
        { status: 400 }
      );
    }

    const submission = await prisma.kycSubmission.findUnique({
      where: { id: submissionId },
      include: {
        personalInfo: true,
        financialInfo: true,
        investmentExperience: { include: { products: true } },
        riskProfile: true,
        consentInfo: true,
        jointAccount: true,
        thirdParty: true,
        trustedContact: true,
      },
    });

    if (!submission) {
      return NextResponse.json(
        { error: "Submission not found" },
        { status: 404 }
      );
    }

    const pdfBytes = await generateKycApplicationPdf(submission);

    return new Response(Buffer.from(pdfBytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="KYC-Application-${submissionId}.pdf"`,
      },
    });
  } catch (error) {
    console.error("PDF generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
