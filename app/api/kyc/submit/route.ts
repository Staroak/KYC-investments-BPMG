import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { isNewClient, dateOfUpdate, personal, financial, experience, risk, consent } = body;

    const submission = await prisma.kycSubmission.create({
      data: {
        isNewClient: isNewClient !== false,
        dateOfUpdate: dateOfUpdate ? new Date(dateOfUpdate) : null,
        currentStep: 6,
        status: "SUBMITTED",
        submittedAt: new Date(),
        personalInfo: {
          create: {
            ...personal,
            dateOfBirth: new Date(personal.dateOfBirth),
            dependents: Number(personal.dependents) || 0,
          },
        },
        financialInfo: {
          create: {
            ...financial,
            annualIncome: Number(financial.annualIncome),
            annualIncomeSpouse: financial.annualIncomeSpouse
              ? Number(financial.annualIncomeSpouse)
              : null,
            netWorth: Number(financial.netWorth),
            netFinancialAssets: Number(financial.netFinancialAssets),
          },
        },
        investmentExperience: {
          create: {
            knowledgeLevel: experience.knowledgeLevel,
            portfolioConcentration: experience.portfolioConcentration ?? false,
            shortTermGoals: experience.shortTermGoals || null,
            investmentIntent: experience.investmentIntent || null,
            longTermGoals: experience.longTermGoals || null,
            goalRegularPayments: experience.goalRegularPayments ?? false,
            goalCapitalAppreciation:
              experience.goalCapitalAppreciation ?? false,
            goalCapitalPreservation:
              experience.goalCapitalPreservation ?? false,
            timeHorizon: experience.timeHorizon || null,
            products: {
              create: (experience.products || []).map((p: any) => ({
                productName: typeof p === "string" ? p : p.productName,
              })),
            },
          },
        },
        riskProfile: {
          create: {
            riskTolerance: risk.riskTolerance,
            borrowingToInvest: risk.borrowingToInvest ?? false,
            maxAcceptableLoss: Number(risk.maxAcceptableLoss),
            recoveryTime: String(risk.recoveryTime),
            canWithstandTotalLoss: risk.canWithstandTotalLoss ?? false,
            moneyNeededTimeline: risk.moneyNeededTimeline || null,
          },
        },
        consentInfo: {
          create: {
            isPEFP: consent.isPEFP ?? false,
            isPEDP: consent.isPEDP ?? false,
            isHIO: consent.isHIO ?? false,
            isReportingInsider: consent.isReportingInsider ?? false,
            acknowledgment1: consent.acknowledgment1 ?? false,
            acknowledgment2: consent.acknowledgment2 ?? false,
            acknowledgment3: consent.acknowledgment3 ?? false,
            acknowledgment4: consent.acknowledgment4 ?? false,
          },
        },
        ...(consent.jointAccount
          ? {
              jointAccount: { create: consent.jointAccount },
            }
          : {}),
        ...(consent.thirdParty
          ? {
              thirdParty: { create: consent.thirdParty },
            }
          : {}),
        ...(consent.trustedContact
          ? {
              trustedContact: { create: consent.trustedContact },
            }
          : {}),
      },
    });

    return NextResponse.json({ submissionId: submission.id });
  } catch (error) {
    console.error("Submit failed:", error);
    return NextResponse.json(
      { error: "Failed to submit", details: String(error) },
      { status: 500 }
    );
  }
}
