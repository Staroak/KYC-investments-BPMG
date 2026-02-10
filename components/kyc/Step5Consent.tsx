"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

interface StepProps {
  defaultValues?: Record<string, any>;
  onNext: (data: any) => void;
  onBack?: () => void;
}

export default function Step5Consent({
  defaultValues,
  onNext,
  onBack,
}: StepProps) {
  const [hasJointAccount, setHasJointAccount] = useState(
    defaultValues?.jointAccount != null
  );
  const [hasThirdParty, setHasThirdParty] = useState(
    defaultValues?.thirdParty != null
  );
  const [hasTrustedContact, setHasTrustedContact] = useState(
    defaultValues?.trustedContact != null
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    defaultValues: {
      isPEFP: defaultValues?.isPEFP ?? false,
      isPEDP: defaultValues?.isPEDP ?? false,
      isHIO: defaultValues?.isHIO ?? false,
      isReportingInsider: defaultValues?.isReportingInsider ?? false,
      acknowledgment1: defaultValues?.acknowledgment1 ?? false,
      acknowledgment2: defaultValues?.acknowledgment2 ?? false,
      acknowledgment3: defaultValues?.acknowledgment3 ?? false,
      acknowledgment4: defaultValues?.acknowledgment4 ?? false,
      // Joint account fields
      holderFirstName: defaultValues?.jointAccount?.holderFirstName ?? "",
      holderLastName: defaultValues?.jointAccount?.holderLastName ?? "",
      rightOfSurvivorship:
        defaultValues?.jointAccount?.rightOfSurvivorship ?? false,
      // Third party fields
      tpFirstName: defaultValues?.thirdParty?.firstName ?? "",
      tpLastName: defaultValues?.thirdParty?.lastName ?? "",
      tpAddress: defaultValues?.thirdParty?.address ?? "",
      tpCity: defaultValues?.thirdParty?.city ?? "",
      tpProvince: defaultValues?.thirdParty?.province ?? "",
      tpPostalCode: defaultValues?.thirdParty?.postalCode ?? "",
      tpCountry: defaultValues?.thirdParty?.country ?? "Canada",
      tpFinancialInterest:
        defaultValues?.thirdParty?.hasFinancialInterest ?? false,
      // Trusted contact fields
      tcName: defaultValues?.trustedContact?.name ?? "",
      tcPhone: defaultValues?.trustedContact?.phone ?? "",
      tcEmail: defaultValues?.trustedContact?.email ?? "",
    },
  });

  function onSubmit(formData: any) {
    // Manual validation: all acknowledgments must be checked
    let hasValidationError = false;

    if (!formData.acknowledgment1) {
      setError("acknowledgment1", { message: "You must confirm this acknowledgment" });
      hasValidationError = true;
    }
    if (!formData.acknowledgment2) {
      setError("acknowledgment2", { message: "You must confirm this acknowledgment" });
      hasValidationError = true;
    }
    if (!formData.acknowledgment3) {
      setError("acknowledgment3", { message: "You must confirm this acknowledgment" });
      hasValidationError = true;
    }
    if (!formData.acknowledgment4) {
      setError("acknowledgment4", { message: "You must confirm this acknowledgment" });
      hasValidationError = true;
    }

    if (hasValidationError) return;

    // Build the result object with optional nested sub-objects
    const result: any = {
      isPEFP: formData.isPEFP,
      isPEDP: formData.isPEDP,
      isHIO: formData.isHIO,
      isReportingInsider: formData.isReportingInsider,
      acknowledgment1: formData.acknowledgment1,
      acknowledgment2: formData.acknowledgment2,
      acknowledgment3: formData.acknowledgment3,
      acknowledgment4: formData.acknowledgment4,
    };

    if (hasJointAccount) {
      result.jointAccount = {
        holderFirstName: formData.holderFirstName,
        holderLastName: formData.holderLastName,
        rightOfSurvivorship: formData.rightOfSurvivorship ?? false,
      };
    }

    if (hasThirdParty) {
      result.thirdParty = {
        firstName: formData.tpFirstName,
        lastName: formData.tpLastName,
        address: formData.tpAddress,
        city: formData.tpCity,
        province: formData.tpProvince,
        postalCode: formData.tpPostalCode,
        country: formData.tpCountry ?? "Canada",
        hasFinancialInterest: formData.tpFinancialInterest ?? false,
      };
    }

    if (hasTrustedContact) {
      result.trustedContact = {
        name: formData.tcName,
        phone: formData.tcPhone,
        email: formData.tcEmail,
      };
    }

    onNext(result);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* ── Declarations ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Declarations</h3>

        <p style={{ fontSize: "0.875rem", marginBottom: "0.75rem" }}>
          Are you or a member of your family a PEFP, PEDP, or HIO?
        </p>

        <div className="form-checkbox-row">
          <input type="checkbox" {...register("isPEFP")} />
          <label>Politically Exposed Foreign Person</label>
        </div>

        <div className="form-checkbox-row">
          <input type="checkbox" {...register("isPEDP")} />
          <label>Politically Exposed Domestic Person</label>
        </div>

        <div className="form-checkbox-row">
          <input type="checkbox" {...register("isHIO")} />
          <label>Head of International Organization</label>
        </div>

        <div className="form-checkbox-row" style={{ marginTop: "1rem" }}>
          <input type="checkbox" {...register("isReportingInsider")} />
          <label>
            I am a director, officer, or insider of a reporting issuer
          </label>
        </div>
      </div>

      {/* ── Joint Account ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Joint Account</h3>

        <div className="form-checkbox-row">
          <input
            type="checkbox"
            checked={hasJointAccount}
            onChange={(e) => setHasJointAccount(e.target.checked)}
          />
          <label>This is a joint account</label>
        </div>

        {hasJointAccount && (
          <div className="conditional-section">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input
                  className="form-input"
                  {...register("holderFirstName")}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input
                  className="form-input"
                  {...register("holderLastName")}
                />
              </div>
            </div>

            <div className="form-checkbox-row">
              <input type="checkbox" {...register("rightOfSurvivorship")} />
              <label>Right of survivorship</label>
            </div>
          </div>
        )}
      </div>

      {/* ── Third Party ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Third Party</h3>

        <div className="form-checkbox-row">
          <input
            type="checkbox"
            checked={hasThirdParty}
            onChange={(e) => setHasThirdParty(e.target.checked)}
          />
          <label>A third party is authorized to transact</label>
        </div>

        {hasThirdParty && (
          <div className="conditional-section">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input className="form-input" {...register("tpFirstName")} />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input className="form-input" {...register("tpLastName")} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Address</label>
              <input className="form-input" {...register("tpAddress")} />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">City</label>
                <input className="form-input" {...register("tpCity")} />
              </div>
              <div className="form-group">
                <label className="form-label">Province</label>
                <input className="form-input" {...register("tpProvince")} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Postal Code</label>
                <input className="form-input" {...register("tpPostalCode")} />
              </div>
              <div className="form-group">
                <label className="form-label">Country</label>
                <input className="form-input" {...register("tpCountry")} />
              </div>
            </div>

            <div className="form-checkbox-row">
              <input type="checkbox" {...register("tpFinancialInterest")} />
              <label>Third party has financial interest in the account</label>
            </div>
          </div>
        )}
      </div>

      {/* ── Trusted Contact ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Trusted Contact</h3>

        <div className="form-checkbox-row">
          <input
            type="checkbox"
            checked={hasTrustedContact}
            onChange={(e) => setHasTrustedContact(e.target.checked)}
          />
          <label>I want to provide a trusted contact</label>
        </div>

        {hasTrustedContact && (
          <div className="conditional-section">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-input" {...register("tcName")} />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-input"
                  {...register("tcPhone")}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  {...register("tcEmail")}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Client Acknowledgments ── */}
      <div className="kyc-section">
        <h3 className="kyc-section-title">Client Acknowledgments</h3>

        <div className="form-checkbox-row">
          <input type="checkbox" {...register("acknowledgment1")} />
          <label>I confirm the information is accurate</label>
        </div>
        {errors.acknowledgment1 && (
          <p className="form-error">{String(errors.acknowledgment1.message)}</p>
        )}

        <div className="form-checkbox-row">
          <input type="checkbox" {...register("acknowledgment2")} />
          <label>
            I consent to the firm collecting my personal information
          </label>
        </div>
        {errors.acknowledgment2 && (
          <p className="form-error">{String(errors.acknowledgment2.message)}</p>
        )}

        <div className="form-checkbox-row">
          <input type="checkbox" {...register("acknowledgment3")} />
          <label>I am authorized to give instructions on this account</label>
        </div>
        {errors.acknowledgment3 && (
          <p className="form-error">{String(errors.acknowledgment3.message)}</p>
        )}

        <div className="form-checkbox-row">
          <input type="checkbox" {...register("acknowledgment4")} />
          <label>
            I have read the Client Relationship Disclosure Statement
          </label>
        </div>
        {errors.acknowledgment4 && (
          <p className="form-error">{String(errors.acknowledgment4.message)}</p>
        )}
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
