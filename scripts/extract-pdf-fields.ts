/**
 * One-time utility script to extract all fillable field names from PDF templates.
 * Run with: npx tsx scripts/extract-pdf-fields.ts
 *
 * This output tells us the EXACT field names embedded in each PDF.
 * We need these to build the field mapping files (form data → PDF field).
 */

import { PDFDocument } from "pdf-lib";
import * as fs from "fs";
import * as path from "path";

const TEMPLATES_DIR = path.join(process.cwd(), "templates");

async function extractFields(filePath: string) {
  const fileName = path.basename(filePath);
  console.log(`\n${"=".repeat(70)}`);
  console.log(`📄 ${fileName}`);
  console.log("=".repeat(70));

  const bytes = fs.readFileSync(filePath);
  const pdfDoc = await PDFDocument.load(bytes);
  const form = pdfDoc.getForm();
  const fields = form.getFields();

  if (fields.length === 0) {
    console.log("  (No fillable fields found)");
    return;
  }

  console.log(`  Found ${fields.length} fields:\n`);

  fields.forEach((field, index) => {
    const type = field.constructor.name; // PDFTextField, PDFCheckBox, PDFRadioGroup, etc.
    const name = field.getName();
    console.log(`  ${String(index + 1).padStart(3)}. [${type}] "${name}"`);
  });
}

async function main() {
  const files = fs.readdirSync(TEMPLATES_DIR).filter((f) => f.endsWith(".pdf"));

  console.log(`Found ${files.length} PDF templates in ${TEMPLATES_DIR}`);

  for (const file of files) {
    await extractFields(path.join(TEMPLATES_DIR, file));
  }
}

main().catch(console.error);
