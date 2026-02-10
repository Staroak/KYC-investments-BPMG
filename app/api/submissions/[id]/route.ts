import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stepSchemas } from "@/schemas/kycSubmission";
import { z } from "zod";

// GET /api/submissions/[id]
// Fetches a single submission with ALL related step data.
// The `include` block tells Prisma to JOIN all related tables.
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const submission = await prisma.kycSubmission.findUnique({
      where: { id },
      include: {
        personalInfo: true,
        financialInfo: true,
        investmentExperience: {
          include: { products: true }, // Also fetch the 1NF product rows
        },
        riskProfile: true,
        consentInfo: true,
        jointAccount: true,
        thirdParty: true,
        trustedContact: true,
        documents: true,
        complianceReview: true,
      },
    });

    if (!submission) {
      return NextResponse.json(
        { error: "Submission not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(submission);
  } catch (error) {
    console.error("Failed to fetch submission:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PATCH /api/submissions/[id]
// Updates one wizard step at a time.
// Body: { step: number, data: { ...step fields } }
//
// Why PATCH and not PUT?
// PATCH = "update some fields." PUT = "replace the entire resource."
// Since the wizard sends one step at a time, PATCH is correct.
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { step, data } = body;

    // Validate the step number
    if (!step || step < 1 || step > 5) {
      return NextResponse.json(
        { error: "Invalid step. Must be 1-5." },
        { status: 400 }
      );
    }

    // Pick the right Zod schema for this step and validate
    const schema = stepSchemas[step];
    const validated = schema.parse(data);

    // Check that the submission exists
    const existing = await prisma.kycSubmission.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Submission not found" },
        { status: 404 }
      );
    }

    // Each step writes to a different related table.
    // We use upsert: create if it doesn't exist, update if it does.
    // This handles both first-time saves and edits.
    const updated = await updateStep(id, step, validated);

    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { errors: error.issues },
        { status: 400 }
      );
    }

    console.error("Failed to update submission:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// ─── Step-specific update logic ──────────────────────────────────
// Each step maps to its own table, so the update logic differs.
// upsert = "update if exists, create if not" — perfect for a wizard
// where the user might save step 2, go back, and re-save it.

async function updateStep(submissionId: string, step: number, data: unknown) {
  switch (step) {
    case 1:
      return prisma.kycSubmission.update({
        where: { id: submissionId },
        data: {
          currentStep: Math.max(step, 1),
          personalInfo: {
            upsert: {
              create: { ...(data as Record<string, unknown>) } as never,
              update: { ...(data as Record<string, unknown>) } as never,
            },
          },
        },
        include: { personalInfo: true },
      });

    case 2:
      return prisma.kycSubmission.update({
        where: { id: submissionId },
        data: {
          currentStep: Math.max(step, 2),
          financialInfo: {
            upsert: {
              create: { ...(data as Record<string, unknown>) } as never,
              update: { ...(data as Record<string, unknown>) } as never,
            },
          },
        },
        include: { financialInfo: true },
      });

    case 3: {
      // Step 3 is special: it has nested products (1NF).
      // We need to handle the products array separately.
      const { products, ...experienceData } = data as {
        products?: { productName: string }[];
        knowledgeLevel: number;
        portfolioConcentration: boolean;
      };

      return prisma.$transaction(async (tx) => {
        // Upsert the experience record
        const experience = await tx.investmentExperience.upsert({
          where: { submissionId },
          create: {
            submissionId,
            ...experienceData,
          },
          update: experienceData,
        });

        // Replace all products: delete existing, then create new ones.
        // This is simpler than trying to diff which products changed.
        await tx.investmentProduct.deleteMany({
          where: { experienceId: experience.id },
        });

        if (products && products.length > 0) {
          await tx.investmentProduct.createMany({
            data: products.map((p) => ({
              productName: p.productName,
              experienceId: experience.id,
            })),
          });
        }

        // Update the submission's current step
        await tx.kycSubmission.update({
          where: { id: submissionId },
          data: { currentStep: Math.max(step, 3) },
        });

        return tx.kycSubmission.findUnique({
          where: { id: submissionId },
          include: {
            investmentExperience: { include: { products: true } },
          },
        });
      });
    }

    case 4:
      return prisma.kycSubmission.update({
        where: { id: submissionId },
        data: {
          currentStep: Math.max(step, 4),
          riskProfile: {
            upsert: {
              create: { ...(data as Record<string, unknown>) } as never,
              update: { ...(data as Record<string, unknown>) } as never,
            },
          },
        },
        include: { riskProfile: true },
      });

    case 5: {
      // Step 5 also has nested entities: jointAccount, thirdParty, trustedContact.
      const { jointAccount, thirdParty, trustedContact, ...consentData } =
        data as {
          jointAccount?: { holderFirstName: string; holderLastName: string; rightOfSurvivorship?: boolean };
          thirdParty?: { firstName: string; lastName: string; address: string; city: string; province: string; postalCode: string; country?: string; hasFinancialInterest?: boolean };
          trustedContact?: { name: string; phone?: string; email?: string };
          [key: string]: unknown;
        };

      return prisma.$transaction(async (tx) => {
        // Upsert consent declarations
        await tx.consentInfo.upsert({
          where: { submissionId },
          create: { submissionId, ...(consentData as Record<string, unknown>) } as never,
          update: consentData as never,
        });

        // 3NF entities: create or delete based on presence.
        // If jointAccount data is sent → upsert it.
        // If not sent → delete any existing record (user unchecked it).
        if (jointAccount) {
          await tx.jointAccount.upsert({
            where: { submissionId },
            create: { submissionId, ...jointAccount },
            update: jointAccount,
          });
        } else {
          await tx.jointAccount.deleteMany({ where: { submissionId } });
        }

        if (thirdParty) {
          await tx.thirdParty.upsert({
            where: { submissionId },
            create: { submissionId, ...thirdParty },
            update: thirdParty,
          });
        } else {
          await tx.thirdParty.deleteMany({ where: { submissionId } });
        }

        if (trustedContact) {
          await tx.trustedContact.upsert({
            where: { submissionId },
            create: { submissionId, ...trustedContact },
            update: trustedContact,
          });
        } else {
          await tx.trustedContact.deleteMany({ where: { submissionId } });
        }

        // Update step and status
        await tx.kycSubmission.update({
          where: { id: submissionId },
          data: {
            currentStep: 5,
            status: "SUBMITTED",
            submittedAt: new Date(),
          },
        });

        return tx.kycSubmission.findUnique({
          where: { id: submissionId },
          include: {
            consentInfo: true,
            jointAccount: true,
            thirdParty: true,
            trustedContact: true,
          },
        });
      });
    }

    default:
      throw new Error(`Unknown step: ${step}`);
  }
}
