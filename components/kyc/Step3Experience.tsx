"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  investmentExperienceSchema,
  type InvestmentExperienceInput,
} from "@/schemas/kycSubmission";

interface StepProps {
  defaultValues?: Record<string, any>;
  onNext: (data: any) => void;
  onBack?: () => void;
}

export default function Step3Experience({
  defaultValues,
  onNext,
  onBack,
}: StepProps) {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<InvestmentExperienceInput>({
    resolver: zodResolver(investmentExperienceSchema),
    defaultValues: {
      ...defaultValues,
      knowledgeLevel: defaultValues?.knowledgeLevel ?? undefined,
      portfolioConcentration: defaultValues?.portfolioConcentration ?? false,
      shortTermGoals: defaultValues?.shortTermGoals ?? "",
      investmentIntent: defaultValues?.investmentIntent ?? "",
      longTermGoals: defaultValues?.longTermGoals ?? "",
      goalRegularPayments: defaultValues?.goalRegularPayments ?? false,
      goalCapitalAppreciation: defaultValues?.goalCapitalAppreciation ?? false,
      goalCapitalPreservation: defaultValues?.goalCapitalPreservation ?? false,
      timeHorizon: defaultValues?.timeHorizon ?? "",
      moneyNeededTimeline: defaultValues?.moneyNeededTimeline ?? "",
    } as any,
  });

  function onSubmit(data: any) {
    const productsText = getValues("productsText" as any);
    const products = productsText
      ? productsText
          .split(",")
          .map((p: string) => ({ productName: p.trim() }))
          .filter((p: any) => p.productName)
      : [];
    onNext({
      ...data,
      products,
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* ── Investment History ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Investment History</h3>

        <div className="form-group">
          <label className="form-label">Investment Products</label>
          <textarea
            className="form-textarea"
            placeholder="Enter products separated by commas (e.g. Stocks, Bonds, Mutual Funds)"
            {...register("productsText" as any)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            Is your portfolio concentrated in a single investment? *
          </label>
          <div className="form-radio-group">
            <label>
              <input
                type="radio"
                value="true"
                {...register("portfolioConcentration")}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                value="false"
                {...register("portfolioConcentration")}
              />
              No
            </label>
          </div>
          {errors.portfolioConcentration && (
            <p className="form-error">
              {errors.portfolioConcentration.message}
            </p>
          )}
        </div>
      </div>

      {/* ── Financial Goals ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Financial Goals</h3>

        <div className="form-group">
          <label className="form-label">
            What are your current short-term financial needs?
          </label>
          <textarea
            className="form-textarea"
            {...register("shortTermGoals")}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            What do you intend to use this investment for?
          </label>
          <textarea
            className="form-textarea"
            {...register("investmentIntent")}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            Explain your long-term investment goals
          </label>
          <textarea
            className="form-textarea"
            {...register("longTermGoals")}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            Do your goals require products that provide:
          </label>
          <div className="form-checkbox-row">
            <input type="checkbox" {...register("goalRegularPayments")} />
            <label>Regular payments</label>
          </div>
          <div className="form-checkbox-row">
            <input type="checkbox" {...register("goalCapitalAppreciation")} />
            <label>Capital appreciation</label>
          </div>
          <div className="form-checkbox-row">
            <input type="checkbox" {...register("goalCapitalPreservation")} />
            <label>Capital preservation</label>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">What is your investment horizon *</label>
          <div className="form-radio-group">
            <label>
              <input type="radio" value="1-5" {...register("timeHorizon")} />
              1-5 years
            </label>
            <label>
              <input type="radio" value="5-10" {...register("timeHorizon")} />
              5-10 years
            </label>
            <label>
              <input type="radio" value="10+" {...register("timeHorizon")} />
              Over 10 years
            </label>
          </div>
          {errors.timeHorizon && (
            <p className="form-error">{errors.timeHorizon.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            Will you need the money you invest in our products within the next
            year? Three years? Five years?
          </label>
          <textarea
            className="form-textarea"
            {...register("moneyNeededTimeline")}
          />
        </div>
      </div>

      {/* ── Investment Knowledge ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Investment Knowledge</h3>

        <div className="form-group">
          <label className="form-label">Knowledge Level *</label>
          <div className="form-radio-group">
            <label>
              <input
                type="radio"
                value="1"
                {...register("knowledgeLevel", { valueAsNumber: true })}
              />
              Very limited knowledge
            </label>
            <label>
              <input
                type="radio"
                value="2"
                {...register("knowledgeLevel", { valueAsNumber: true })}
              />
              Basic knowledge, limited experience
            </label>
            <label>
              <input
                type="radio"
                value="3"
                {...register("knowledgeLevel", { valueAsNumber: true })}
              />
              Good knowledge, some experience
            </label>
            <label>
              <input
                type="radio"
                value="4"
                {...register("knowledgeLevel", { valueAsNumber: true })}
              />
              Strong knowledge, strong experience
            </label>
            <label>
              <input
                type="radio"
                value="5"
                {...register("knowledgeLevel", { valueAsNumber: true })}
              />
              Advanced knowledge, advanced experience
            </label>
          </div>
          {errors.knowledgeLevel && (
            <p className="form-error">{errors.knowledgeLevel.message}</p>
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
