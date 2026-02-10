/*
  Warnings:

  - You are about to drop the column `acknowledgment1` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `acknowledgment2` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `acknowledgment3` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `acknowledgment4` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `address` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `annualIncome` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `annualIncomeSpouse` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `borrowingToInvest` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `canWithstandTotalLoss` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `cashPercent` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `citizenship` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `city` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `civilStatus` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `consentEmail` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `consentPhone` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `country` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `dateOfBirth` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `dependents` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `driversLicense` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `employer` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `equitiesPercent` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `firstName` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `fixedIncomePercent` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `foreignTaxId` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `investmentHistory` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `isHIO` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `isJointAccount` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `isPEDP` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `isPEFP` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `isReportingInsider` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `isThirdParty` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `issuingProvince` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `jointAccountHolder` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `knowledgeLevel` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `lastName` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `maxAcceptableLoss` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `middleName` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `netFinancialAssets` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `netWorth` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `occupation` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `otherPercent` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `portfolioConcentration` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `postalCode` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `province` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `realEstatePercent` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `recoveryTime` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `riskTolerance` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `sin` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `sourceOfFunds` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `taxResidence` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `telephone` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `thirdPartyName` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `trustedContactEmail` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `trustedContactName` on the `KycSubmission` table. All the data in the column will be lost.
  - You are about to drop the column `trustedContactPhone` on the `KycSubmission` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "ComplianceReview" DROP CONSTRAINT "ComplianceReview_submissionId_fkey";

-- DropForeignKey
ALTER TABLE "Document" DROP CONSTRAINT "Document_submissionId_fkey";

-- AlterTable
ALTER TABLE "KycSubmission" DROP COLUMN "acknowledgment1",
DROP COLUMN "acknowledgment2",
DROP COLUMN "acknowledgment3",
DROP COLUMN "acknowledgment4",
DROP COLUMN "address",
DROP COLUMN "annualIncome",
DROP COLUMN "annualIncomeSpouse",
DROP COLUMN "borrowingToInvest",
DROP COLUMN "canWithstandTotalLoss",
DROP COLUMN "cashPercent",
DROP COLUMN "citizenship",
DROP COLUMN "city",
DROP COLUMN "civilStatus",
DROP COLUMN "consentEmail",
DROP COLUMN "consentPhone",
DROP COLUMN "country",
DROP COLUMN "dateOfBirth",
DROP COLUMN "dependents",
DROP COLUMN "driversLicense",
DROP COLUMN "email",
DROP COLUMN "employer",
DROP COLUMN "equitiesPercent",
DROP COLUMN "firstName",
DROP COLUMN "fixedIncomePercent",
DROP COLUMN "foreignTaxId",
DROP COLUMN "investmentHistory",
DROP COLUMN "isHIO",
DROP COLUMN "isJointAccount",
DROP COLUMN "isPEDP",
DROP COLUMN "isPEFP",
DROP COLUMN "isReportingInsider",
DROP COLUMN "isThirdParty",
DROP COLUMN "issuingProvince",
DROP COLUMN "jointAccountHolder",
DROP COLUMN "knowledgeLevel",
DROP COLUMN "lastName",
DROP COLUMN "maxAcceptableLoss",
DROP COLUMN "middleName",
DROP COLUMN "netFinancialAssets",
DROP COLUMN "netWorth",
DROP COLUMN "occupation",
DROP COLUMN "otherPercent",
DROP COLUMN "portfolioConcentration",
DROP COLUMN "postalCode",
DROP COLUMN "province",
DROP COLUMN "realEstatePercent",
DROP COLUMN "recoveryTime",
DROP COLUMN "riskTolerance",
DROP COLUMN "sin",
DROP COLUMN "sourceOfFunds",
DROP COLUMN "taxResidence",
DROP COLUMN "telephone",
DROP COLUMN "thirdPartyName",
DROP COLUMN "trustedContactEmail",
DROP COLUMN "trustedContactName",
DROP COLUMN "trustedContactPhone";

-- CreateTable
CREATE TABLE "PersonalInfo" (
    "id" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "middleName" TEXT,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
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
    "occupation" TEXT NOT NULL,
    "employer" TEXT,
    "civilStatus" TEXT NOT NULL,
    "dependents" INTEGER NOT NULL DEFAULT 0,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "PersonalInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FinancialInfo" (
    "id" TEXT NOT NULL,
    "annualIncome" DECIMAL(65,30) NOT NULL,
    "annualIncomeSpouse" DECIMAL(65,30),
    "netWorth" DECIMAL(65,30) NOT NULL,
    "netFinancialAssets" DECIMAL(65,30) NOT NULL,
    "equitiesPercent" INTEGER NOT NULL,
    "cashPercent" INTEGER NOT NULL,
    "fixedIncomePercent" INTEGER NOT NULL,
    "realEstatePercent" INTEGER NOT NULL,
    "otherPercent" INTEGER NOT NULL,
    "sourceOfFunds" TEXT NOT NULL,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "FinancialInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InvestmentExperience" (
    "id" TEXT NOT NULL,
    "knowledgeLevel" INTEGER NOT NULL,
    "portfolioConcentration" BOOLEAN NOT NULL DEFAULT false,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "InvestmentExperience_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InvestmentProduct" (
    "id" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "experienceId" TEXT NOT NULL,

    CONSTRAINT "InvestmentProduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RiskProfile" (
    "id" TEXT NOT NULL,
    "riskTolerance" "RiskLevel" NOT NULL,
    "borrowingToInvest" BOOLEAN NOT NULL DEFAULT false,
    "maxAcceptableLoss" INTEGER NOT NULL,
    "recoveryTime" TEXT NOT NULL,
    "canWithstandTotalLoss" BOOLEAN NOT NULL DEFAULT false,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "RiskProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConsentInfo" (
    "id" TEXT NOT NULL,
    "isPEFP" BOOLEAN NOT NULL DEFAULT false,
    "isPEDP" BOOLEAN NOT NULL DEFAULT false,
    "isHIO" BOOLEAN NOT NULL DEFAULT false,
    "isReportingInsider" BOOLEAN NOT NULL DEFAULT false,
    "acknowledgment1" BOOLEAN NOT NULL DEFAULT false,
    "acknowledgment2" BOOLEAN NOT NULL DEFAULT false,
    "acknowledgment3" BOOLEAN NOT NULL DEFAULT false,
    "acknowledgment4" BOOLEAN NOT NULL DEFAULT false,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "ConsentInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JointAccount" (
    "id" TEXT NOT NULL,
    "holderName" TEXT NOT NULL,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "JointAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ThirdParty" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "ThirdParty_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrustedContact" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT,
    "submissionId" TEXT NOT NULL,

    CONSTRAINT "TrustedContact_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PersonalInfo_submissionId_key" ON "PersonalInfo"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "FinancialInfo_submissionId_key" ON "FinancialInfo"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "InvestmentExperience_submissionId_key" ON "InvestmentExperience"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "RiskProfile_submissionId_key" ON "RiskProfile"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "ConsentInfo_submissionId_key" ON "ConsentInfo"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "JointAccount_submissionId_key" ON "JointAccount"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "ThirdParty_submissionId_key" ON "ThirdParty"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "TrustedContact_submissionId_key" ON "TrustedContact"("submissionId");

-- AddForeignKey
ALTER TABLE "PersonalInfo" ADD CONSTRAINT "PersonalInfo_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FinancialInfo" ADD CONSTRAINT "FinancialInfo_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InvestmentExperience" ADD CONSTRAINT "InvestmentExperience_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InvestmentProduct" ADD CONSTRAINT "InvestmentProduct_experienceId_fkey" FOREIGN KEY ("experienceId") REFERENCES "InvestmentExperience"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RiskProfile" ADD CONSTRAINT "RiskProfile_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConsentInfo" ADD CONSTRAINT "ConsentInfo_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JointAccount" ADD CONSTRAINT "JointAccount_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ThirdParty" ADD CONSTRAINT "ThirdParty_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrustedContact" ADD CONSTRAINT "TrustedContact_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ComplianceReview" ADD CONSTRAINT "ComplianceReview_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "KycSubmission"("id") ON DELETE CASCADE ON UPDATE CASCADE;
