/**
 * Maps a full KYC submission to the PDF field names in
 * "DFL - KYC Client Application Fillable 07-25.pdf".
 *
 * Each key is the exact PDF AcroForm field name.
 * Text fields → string values.
 * Checkboxes  → boolean values (true = checked).
 *
 * Reference: scripts/output/field-mapping-draft.txt
 */

import type { KycSubmissionModel } from "@/app/generated/prisma/models/KycSubmission";
import type { PersonalInfoModel } from "@/app/generated/prisma/models/PersonalInfo";
import type { FinancialInfoModel } from "@/app/generated/prisma/models/FinancialInfo";
import type { InvestmentExperienceModel } from "@/app/generated/prisma/models/InvestmentExperience";
import type { InvestmentProductModel } from "@/app/generated/prisma/models/InvestmentProduct";
import type { RiskProfileModel } from "@/app/generated/prisma/models/RiskProfile";
import type { ConsentInfoModel } from "@/app/generated/prisma/models/ConsentInfo";
import type { JointAccountModel } from "@/app/generated/prisma/models/JointAccount";
import type { ThirdPartyModel } from "@/app/generated/prisma/models/ThirdParty";
import type { TrustedContactModel } from "@/app/generated/prisma/models/TrustedContact";

// Full submission with all relations included
export type FullSubmission = KycSubmissionModel & {
  personalInfo: PersonalInfoModel | null;
  financialInfo: FinancialInfoModel | null;
  investmentExperience:
    | (InvestmentExperienceModel & { products: InvestmentProductModel[] })
    | null;
  riskProfile: RiskProfileModel | null;
  consentInfo: ConsentInfoModel | null;
  jointAccount: JointAccountModel | null;
  thirdParty: ThirdPartyModel | null;
  trustedContact: TrustedContactModel | null;
};

// ── Helpers ──────────────────────────────────────────────────────

function initials(first?: string | null, last?: string | null): string {
  const f = first?.charAt(0).toUpperCase() ?? "";
  const l = last?.charAt(0).toUpperCase() ?? "";
  return f + l;
}

function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const day = String(d.getDate()).padStart(2, "0");
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  return `${day}/${month}/${year}`; // DD/MMM/YYYY as shown on the PDF
}

function today(): string {
  return formatDate(new Date());
}

// ── Main mapping function ────────────────────────────────────────

