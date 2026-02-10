"use client";

import { useState } from "react";
import "./kyc.css";
import StepIndicator from "@/components/kyc/StepIndicator";
import Step1Personal from "@/components/kyc/Step1Personal";
import Step2Financial from "@/components/kyc/Step2Financial";
import Step3Experience from "@/components/kyc/Step3Experience";
import Step4Risk from "@/components/kyc/Step4Risk";
import Step5Consent from "@/components/kyc/Step5Consent";
import Step6Review from "@/components/kyc/Step6Review";

export default function KycPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<string | null>(null);

  function handleNext(stepData: Record<string, any>) {
    setFormData((prev) => ({ ...prev, ...stepData }));
    setCurrentStep((prev) => prev + 1);
    window.scrollTo(0, 0);
  }

  function handleBack() {
    setCurrentStep((prev) => prev - 1);
    window.scrollTo(0, 0);
  }

  async function handleSubmit() {
    setIsSubmitting(true);
    setSubmitResult(null);
    try {
      // 1. Submit all data
      const res = await fetch("/api/kyc/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isNewClient: formData.isNewClient !== false,
          dateOfUpdate: formData.dateOfUpdate || null,
          personal: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            middleName: formData.middleName || null,
            dateOfBirth: formData.dateOfBirth,
            address: formData.address,
            city: formData.city,
            province: formData.province,
            postalCode: formData.postalCode,
            country: formData.country || "Canada",
            email: formData.email,
            telephone: formData.telephone,
            consentAccountComms: formData.consentAccountComms ?? false,
            consentProductComms: formData.consentProductComms ?? false,
            citizenship: formData.citizenship,
            taxResidence: formData.taxResidence,
            foreignTaxId: formData.foreignTaxId || null,
            sin: formData.sin,
            driversLicense: formData.driversLicense || null,
            issuingProvince: formData.issuingProvince || null,
            occupation: formData.occupation,
            employer: formData.employer || null,
            selfEmployedBusiness: formData.selfEmployedBusiness || null,
            civilStatus: formData.civilStatus,
            dependents: formData.dependents,
          },
          financial: {
            annualIncome: formData.annualIncome,
            withSpouse: formData.withSpouse ?? false,
            annualIncomeSpouse: formData.annualIncomeSpouse || null,
            netWorth: formData.netWorth,
            netFinancialAssets: formData.netFinancialAssets,
            equitiesPercent: formData.equitiesPercent,
            cashPercent: formData.cashPercent,
            fixedIncomePercent: formData.fixedIncomePercent,
            realEstatePercent: formData.realEstatePercent,
            otherPercent: formData.otherPercent,
            sourceOfFunds: formData.sourceOfFunds,
            fundsFromCanadianInstitution:
              formData.fundsFromCanadianInstitution ?? true,
          },
          experience: {
            knowledgeLevel: formData.knowledgeLevel,
            portfolioConcentration: formData.portfolioConcentration ?? false,
            products: formData.products || [],
            shortTermGoals: formData.shortTermGoals || null,
            investmentIntent: formData.investmentIntent || null,
            longTermGoals: formData.longTermGoals || null,
            goalRegularPayments: formData.goalRegularPayments ?? false,
            goalCapitalAppreciation: formData.goalCapitalAppreciation ?? false,
            goalCapitalPreservation: formData.goalCapitalPreservation ?? false,
            timeHorizon: formData.timeHorizon || null,
          },
          risk: {
            riskTolerance: formData.riskTolerance,
            borrowingToInvest: formData.borrowingToInvest ?? false,
            maxAcceptableLoss: formData.maxAcceptableLoss,
            recoveryTime: formData.recoveryTime,
            canWithstandTotalLoss: formData.canWithstandTotalLoss ?? false,
            moneyNeededTimeline: formData.moneyNeededTimeline || null,
          },
          consent: {
            isPEFP: formData.isPEFP ?? false,
            isPEDP: formData.isPEDP ?? false,
            isHIO: formData.isHIO ?? false,
            isReportingInsider: formData.isReportingInsider ?? false,
            acknowledgment1: formData.acknowledgment1 ?? false,
            acknowledgment2: formData.acknowledgment2 ?? false,
            acknowledgment3: formData.acknowledgment3 ?? false,
            acknowledgment4: formData.acknowledgment4 ?? false,
            jointAccount: formData.jointAccount || null,
            thirdParty: formData.thirdParty || null,
            trustedContact: formData.trustedContact || null,
          },
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Submission failed");
      }

      const { submissionId } = await res.json();

      // 2. Generate PDF
      const pdfRes = await fetch("/api/pdf/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId }),
      });

      if (pdfRes.ok) {
        const blob = await pdfRes.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `KYC-Application-${submissionId}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      }

      setSubmitResult(`Submitted successfully! ID: ${submissionId}`);
    } catch (err) {
      setSubmitResult(`Error: ${err instanceof Error ? err.message : err}`);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="kyc-container">
      <h1 className="kyc-title">
        Client Application & Know-Your-Client Form
      </h1>
      <p className="kyc-subtitle">Drake Financial Ltd.</p>
      <StepIndicator currentStep={currentStep} />

      {currentStep === 1 && (
        <Step1Personal defaultValues={formData} onNext={handleNext} />
      )}
      {currentStep === 2 && (
        <Step2Financial
          defaultValues={formData}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}
      {currentStep === 3 && (
        <Step3Experience
          defaultValues={formData}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}
      {currentStep === 4 && (
        <Step4Risk
          defaultValues={formData}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}
      {currentStep === 5 && (
        <Step5Consent
          defaultValues={formData}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}
      {currentStep === 6 && (
        <Step6Review
          formData={formData}
          onBack={handleBack}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />
      )}

      {submitResult && (
        <p
          style={{
            marginTop: "1rem",
            color: submitResult.startsWith("Error") ? "red" : "green",
            fontWeight: 600,
          }}
        >
          {submitResult}
        </p>
      )}
    </div>
  );
}
