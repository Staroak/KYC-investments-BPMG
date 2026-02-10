"use client";

import { useState } from "react";

export default function TestPdfPage() {
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  async function handleSeed() {
    setStatus("Creating test submission...");
    try {
      const res = await fetch("/api/test/seed", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Seed failed");
      setSubmissionId(data.submissionId);
      setStatus(`Created submission: ${data.submissionId}`);
    } catch (err) {
      setStatus(`Error: ${err instanceof Error ? err.message : err}`);
    }
  }

  async function handleDownload() {
    if (!submissionId) return;
    setStatus("Generating PDF...");
    try {
      const res = await fetch("/api/pdf/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "PDF generation failed");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `KYC-Application-${submissionId}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus("PDF downloaded!");
    } catch (err) {
      setStatus(`Error: ${err instanceof Error ? err.message : err}`);
    }
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "600px" }}>
      <h1>PDF Generation Test</h1>
      <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
        <button
          onClick={handleSeed}
          style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
        >
          Create Test Submission
        </button>
        {submissionId && (
          <button
            onClick={handleDownload}
            style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
          >
            Download PDF
          </button>
        )}
      </div>
      {status && (
        <p style={{ marginTop: "1rem", color: status.startsWith("Error") ? "red" : "green" }}>
          {status}
        </p>
      )}
    </div>
  );
}