export function mapToKycApplicationPdf(
  sub: FullSubmission
): Record<string, string | boolean> {
  const p = sub.personalInfo;
  const f = sub.financialInfo;
  const inv = sub.investmentExperience;
  const r = sub.riskProfile;
  const c = sub.consentInfo;
  const j = sub.jointAccount;
  const tp = sub.thirdParty;
  const tc = sub.trustedContact;

  const isPefpPedpHio = !!(c?.isPEFP || c?.isPEDP || c?.isHIO);

  return {
    // ── PAGE 1: HEADER ───────────────────────────────────────────
    "Check Box105": sub.isNewClient,
    "Check Box106": !sub.isNewClient,
    undefined_3: sub.dateOfUpdate ? formatDate(sub.dateOfUpdate) : "",

    // ── PAGE 1: PERSONAL INFORMATION ─────────────────────────────
    "1": p?.lastName ?? "",
    "2": p?.firstName ?? "",
    undefined_5: initials(p?.firstName, p?.lastName),

    // ── PAGE 1: CONTACT & CONSENT ────────────────────────────────
    "1_2": p?.email ?? "",
    "2_2": p?.telephone ?? "",
    "Check Box107": p?.consentAccountComms ?? false,
    "Check Box108": p?.consentProductComms ?? false,

    // ── PAGE 1: ADDRESS ──────────────────────────────────────────
    undefined_6: p?.address ?? "",
    City: p?.city ?? "",
    "1_3": p?.province ?? "",
    "2_3": p?.postalCode ?? "",
    undefined_7: p?.country ?? "",

    // ── PAGE 1: CITIZENSHIP & TAX ────────────────────────────────
    Citizenship: p?.citizenship ?? "",
    "Tax Residence if not Canada": p?.taxResidence ?? "",
    Text2: p?.foreignTaxId ?? "",

    // ── PAGE 1: IDENTIFICATION ───────────────────────────────────
    undefined_8: p?.sin ?? "",
    "Drivers License Number": p?.driversLicense ?? "",
    "Issuing Jurisdiction": p?.issuingProvince ?? "",
    "Date of Birth DDMMMYYYY": p ? formatDate(p.dateOfBirth) : "",

    // ── PAGE 1: EMPLOYMENT ───────────────────────────────────────
    Text1: p?.occupation ?? "",
    "Name of EmployerBusiness": p?.employer ?? "",
    "If you are selfemployed what is your business name":
      p?.selfEmployedBusiness ?? "",

    // ── PAGE 1: FAMILY ───────────────────────────────────────────
    "Civil StatusFamily Situation Ex Married Single etc":
      p?.civilStatus ?? "",
    "Number of Dependents": String(p?.dependents ?? 0),

    // ── PAGE 1: JOINT ACCOUNT ────────────────────────────────────
    "Check Box109": j !== null, // Yes
    "Check Box112": j === null, // No
    undefined_11: j?.holderLastName ?? "",
    undefined: j?.holderFirstName ?? "",
    undefined_12: initials(j?.holderFirstName, j?.holderLastName),
    "Check Box113": j?.rightOfSurvivorship ?? false,
    "Check Box114": j !== null ? !j.rightOfSurvivorship : false,

    // ── PAGE 1: THIRD PARTY ──────────────────────────────────────
    "Check Box115": tp !== null, // Yes
    "Check Box118": tp === null, // No
    "If yes provide third party information 1": tp?.lastName ?? "",
    "If yes provide third party information 2": tp?.firstName ?? "",
    undefined_10: initials(tp?.firstName, tp?.lastName),
    undefined_13: tp?.address ?? "",
    City_2: tp?.city ?? "",
    Country: tp?.country ?? "",
    "1_4": tp?.province ?? "",
    "2_4": tp?.postalCode ?? "",
    "Check Box119": tp?.hasFinancialInterest ?? false,
    "Check Box120": tp !== null ? !tp.hasFinancialInterest : false,

    // ── PAGE 2: OTHER DECLARATIONS ───────────────────────────────
    "Check Box121": isPefpPedpHio,
    "Check Box122": !isPefpPedpHio,
    "Check Box123": c?.isReportingInsider ?? false,
    "Check Box124": c !== null ? !c.isReportingInsider : true,

    // ── PAGE 2: OFFICE USE (staff fills these) ───────────────────
    "Check Box125": false,
    "Check Box126": false,
    "Check Box127": false,
    "Check Box128": false,

    // ── PAGE 2: INCOME INFORMATION ───────────────────────────────
    "Check Box129": f?.withSpouse ?? false,
    "Check Box130": f !== null ? !f.withSpouse : false,
    "Annual Income": f ? String(f.annualIncome) : "",
    "Net worth": f ? String(f.netWorth) : "",
    "Net financial assets not including real estate": f
      ? String(f.netFinancialAssets)
      : "",

    // ── PAGE 2: INVESTMENT ALLOCATION ────────────────────────────
    Equities: f ? String(f.equitiesPercent) : "",
    Money: f ? String(f.cashPercent) : "",
    "Fixed Income": f ? String(f.fixedIncomePercent) : "",
    "Real estate": f ? String(f.realEstatePercent) : "",
    Other: f ? String(f.otherPercent) : "",

    // ── PAGE 2: INVESTMENT HISTORY ───────────────────────────────
    derivatives: inv?.products.map((p) => p.productName).join(", ") ?? "",
    "Check Box131": inv?.portfolioConcentration ?? false,
    "Check Box132": inv !== null ? !inv.portfolioConcentration : false,

    // ── PAGE 2: FINANCIAL GOALS ──────────────────────────────────
    "What are your current short term liquidity needs":
      inv?.shortTermGoals ?? "",
    "What do you intend to use this investment for":
      inv?.investmentIntent ?? "",
    "explain your long term invetment goals": inv?.longTermGoals ?? "",

    "Check Box133": inv?.goalRegularPayments ?? false,
    "Check Box136": inv?.goalCapitalAppreciation ?? false,
    "Check Box4": inv?.goalCapitalPreservation ?? false,

    "Check Box135": inv?.timeHorizon === "1-5",
    "Check Box150": inv?.timeHorizon === "5-10",
    "Check Box151": inv?.timeHorizon === "10+",

    // ── PAGE 2: INVESTMENT KNOWLEDGE ─────────────────────────────
    "Check Box155": inv?.knowledgeLevel === 1,
    "Check Box156": inv?.knowledgeLevel === 2,
    "Check Box157": inv?.knowledgeLevel === 3,
    "Check Box158": inv?.knowledgeLevel === 4,
    "Check Box159": inv?.knowledgeLevel === 5,

    // ── PAGE 3: RISK TOLERANCE ───────────────────────────────────
    "Check Box160": r?.riskTolerance === "LOW",
    "Check Box161": r?.riskTolerance === "MEDIUM",
    "Check Box162": r?.riskTolerance === "HIGH",

    "Check Box163": r?.borrowingToInvest ?? false,
    "Check Box164": r !== null ? !r.borrowingToInvest : false,

    undefined_22: r ? String(r.maxAcceptableLoss) : "",
    yrs: r?.recoveryTime ?? "",

    "Check Box165": r?.canWithstandTotalLoss ?? false,
    "Check Box166": r !== null ? !r.canWithstandTotalLoss : false,

    // ── PAGE 3: SOURCE OF FUNDS ──────────────────────────────────
    Text4: f?.sourceOfFunds ?? "",
    "Check Box1": f?.fundsFromCanadianInstitution ?? false,
    "Check Box2": f !== null ? !f.fundsFromCanadianInstitution : false,

    // ── PAGE 3: MONEY NEEDED & REDEMPTION CONCERN ────────────────
    "Will you need the money you invest in our products within the next year Three years Five years":
      r?.moneyNeededTimeline ?? "",
    "Check Box5": r?.concernAboutRedemption ?? false,
    "Check Box6": r !== null ? !r.concernAboutRedemption : false,
    Text3: r?.concernReason ?? "",

    // ── PAGE 3: CLIENT ACKNOWLEDGMENT ────────────────────────────
    "Check Box3": c?.acknowledgment1 ?? false,
    "Check Box7": c?.acknowledgment2 ?? false,
    "Check Box10": c?.acknowledgment3 ?? false,
    "Check Box11": c?.acknowledgment4 ?? false,

    // ── PAGE 3: TRUSTED CONTACT ──────────────────────────────────
    Text5: tc?.name ?? "",
    Text6: tc?.phone ?? "",
    Text7: tc?.email ?? "",

    // ── PAGE 3: SIGNATURE DATES ──────────────────────────────────
    Text8: today(),
    Text9: today(),
  };
}
