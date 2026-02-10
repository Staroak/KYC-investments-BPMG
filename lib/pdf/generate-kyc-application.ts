/**
 * Generates a filled KYC Client Application PDF.
 *
 * Loads the official template, maps submission data to field names,
 * fills each field, flattens the form (locks editing), and returns
 * the resulting PDF as a Uint8Array.
 */

import * as fs from "fs";
import * as path from "path";
import { PDFDocument, PDFTextField, PDFCheckBox } from "pdf-lib";
import {
  mapToKycApplicationPdf,
  type FullSubmission,
} from "@/lib/pdf/kyc-application-mapping";

const TEMPLATE_FILENAME =
  "DFL - KYC Client Application Fillable 07-25.pdf";

export async function generateKycApplicationPdf(
  submission: FullSubmission
): Promise<Uint8Array> {
  // 1. Load the template PDF from the templates folder
  const templatePath = path.join(
    process.cwd(),
    "templates",
    TEMPLATE_FILENAME
  );
  const templateBytes = fs.readFileSync(templatePath);
  const pdfDoc = await PDFDocument.load(templateBytes);

  // 2. Get the AcroForm (interactive fields) from the document
  const form = pdfDoc.getForm();

  // 3. Build the field map from the submission data
  const fieldMap = mapToKycApplicationPdf(submission);

  // 4. Fill each field — skip any that fail so one bad name
  //    doesn't prevent the rest of the PDF from generating
  for (const [fieldName, value] of Object.entries(fieldMap)) {
    try {
      if (typeof value === "string") {
        const textField = form.getTextField(fieldName);
        textField.setText(value);
      } else if (typeof value === "boolean") {
        const checkBox = form.getCheckBox(fieldName);
        if (value) {
          checkBox.check();
        } else {
          checkBox.uncheck();
        }
      }
    } catch (error) {
      console.warn(
        `[PDF] Could not fill field "${fieldName}":`,
        error instanceof Error ? error.message : error
      );
    }
  }

  // 5. Flatten the form so fields become static content (not editable)
  form.flatten();

  // 6. Save and return the filled PDF bytes
  return pdfDoc.save();
}
