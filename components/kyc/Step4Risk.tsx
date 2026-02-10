"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  riskProfileSchema,
  type RiskProfileInput,
} from "@/schemas/kycSubmission";

interface StepProps {
  defaultValues?: Record<string, any>;
  onNext: (data: any) => void;
  onBack?: () => void;
}

export default function Step4Risk({ defaultValues, onNext, onBack }: StepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RiskProfileInput>({
    resolver: zodResolver(riskProfileSchema),
    defaultValues: {
      ...defaultValues,
      riskTolerance: defaultValues?.riskTolerance ?? "",
      borrowingToInvest: defaultValues?.borrowingToInvest ?? false,
      maxAcceptableLoss: defaultValues?.maxAcceptableLoss ?? undefined,
      recoveryTime: defaultValues?.recoveryTime ?? "",
      canWithstandTotalLoss: defaultValues?.canWithstandTotalLoss ?? false,
    },
  });

  function onSubmit(data: any) {
    onNext(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* ── Risk Tolerance ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Risk Tolerance</h3>

        <div className="form-group">
          <label className="form-label">Risk Tolerance *</label>
          <div className="form-radio-group">
            <label>
              <input
                type="radio"
                value="LOW"
                {...register("riskTolerance")}
              />
              Low
            </label>
            <label>
              <input
                type="radio"
                value="MEDIUM"
                {...register("riskTolerance")}
              />
              Medium
            </label>
            <label>
              <input
                type="radio"
                value="HIGH"
                {...register("riskTolerance")}
              />
              High
            </label>
          </div>
          {errors.riskTolerance && (
            <p className="form-error">{errors.riskTolerance.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            Are you borrowing money to make this investment? *
          </label>
          <div className="form-radio-group">
            <label>
              <input
                type="radio"
                value="true"
                {...register("borrowingToInvest")}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                value="false"
                {...register("borrowingToInvest")}
              />
              No
            </label>
          </div>
          {errors.borrowingToInvest && (
            <p className="form-error">{errors.borrowingToInvest.message}</p>
          )}
        </div>
      </div>

      {/* ── Loss Tolerance ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Loss Tolerance</h3>

        <div className="form-group">
          <label className="form-label">Maximum acceptable loss (%) *</label>
          <input
            type="number"
            min={0}
            max={100}
            className="form-input"
            {...register("maxAcceptableLoss", { valueAsNumber: true })}
          />
          {errors.maxAcceptableLoss && (
            <p className="form-error">{errors.maxAcceptableLoss.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            If you lost your investment, how long to recover? (years) *
          </label>
          <input className="form-input" {...register("recoveryTime")} />
          {errors.recoveryTime && (
            <p className="form-error">{errors.recoveryTime.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            Can your financial situation withstand a complete loss? *
          </label>
          <div className="form-radio-group">
            <label>
              <input
                type="radio"
                value="true"
                {...register("canWithstandTotalLoss")}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                value="false"
                {...register("canWithstandTotalLoss")}
              />
              No
            </label>
          </div>
          {errors.canWithstandTotalLoss && (
            <p className="form-error">
              {errors.canWithstandTotalLoss.message}
            </p>
          )}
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
