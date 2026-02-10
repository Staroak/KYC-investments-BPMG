"use client";

interface Step6Props {
  formData: Record<string, any>;
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

function formatCurrency(value: any): string {
  const num = Number(value);
  if (isNaN(num)) return String(value ?? "—");
  return "$" + num.toLocaleString("en-CA");
}

function formatBoolean(value: any): string {
  if (value === true) return "Yes";
  if (value === false) return "No";
  return "—";
}

const knowledgeLabels: Record<number, string> = {
  1: "Very limited knowledge",
  2: "Basic knowledge, limited experience",
  3: "Good knowledge, some experience",
  4: "Strong knowledge, strong experience",
  5: "Advanced knowledge, advanced experience",
};

function formatKnowledgeLevel(value: any): string {
  return knowledgeLabels[Number(value)] ?? String(value ?? "—");
}

function formatProducts(products: any): string {
  if (!products || !Array.isArray(products) || products.length === 0)
    return "—";
  return products
    .map((p: any) => (typeof p === "string" ? p : p.productName))
    .join(", ");
}

function maskSin(sin: any): string {
  if (!sin || typeof sin !== "string") return "—";
  const digits = sin.replace(/\D/g, "");
  if (digits.length < 3) return "***-***-***";
  return "***-***-" + digits.slice(-3);
}

function Row({ label, value }: { label: string; value: any }) {
  return (
    <div className="review-row">
      <span className="label">{label}</span>
      <span className="value">{value ?? "—"}</span>
    </div>
  );
}

export default function Step6Review({
  formData,
  onBack,
  onSubmit,
  isSubmitting,
}: Step6Props) {
  const trueGoals = [
    formData.goalRegularPayments && "Regular Payments",
    formData.goalCapitalAppreciation && "Capital Appreciation",
    formData.goalCapitalPreservation && "Capital Preservation",
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div>
      {/* Submission Type */}
      <div className="review-section">
        <h3>Submission Type</h3>
        <Row
          label="Client Type"
          value={formData.isNewClient !== false ? "New Client" : "Existing Client (Annual Update)"}
        />
        {formData.isNewClient === false && (
          <Row label="Date of Update" value={formData.dateOfUpdate} />
        )}
      </div>

      {/* Personal Information */}
      <div className="review-section">
        <h3>Personal Information</h3>
        <Row label="First Name" value={formData.firstName} />
        <Row label="Last Name" value={formData.lastName} />
        <Row label="Middle Name" value={formData.middleName} />
        <Row
          label="Date of Birth"
          value={
            formData.dateOfBirth instanceof Date
              ? formData.dateOfBirth.toISOString().split("T")[0]
              : formData.dateOfBirth
          }
        />
        <Row label="Address" value={formData.address} />
        <Row label="City" value={formData.city} />
        <Row label="Province" value={formData.province} />
        <Row label="Postal Code" value={formData.postalCode} />
        <Row label="Country" value={formData.country} />
        <Row label="Email" value={formData.email} />
        <Row label="Telephone" value={formData.telephone} />
        <Row
          label="Consent (Account Messages)"
          value={formatBoolean(formData.consentAccountComms)}
        />
        <Row
          label="Consent (Product Messages)"
          value={formatBoolean(formData.consentProductComms)}
        />
        <Row label="Citizenship" value={formData.citizenship} />
        <Row label="Tax Residence" value={formData.taxResidence} />
        <Row label="Foreign Tax ID" value={formData.foreignTaxId} />
        <Row label="SIN" value={maskSin(formData.sin)} />
        <Row label="Driver's License" value={formData.driversLicense} />
        <Row label="Issuing Province" value={formData.issuingProvince} />
        <Row label="Occupation" value={formData.occupation} />
        <Row label="Employer" value={formData.employer} />
        <Row label="Self-Employed Business" value={formData.selfEmployedBusiness} />
        <Row label="Civil Status" value={formData.civilStatus} />
        <Row label="Dependents" value={formData.dependents} />
      </div>

      {/* Financial Information */}
      <div className="review-section">
        <h3>Financial Information</h3>
        <Row label="With Spouse" value={formatBoolean(formData.withSpouse)} />
        <Row
          label="Annual Income"
          value={formatCurrency(formData.annualIncome)}
        />
        <Row
          label="Spouse Annual Income"
          value={formData.annualIncomeSpouse ? formatCurrency(formData.annualIncomeSpouse) : "—"}
        />
        <Row label="Net Worth" value={formatCurrency(formData.netWorth)} />
        <Row
          label="Net Financial Assets"
          value={formatCurrency(formData.netFinancialAssets)}
        />
        <Row
          label="Equities"
          value={
            formData.equitiesPercent != null
              ? formData.equitiesPercent + "%"
              : "—"
          }
        />
        <Row
          label="Cash"
          value={
            formData.cashPercent != null ? formData.cashPercent + "%" : "—"
          }
        />
        <Row
          label="Fixed Income"
          value={
            formData.fixedIncomePercent != null
              ? formData.fixedIncomePercent + "%"
              : "—"
          }
        />
        <Row
          label="Real Estate"
          value={
            formData.realEstatePercent != null
              ? formData.realEstatePercent + "%"
              : "—"
          }
        />
        <Row
          label="Other"
          value={
            formData.otherPercent != null ? formData.otherPercent + "%" : "—"
          }
        />
        <Row label="Source of Funds" value={formData.sourceOfFunds} />
        <Row
          label="Funds from Canadian Institution"
          value={formatBoolean(formData.fundsFromCanadianInstitution)}
        />
      </div>

      {/* Investment Experience */}
      <div className="review-section">
        <h3>Investment Experience</h3>
        <Row
          label="Knowledge Level"
          value={formatKnowledgeLevel(formData.knowledgeLevel)}
        />
        <Row label="Products" value={formatProducts(formData.products)} />
        <Row
          label="Portfolio Concentrated (>10% single issuer)"
          value={formatBoolean(formData.portfolioConcentration)}
        />
        <Row label="Short-Term Goals" value={formData.shortTermGoals} />
        <Row label="Investment Intent" value={formData.investmentIntent} />
        <Row label="Long-Term Goals" value={formData.longTermGoals} />
        <Row label="Investment Goals" value={trueGoals || "—"} />
        <Row label="Time Horizon" value={formData.timeHorizon} />
        <Row label="When Money Needed" value={formData.moneyNeededTimeline} />
      </div>

      {/* Risk Profile */}
      <div className="review-section">
        <h3>Risk Profile</h3>
        <Row label="Risk Tolerance" value={formData.riskTolerance} />
        <Row
          label="Borrowing to Invest"
          value={formatBoolean(formData.borrowingToInvest)}
        />
        <Row
          label="Max Acceptable Loss"
          value={
            formData.maxAcceptableLoss != null
              ? formData.maxAcceptableLoss + "%"
              : "—"
          }
        />
        <Row label="Recovery Time" value={formData.recoveryTime} />
        <Row
          label="Can Withstand Total Loss"
          value={formatBoolean(formData.canWithstandTotalLoss)}
        />
      </div>

      {/* Consent & Declarations */}
      <div className="review-section">
        <h3>Consent & Declarations</h3>
        <Row label="Is PEFP" value={formatBoolean(formData.isPEFP)} />
        <Row label="Is PEDP" value={formatBoolean(formData.isPEDP)} />
        <Row label="Is HIO" value={formatBoolean(formData.isHIO)} />
        <Row
          label="Is Reporting Insider"
          value={formatBoolean(formData.isReportingInsider)}
        />
        <Row
          label="I confirm the information is accurate"
          value={formData.acknowledgment1 ? "\u2713" : "\u2717"}
        />
        <Row
          label="I consent to firm collecting my info"
          value={formData.acknowledgment2 ? "\u2713" : "\u2717"}
        />
        <Row
          label="I am authorized to give instructions"
          value={formData.acknowledgment3 ? "\u2713" : "\u2717"}
        />
        <Row
          label="I have read the Disclosure Statement"
          value={formData.acknowledgment4 ? "\u2713" : "\u2717"}
        />
      </div>

      {/* Joint Account */}
      {formData.jointAccount && (
        <div className="review-section">
          <h3>Joint Account</h3>
          <Row label="First Name" value={formData.jointAccount.holderFirstName} />
          <Row label="Last Name" value={formData.jointAccount.holderLastName} />
          <Row
            label="Right of Survivorship"
            value={formatBoolean(formData.jointAccount.rightOfSurvivorship)}
          />
        </div>
      )}

      {/* Third Party */}
      {formData.thirdParty && (
        <div className="review-section">
          <h3>Third Party</h3>
          <Row label="First Name" value={formData.thirdParty.firstName} />
          <Row label="Last Name" value={formData.thirdParty.lastName} />
          <Row label="Address" value={formData.thirdParty.address} />
          <Row label="City" value={formData.thirdParty.city} />
          <Row label="Province" value={formData.thirdParty.province} />
          <Row label="Postal Code" value={formData.thirdParty.postalCode} />
          <Row label="Country" value={formData.thirdParty.country} />
          <Row
            label="Has Financial Interest"
            value={formatBoolean(formData.thirdParty.hasFinancialInterest)}
          />
        </div>
      )}

      {/* Trusted Contact */}
      {formData.trustedContact && (
        <div className="review-section">
          <h3>Trusted Contact</h3>
          <Row label="Name" value={formData.trustedContact.name} />
          <Row label="Phone" value={formData.trustedContact.phone} />
          <Row label="Email" value={formData.trustedContact.email} />
        </div>
      )}

      {/* Actions */}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit & Generate PDF"}
        </button>
      </div>
    </div>
  );
}
