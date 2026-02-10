"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  personalInfoSchema,
  type PersonalInfoInput,
} from "@/schemas/kycSubmission";
import { ProvinceCode } from "@/app/generated/prisma/enums";

interface StepProps {
  defaultValues?: Record<string, any>;
  onNext: (data: any) => void;
  onBack?: () => void;
}

const provinces = Object.keys(ProvinceCode) as (keyof typeof ProvinceCode)[];

export default function Step1Personal({ defaultValues, onNext }: StepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalInfoInput>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      ...defaultValues,
      country: defaultValues?.country ?? "Canada",
      dependents: defaultValues?.dependents ?? 0,
      dateOfBirth: defaultValues?.dateOfBirth
        ? new Date(defaultValues.dateOfBirth).toISOString().split("T")[0]
        : "",
    },
  });

  const [isNewClient, setIsNewClient] = useState(
    defaultValues?.isNewClient !== false
  );
  const [dateOfUpdate, setDateOfUpdate] = useState(
    defaultValues?.dateOfUpdate ?? ""
  );

  function onSubmit(data: any) {
    onNext({
      ...data,
      isNewClient,
      dateOfUpdate: isNewClient ? null : dateOfUpdate || null,
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* ── Submission Type ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Submission Type</h3>
        <div className="form-radio-group">
          <label>
            <input
              type="radio"
              checked={isNewClient}
              onChange={() => setIsNewClient(true)}
            />
            New Client
          </label>
          <label>
            <input
              type="radio"
              checked={!isNewClient}
              onChange={() => setIsNewClient(false)}
            />
            Existing Client (Annual Update)
          </label>
        </div>
        {!isNewClient && (
          <div className="form-group" style={{ marginTop: "0.75rem" }}>
            <label className="form-label">Date of Update</label>
            <input
              type="date"
              className="form-input"
              value={dateOfUpdate}
              onChange={(e) => setDateOfUpdate(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* ── Identity ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Identity</h3>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">First Name *</label>
            <input className="form-input" {...register("firstName")} />
            {errors.firstName && (
              <p className="form-error">{errors.firstName.message}</p>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Last Name *</label>
            <input className="form-input" {...register("lastName")} />
            {errors.lastName && (
              <p className="form-error">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Middle Name</label>
            <input className="form-input" {...register("middleName")} />
          </div>
          <div className="form-group">
            <label className="form-label">Date of Birth *</label>
            <input
              type="date"
              className="form-input"
              {...register("dateOfBirth")}
            />
            {errors.dateOfBirth && (
              <p className="form-error">{errors.dateOfBirth.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* ── Address ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Address</h3>

        <div className="form-group">
          <label className="form-label">Address *</label>
          <input className="form-input" {...register("address")} />
          {errors.address && (
            <p className="form-error">{errors.address.message}</p>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">City *</label>
            <input className="form-input" {...register("city")} />
            {errors.city && (
              <p className="form-error">{errors.city.message}</p>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Province *</label>
            <select className="form-select" {...register("province")}>
              <option value="">Select province</option>
              {provinces.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
            {errors.province && (
              <p className="form-error">{errors.province.message}</p>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Postal Code *</label>
            <input className="form-input" {...register("postalCode")} />
            {errors.postalCode && (
              <p className="form-error">{errors.postalCode.message}</p>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Country</label>
            <input className="form-input" {...register("country")} />
          </div>
        </div>
      </div>

      {/* ── Contact ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Contact</h3>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input type="email" className="form-input" {...register("email")} />
            {errors.email && (
              <p className="form-error">{errors.email.message}</p>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Telephone *</label>
            <input
              type="tel"
              className="form-input"
              {...register("telephone")}
            />
            {errors.telephone && (
              <p className="form-error">{errors.telephone.message}</p>
            )}
          </div>
        </div>

        <div className="form-checkbox-row">
          <input type="checkbox" {...register("consentAccountComms")} />
          <label className="form-label">
            I consent to messages about my accounts
          </label>
        </div>
        <div className="form-checkbox-row">
          <input type="checkbox" {...register("consentProductComms")} />
          <label className="form-label">
            I consent to messages about products and services
          </label>
        </div>
      </div>

      {/* ── Citizenship & Tax ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Citizenship & Tax</h3>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Citizenship *</label>
            <input className="form-input" {...register("citizenship")} />
            {errors.citizenship && (
              <p className="form-error">{errors.citizenship.message}</p>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Tax Residence (if not Canada)</label>
            <input className="form-input" {...register("taxResidence")} />
            {errors.taxResidence && (
              <p className="form-error">{errors.taxResidence.message}</p>
            )}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Foreign Tax Identification Number(s) (if not Canada)</label>
          <input className="form-input" {...register("foreignTaxId")} />
        </div>
      </div>

      {/* ── Identification ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Identification</h3>

        <div className="form-group">
          <label className="form-label">Social Insurance Number *</label>
          <input className="form-input" {...register("sin")} />
          {errors.sin && <p className="form-error">{errors.sin.message}</p>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Driver&apos;s License</label>
            <input className="form-input" {...register("driversLicense")} />
          </div>
          <div className="form-group">
            <label className="form-label">Issuing Province</label>
            <select className="form-select" {...register("issuingProvince")}>
              <option value="">Select province</option>
              {provinces.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── Employment ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Employment</h3>

        <div className="form-group">
          <label className="form-label">Occupation *</label>
          <input className="form-input" {...register("occupation")} />
          {errors.occupation && (
            <p className="form-error">{errors.occupation.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Employer</label>
          <input className="form-input" {...register("employer")} />
        </div>

        <div className="form-group">
          <label className="form-label">
            If self-employed, what is your business name?
          </label>
          <input className="form-input" {...register("selfEmployedBusiness")} />
        </div>
      </div>

      {/* ── Family ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Family</h3>

        <div className="form-group">
          <label className="form-label">Civil Status / Family Situation *</label>
          <input className="form-input" {...register("civilStatus")} />
          {errors.civilStatus && (
            <p className="form-error">{errors.civilStatus.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Dependents</label>
          <input
            type="number"
            min={0}
            className="form-input"
            {...register("dependents", { valueAsNumber: true })}
          />
          {errors.dependents && (
            <p className="form-error">{errors.dependents.message}</p>
          )}
        </div>
      </div>

      {/* ── Actions ── */}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Next
        </button>
      </div>
    </form>
  );
}
