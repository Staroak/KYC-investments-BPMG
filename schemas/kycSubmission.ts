import { z } from "zod";
import {
  ProvinceCode,
  RiskLevel,
} from "@/app/generated/prisma/enums";

// ─── Reusable enum schemas ───────────────────────────────────────
// z.nativeEnum() accepts a TypeScript enum and validates that the
// value is one of its members. We import Prisma's generated enums
// so there's a single source of truth — if you add a province in
// schema.prisma, it automatically works here too.

const provinceSchema = z.nativeEnum(ProvinceCode);
const riskLevelSchema = z.nativeEnum(RiskLevel);

// HTML radio inputs always return strings ("true"/"false"), even when
// the value attribute looks boolean. z.preprocess runs BEFORE validation,
// converting the string to a real boolean so z.boolean() accepts it.
const booleanRadio = z.preprocess(
  (val) => (val === "true" ? true : val === "false" ? false : val),
  z.boolean()
);

// ═══════════════════════════════════════════════════════════════════
// STEP 1: Personal Information
// ═══════════════════════════════════════════════════════════════════
// All fields required (this is the first step — a submission can't
// exist without personal info).

export const personalInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  middleName: z.string().optional(),
  dateOfBirth: z.coerce.date(), // coerce: accepts string "1990-01-15" and converts to Date

  // Address
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  province: provinceSchema,
  postalCode: z
    .string()
    .regex(
      /^[A-Z]\d[A-Z]\s?\d[A-Z]\d$/i,
      "Invalid postal code (e.g. V6B 1A1)"
    ),
  country: z.string().default("Canada"),

  // Contact
  email: z.string().email("Invalid email address"),
  telephone: z.string().min(10, "Phone number must be at least 10 digits"),
  consentAccountComms: z.boolean().default(false),
  consentProductComms: z.boolean().default(false),

  // Citizenship & Tax
  citizenship: z.string().min(1, "Citizenship is required"),
  taxResidence: z.string().optional(),
  foreignTaxId: z.string().optional(),

  // Identification
  sin: z
    .string()
    .regex(/^\d{3}\s?\d{3}\s?\d{3}$/, "SIN must be 9 digits (e.g. 123 456 789)"),
  driversLicense: z.string().optional(),
  issuingProvince: provinceSchema.optional(),

  // Employment
  occupation: z.string().min(1, "Occupation is required"),
  employer: z.string().optional(),
  selfEmployedBusiness: z.string().optional(),

  // Family
  civilStatus: z.string().min(1, "Civil status is required"),
  dependents: z.number().int().min(0).default(0),
});

// ═══════════════════════════════════════════════════════════════════
// STEP 2: Financial Information
// ═══════════════════════════════════════════════════════════════════
// .refine() adds cross-field validation AFTER individual field checks.
// Here we ensure the five allocation percentages sum to exactly 100.

export const financialInfoSchema = z
  .object({
    annualIncome: z.number().min(0, "Income cannot be negative"),
    annualIncomeSpouse: z.number().min(0).optional(),
    netWorth: z.number().min(0, "Net worth cannot be negative"),
    netFinancialAssets: z.number().min(0, "Net financial assets cannot be negative"),

    // Investment Allocation
    equitiesPercent: z.number().int().min(0).max(100),
    cashPercent: z.number().int().min(0).max(100),
    fixedIncomePercent: z.number().int().min(0).max(100),
    realEstatePercent: z.number().int().min(0).max(100),
    otherPercent: z.number().int().min(0).max(100),

    sourceOfFunds: z.string().min(1, "Source of funds is required"),
    withSpouse: z.boolean().default(false),
    fundsFromCanadianInstitution: z.boolean().default(true),
  })
  .refine(
    (data) => {
      const total =
        data.equitiesPercent +
        data.cashPercent +
        data.fixedIncomePercent +
        data.realEstatePercent +
        data.otherPercent;
      return total === 100;
    },
    {
      message: "Investment allocation must total exactly 100%",
      path: ["equitiesPercent"], // Error will appear on this field
    }
  );

// ═══════════════════════════════════════════════════════════════════
// STEP 3: Investment Experience
// ═══════════════════════════════════════════════════════════════════
// Products is an array of strings (1NF: one product per entry).

