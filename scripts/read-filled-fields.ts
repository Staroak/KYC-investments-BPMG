/**
 * Reads a filled-in PDF and prints each field name alongside
 * the value you typed into it.
 *
 * Usage: npx tsx scripts/read-filled-fields.ts <path-to-filled-pdf>
 *
 * Example: npx tsx scripts/read-filled-fields.ts "scripts/output/my-filled-form.pdf"
 */

import { PDFDocument } from "pdf-lib";
import * as fs from "fs";

const filePath = process.argv[2];

if (!filePath) {
  console.error("Usage: npx tsx scripts/read-filled-fields.ts <path-to-pdf>");
  process.exit(1);
}

async function readFields() {
  const bytes = fs.readFileSync(filePath);
  const pdfDoc = await PDFDocument.load(bytes);
  const form = pdfDoc.getForm();
  const fields = form.getFields();

  console.log(`\nField Name → Your Value`);
  console.log("=".repeat(70));

  for (const field of fields) {
    const name = field.getName();
    const type = field.constructor.name;

    try {
      if (type === "PDFTextField") {
        const value = form.getTextField(name).getText() ?? "(empty)";
        if (value !== "(empty)") {
          console.log(`"${name}" → "${value}"`);
        }
      } else if (type === "PDFCheckBox") {
        const checked = form.getCheckBox(name).isChecked();
        if (checked) {
          console.log(`"${name}" → [CHECKED]`);
        }
      } else if (type === "PDFDropdown") {
        const selected = form.getDropdown(name).getSelected();
        if (selected.length > 0) {
          console.log(`"${name}" → "${selected.join(", ")}"`);
        }
      }
    } catch {
      console.log(`"${name}" → (could not read)`);
    }
  }
}

readFields().catch(console.error);
