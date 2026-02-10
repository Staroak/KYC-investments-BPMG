import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const submission = await prisma.kycSubmission.create({
      data: {
        isNewClient: true,
        currentStep: 6,
        status: "SUBMITTED",
        personalInfo: {
          create: {
            firstName: "John",
            lastName: "Smith",
            middleName: "Robert",
            dateOfBirth: new Date("1985-03-24"),
            address: "123 Main Street",
            city: "Vancouver",
            province: "BC",
            postalCode: "V6A 2C1",
            country: "Canada",
            email: "john.smith@email.com",
            telephone: "604-555-1234",
            consentAccountComms: true,
            consentProductComms: false,
            citizenship: "Canadian",
            taxResidence: "Canada",
            foreignTaxId: null,
            sin: "123-456-789",
            driversLicense: "1234567",
            issuingProvince: "BC",
            occupation: "Software Engineer",
            employer: "Tech Corp Inc.",
            selfEmployedBusiness: null,
            civilStatus: "Married",
            dependents: 2,
          },
        },
        financialInfo: {
          create: {
            annualIncome: 150000,
            withSpouse: true,
            annualIncomeSpouse: 85000,
            netWorth: 750000,
            netFinancialAssets: 400000,
            equitiesPercent: 40,
            cashPercent: 20,
            fixedIncomePercent: 20,
            realEstatePercent: 15,
            otherPercent: 5,
            sourceOfFunds: "Employment income and savings",
            fundsFromCanadianInstitution: true,
          },
        },
        investmentExperience: {
          create: {
            knowledgeLevel: 3,
            portfolioConcentration: false,
            shortTermGoals: "Emergency fund and vacation savings",
            investmentIntent: "Long-term wealth accumulation for retirement",
            longTermGoals:
              "Retirement at age 60, children's education fund",
            goalRegularPayments: false,
            goalCapitalAppreciation: true,
            goalCapitalPreservation: false,
            timeHorizon: "10+",
            products: {
              create: [
                { productName: "Mutual Funds" },
                { productName: "ETFs" },
                { productName: "GICs" },
              ],
            },
          },
        },
        riskProfile: {
          create: {
            riskTolerance: "MEDIUM",
            borrowingToInvest: false,
            maxAcceptableLoss: 20,
            recoveryTime: "3",
            canWithstandTotalLoss: true,
            moneyNeededTimeline: "5",
            concernAboutRedemption: false,
            concernReason: null,
          },
        },
        consentInfo: {
          create: {
            isPEFP: false,
            isPEDP: false,
            isHIO: false,
            isReportingInsider: false,
            acknowledgment1: true,
            acknowledgment2: true,
            acknowledgment3: true,
            acknowledgment4: true,
          },
        },
        jointAccount: {
          create: {
            holderFirstName: "Jane",
            holderLastName: "Smith",
            rightOfSurvivorship: true,
          },
        },
        thirdParty: {
          create: {
            firstName: "Michael",
            lastName: "Johnson",
            address: "456 Oak Avenue",
            city: "Burnaby",
            province: "BC",
            postalCode: "V5H 3K9",
            country: "Canada",
            hasFinancialInterest: false,
          },
        },
        trustedContact: {
          create: {
            name: "Sarah Smith",
            phone: "604-555-5678",
            email: "sarah.smith@email.com",
          },
        },
      },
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

    return NextResponse.json({ submissionId: submission.id, submission });
  } catch (error) {
    console.error("Seed failed:", error);
    return NextResponse.json(
      { error: "Failed to create test submission", details: String(error) },
      { status: 500 }
    );
  }
}