export const investmentProductSchema = z.object({
  productName: z.string().min(1, "Product name is required"),
});

export const investmentExperienceSchema = z.object({
  knowledgeLevel: z.coerce.number().int().min(1).max(5),
  portfolioConcentration: booleanRadio.default(false),
  products: z.array(investmentProductSchema).default([]),
  shortTermGoals: z.string().optional(),
  investmentIntent: z.string().optional(),
  longTermGoals: z.string().optional(),
  goalRegularPayments: z.boolean().default(false),
  goalCapitalAppreciation: z.boolean().default(false),
  goalCapitalPreservation: z.boolean().default(false),
  timeHorizon: z.string().optional(),
  moneyNeededTimeline: z.string().optional(),
});

// ═══════════════════════════════════════════════════════════════════
// STEP 4: Risk Profile
// ═══════════════════════════════════════════════════════════════════

export const riskProfileSchema = z.object({
  riskTolerance: riskLevelSchema,
  borrowingToInvest: booleanRadio.default(false),
  maxAcceptableLoss: z
    .number()
    .int()
    .min(0)
    .max(100, "Cannot exceed 100%"),
  recoveryTime: z.string().min(1, "Recovery time is required"),
  canWithstandTotalLoss: booleanRadio.default(false),
});

// ═══════════════════════════════════════════════════════════════════
// STEP 5: Consent & Declarations
// ═══════════════════════════════════════════════════════════════════
// Joint account, third party, and trusted contact are optional
// sub-objects. If present, their inner fields are required.
// This mirrors the 3NF design: existence = the boolean flag.

export const jointAccountSchema = z.object({
  holderFirstName: z.string().min(1, "First name is required"),
  holderLastName: z.string().min(1, "Last name is required"),
  rightOfSurvivorship: z.boolean().default(false),
});

export const thirdPartySchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  province: z.string().min(1, "Province is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  country: z.string().default("Canada"),
  hasFinancialInterest: z.boolean().default(false),
});

export const trustedContactSchema = z.object({
  name: z.string().min(1, "Trusted contact name is required"),
  phone: z.string().optional(),
  email: z.string().email("Invalid email").optional(),
});

export const consentInfoSchema = z.object({
  // Regulatory declarations
  isPEFP: z.boolean().default(false),
  isPEDP: z.boolean().default(false),
  isHIO: z.boolean().default(false),
  isReportingInsider: z.boolean().default(false),

  // Acknowledgments — all four must be checked to submit
  acknowledgment1: z.boolean(),
  acknowledgment2: z.boolean(),
  acknowledgment3: z.boolean(),
  acknowledgment4: z.boolean(),

  // 3NF entities: optional sub-objects (null = doesn't apply)
  jointAccount: jointAccountSchema.optional(),
  thirdParty: thirdPartySchema.optional(),
  trustedContact: trustedContactSchema.optional(),
});

// ═══════════════════════════════════════════════════════════════════
// STEP-TO-SCHEMA MAP
// ═══════════════════════════════════════════════════════════════════
// Used by the PATCH route to pick the right schema for each wizard step.

export const stepSchemas: Record<number, z.ZodType> = {
  1: personalInfoSchema,
  2: financialInfoSchema,
  3: investmentExperienceSchema,
  4: riskProfileSchema,
  5: consentInfoSchema,
};

// ═══════════════════════════════════════════════════════════════════
// TYPE EXPORTS
// ═══════════════════════════════════════════════════════════════════
// z.infer<> extracts the TypeScript type from a Zod schema.
// This means your types are DERIVED from validation rules — change
// the schema and the type updates automatically. Single source of truth.

// z.input<> = the INPUT type (what the user types before defaults/coercion)
// z.infer<> = the OUTPUT type (after defaults are applied, coercion runs)
// Form components need INPUT types since fields with .default() are optional
// until the schema processes them.
export type PersonalInfoInput = z.input<typeof personalInfoSchema>;
export type FinancialInfoInput = z.input<typeof financialInfoSchema>;
export type InvestmentExperienceInput = z.input<typeof investmentExperienceSchema>;
export type RiskProfileInput = z.input<typeof riskProfileSchema>;
export type ConsentInfoInput = z.input<typeof consentInfoSchema>;
