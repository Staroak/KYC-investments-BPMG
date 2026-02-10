-- CreateEnum
CREATE TYPE "SubmissionStatus" AS ENUM ('DRAFT', 'SUBMITTED', 'GENERATING_PDFS', 'AWAITING_SIGNATURE', 'SIGNED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "DocumentType" AS ENUM ('KYC_APPLICATION', 'FIRM_CRD', 'CHECKLIST_APPROVAL', 'SUBSCRIPTION_AGREEMENT', 'SCHEDULE_BC_F4', 'SCHEDULE_ON_AB_II', 'SCHEDULE_ON_AB_III');

-- CreateEnum
CREATE TYPE "RiskLevel" AS ENUM ('LOW', 'MEDIUM', 'HIGH');

-- CreateEnum
CREATE TYPE "ProvinceCode" AS ENUM ('AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT');

-- CreateTable
CREATE TABLE "KycSubmission" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "status" "SubmissionStatus" NOT NULL DEFAULT 'DRAFT',
    "currentStep" INTEGER NOT NULL DEFAULT 1,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "middleName" TEXT,
    "address" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "province" "ProvinceCode" NOT NULL,
    "postalCode" TEXT NOT NULL,
    "country" TEXT NOT NULL DEFAULT 'Canada',
    "email" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "consentEmail" BOOLEAN NOT NULL DEFAULT false,
    "consentPhone" BOOLEAN NOT NULL DEFAULT false,
    "citizenship" TEXT NOT NULL,
    "taxResidence" TEXT NOT NULL,
    "foreignTaxId" TEXT,
    "sin" TEXT NOT NULL,
    "driversLicense" TEXT,
    "issuingProvince" "ProvinceCode",
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "occupation" TEXT NOT NULL,
    "employer" TEXT,
    "civilStatus" TEXT NOT NULL,
    "dependents" INTEGER NOT NULL DEFAULT 0,
    "annualIncome" DECIMAL(65,30),
    "annualIncomeSpouse" DECIMAL(65,30),
    "netWorth" DECIMAL(65,30),
    "netFinancialAssets" DECIMAL(65,30),
    "equitiesPercent" INTEGER,
    "cashPercent" INTEGER,
    "fixedIncomePercent" INTEGER,
    "realEstatePercent" INTEGER,
    "otherPercent" INTEGER,
    "sourceOfFunds" TEXT,
    "investmentHistory" TEXT,
    "knowledgeLevel" INTEGER,
    "portfolioConcentration" BOOLEAN,
    "riskTolerance" "RiskLevel",
    "borrowingToInvest" BOOLEAN,
    "maxAcceptableLoss" INTEGER,
    "recoveryTime" TEXT,
    "canWithstandTotalLoss" BOOLEAN,
    "isPEFP" BOOLEAN NOT NULL DEFAULT false,
    "isPEDP" BOOLEAN NOT NULL DEFAULT false,
    "isHIO" BOOLEAN NOT NULL DEFAULT false,
    "isReportingInsider" BOOLEAN NOT NULL DEFAULT false,
    "isJointAccount" BOOLEAN NOT NULL DEFAULT false,
    "jointAccountHolder" TEXT,
    "isThirdParty" BOOLEAN NOT NULL DEFAULT false,
    "thirdPartyName" TEXT,
    "trustedContactName" TEXT,
    "trustedContactPhone" TEXT,
    "trustedContactEmail" TEXT,
    "acknowledgment1" BOOLEAN NOT NULL DEFAULT false,
    "acknowledgment2" BOOLEAN NOT NULL DEFAULT false,
    "acknowledgment3" BOOLEAN NOT NULL DEFAULT false,
    "acknowledgment4" BOOLEAN NOT NULL DEFAULT false,
    "adobeSignAgreementId" TEXT,
    "sharePointFolderId" TEXT,
    "submittedAt" TIMESTAMP(3),
    "signedAt" TIMESTAMP(3),

    CONSTRAINT "KycSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Document" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "type" "DocumentType" NOT NULL,
    "fileName" TEXT NOT NULL,
    "filePath" TEXT,
    "sharePointUrl" TEXT,
    "adobeSignDocId" TEXT,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "Document_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ComplianceReview" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "reviewerName" TEXT,
    "suitabilityNotes" TEXT,
    "ccoApproval" BOOLEAN NOT NULL DEFAULT false,
    "ccoName" TEXT,
    "ccoApprovedAt" TIMESTAMP(3),
    "rejectionReason" TEXT,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "ComplianceReview_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ComplianceReview_submissionId_key" ON "ComplianceReview"("submissionId");

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ComplianceReview" ADD CONSTRAINT "ComplianceReview_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
