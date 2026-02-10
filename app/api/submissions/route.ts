import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { personalInfoSchema } from "@/schemas/kycSubmission";
import { z } from "zod";

// POST /api/submissions
// Creates a new KYC submission with Step 1 (personal info) data.
// A submission always starts with personal info — you can't have
// a submission without knowing who it's for.
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate Step 1 data against the Zod schema.
    // .parse() throws a ZodError if validation fails.
    const validated = personalInfoSchema.parse(body);

    // Create the submission AND its personal info in one transaction.
    // Prisma's nested create handles both inserts atomically —
    // if either fails, neither is committed.
    const submission = await prisma.kycSubmission.create({
      data: {
        personalInfo: {
          create: {
            ...validated,
            // Zod coerces dateOfBirth to a Date, but Prisma expects a Date too — it works
          },
        },
      },
      include: {
        personalInfo: true,
      },
    });

    return NextResponse.json(submission, { status: 201 });
  } catch (error) {
    // Zod validation errors → 400 Bad Request with field-level details
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { errors: error.issues },
        { status: 400 }
      );
    }

    console.error("Failed to create submission:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// GET /api/submissions
// Lists all submissions (for the staff dashboard later).
export async function GET() {
  try {
    const submissions = await prisma.kycSubmission.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        personalInfo: true,
      },
    });

    return NextResponse.json(submissions);
  } catch (error) {
    console.error("Failed to fetch submissions:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
