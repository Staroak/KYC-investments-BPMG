/**
 * Extract checkbox field positions from the KYC Client Application PDF.
 * Shows page number and y-position so you can match field names to visible labels.
 * Run with: npx tsx scripts/extract-checkbox-positions.ts
 */

import { PDFDocument, PDFCheckBox } from "pdf-lib";
import * as fs from "fs";
import * as path from "path";

const PDF_PATH = path.join(
  process.cwd(),
  "templates",
  "DFL - KYC Client Application Fillable 07-25.pdf"
);

async function main() {
  const bytes = fs.readFileSync(PDF_PATH);
  const pdfDoc = await PDFDocument.load(bytes);
  const form = pdfDoc.getForm();
  const fields = form.getFields();
  const pages = pdfDoc.getPages();

  const checkboxes: { name: string; page: number; x: number; y: number }[] = [];

  for (const field of fields) {
    if (field instanceof PDFCheckBox) {
      const widgets = field.acroField.getWidgets();
      for (const widget of widgets) {
        const rect = widget.getRectangle();
        const widgetPageRef = widget.P();
        const pageIndex = pages.findIndex((p) => p.ref === widgetPageRef);

        checkboxes.push({
          name: field.getName(),
          page: pageIndex + 1,
          x: Math.round(rect.x),
          y: Math.round(rect.y),
        });
      }
    }
  }

  // Sort by page, then top-to-bottom (higher y = higher on page)
  checkboxes.sort((a, b) => a.page - b.page || b.y - a.y);

  console.log(`Found ${checkboxes.length} checkboxes:\n`);
  console.log("Page | Y-pos | X-pos | Field Name");
  console.log("-----|-------|-------|----------------------------------");

  for (const cb of checkboxes) {
    console.log(
      `  ${cb.page}  |  ${String(cb.y).padStart(3)}  |  ${String(cb.x).padStart(3)}  | "${cb.name}"`
    );
  }
}

main().catch(console.error);
