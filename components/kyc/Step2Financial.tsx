"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  financialInfoSchema,
  type FinancialInfoInput,
} from "@/schemas/kycSubmission";

interface StepProps {
  defaultValues?: Record<string, any>;
  onNext: (data: any) => void;
  onBack?: () => void;
}

export default function Step2Financial({
  defaultValues,
  onNext,
  onBack,
}: StepProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FinancialInfoInput>({
    resolver: zodResolver(financialInfoSchema),
    defaultValues: {
      annualIncome: defaultValues?.annualIncome ?? 0,
      annualIncomeSpouse: defaultValues?.annualIncomeSpouse,
      netWorth: defaultValues?.netWorth ?? 0,
      netFinancialAssets: defaultValues?.netFinancialAssets ?? 0,
      equitiesPercent: defaultValues?.equitiesPercent ?? 0,
      cashPercent: defaultValues?.cashPercent ?? 0,
      fixedIncomePercent: defaultValues?.fixedIncomePercent ?? 0,
      realEstatePercent: defaultValues?.realEstatePercent ?? 0,
      otherPercent: defaultValues?.otherPercent ?? 0,
      sourceOfFunds: defaultValues?.sourceOfFunds ?? "",
      withSpouse: defaultValues?.withSpouse ?? false,
      fundsFromCanadianInstitution: defaultValues?.fundsFromCanadianInstitution ?? true,
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onNext)} noValidate>
      {/* ── Income Information ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Income Information</h3>

        <div className="form-checkbox-row">
          <input type="checkbox" {...register("withSpouse")} />
          <label className="form-label">Is the Income with spouse</label>
        </div>

        <div className="form-group">
          <label className="form-label">Annual Income *</label>
          <input
            type="number"
            min={0}
            className="form-input"
            {...register("annualIncome", { valueAsNumber: true })}
          />
          {errors.annualIncome && (
            <p className="form-error">{errors.annualIncome.message}</p>
          )}
        </div>

        {watch("withSpouse") && (
          <div className="form-group">
            <label className="form-label">Spouse Annual Income</label>
            <input
              type="number"
              min={0}
              className="form-input"
              {...register("annualIncomeSpouse", { valueAsNumber: true })}
            />
            {errors.annualIncomeSpouse && (
              <p className="form-error">{errors.annualIncomeSpouse.message}</p>
            )}
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Net Worth *</label>
          <input
            type="number"
            min={0}
            className="form-input"
            {...register("netWorth", { valueAsNumber: true })}
          />
          {errors.netWorth && (
            <p className="form-error">{errors.netWorth.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            Net Financial Assets (excluding real estate) *
          </label>
          <input
            type="number"
            min={0}
            className="form-input"
            {...register("netFinancialAssets", { valueAsNumber: true })}
          />
          {errors.netFinancialAssets && (
            <p className="form-error">{errors.netFinancialAssets.message}</p>
          )}
        </div>
      </div>

      {/* ── Current Investment Allocation ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Current Investment Allocation</h3>
        <p className="form-label" style={{ fontStyle: "italic" }}>
          Must total 100%
        </p>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Equities %</label>
            <input
              type="number"
              min={0}
              max={100}
              className="form-input"
              {...register("equitiesPercent", { valueAsNumber: true })}
            />
            {errors.equitiesPercent && (
              <p className="form-error">{errors.equitiesPercent.message}</p>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Cash %</label>
            <input
              type="number"
              min={0}
              max={100}
              className="form-input"
              {...register("cashPercent", { valueAsNumber: true })}
            />
            {errors.cashPercent && (
              <p className="form-error">{errors.cashPercent.message}</p>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Fixed Income %</label>
            <input
              type="number"
              min={0}
              max={100}
              className="form-input"
              {...register("fixedIncomePercent", { valueAsNumber: true })}
            />
            {errors.fixedIncomePercent && (
              <p className="form-error">{errors.fixedIncomePercent.message}</p>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Real Estate %</label>
            <input
              type="number"
              min={0}
              max={100}
              className="form-input"
              {...register("realEstatePercent", { valueAsNumber: true })}
            />
            {errors.realEstatePercent && (
              <p className="form-error">{errors.realEstatePercent.message}</p>
            )}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Other %</label>
          <input
            type="number"
            min={0}
            max={100}
            className="form-input"
            {...register("otherPercent", { valueAsNumber: true })}
          />
          {errors.otherPercent && (
            <p className="form-error">{errors.otherPercent.message}</p>
          )}
        </div>
      </div>

      {/* ── Source of Funds ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Source of Funds</h3>

        <div className="form-group">
          <label className="form-label">Source of Funds *</label>
          <textarea
            className="form-textarea"
            rows={3}
            {...register("sourceOfFunds")}
          />
          {errors.sourceOfFunds && (
            <p className="form-error">{errors.sourceOfFunds.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            Are your funds coming from a Canadian financial institution?
          </label>
          <div className="form-checkbox-row">
            <input type="checkbox" {...register("fundsFromCanadianInstitution")} />
            <label className="form-label">Yes</label>
          </div>
        </div>
      </div>

      {/* ── Actions ── */}
      <div className="form-actions">
        {onBack && (
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            Back
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          Next
        </button>
      </div>
    </form>
  );
}
